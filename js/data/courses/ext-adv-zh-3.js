import { advBlock } from './_adv.js';

// Mandarin Chinese B1–C2 depth block: 20 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ZH_3 = advBlock('zh', 46, [
 {
  "level": "A1",
  "title": "我也是, 都: saying too and all",
  "goal": "Say that something is true of you too, and of everybody, with 也 and 都.",
  "can": [
   "Say “I … too” with 我也…",
   "Say “we all / they all …” with 都 after the people",
   "Say that none of them do it with 都不"
  ],
  "words": [
   [
    "都",
    "all; both",
    "adv",
    "dōu"
   ],
   [
    "大家",
    "everybody",
    "pronoun",
    "dàjiā"
   ],
   [
    "爸爸",
    "dad",
    "n",
    "bàba"
   ],
   [
    "妈妈",
    "mum",
    "n",
    "māma"
   ],
   [
    "每天",
    "every day",
    "adv",
    "měitiān"
   ],
   [
    "现在",
    "now",
    "adv",
    "xiànzài"
   ],
   [
    "喝咖啡",
    "to drink coffee",
    "v",
    "hē kāfēi"
   ],
   [
    "早餐",
    "breakfast",
    "n",
    "zǎocān"
   ],
   [
    "生日",
    "birthday",
    "n",
    "shēngrì"
   ],
   [
    "开心",
    "happy",
    "adj",
    "kāixīn"
   ],
   [
    "记者",
    "journalist",
    "n",
    "jìzhě"
   ],
   [
    "法语",
    "French (language)",
    "n",
    "Fǎyǔ"
   ],
   [
    "在家",
    "to be at home",
    "phrase",
    "zàijiā"
   ],
   [
    "一起",
    "together",
    "adv",
    "yīqǐ"
   ]
  ],
  "grammar": {
   "title": "也 and 都",
   "summary": "Put 也 (too) and 都 (all) before the verb: 我也喜欢你。 I like you too.",
   "body": [
    "**也** means “too” or “also”. It stands after the person and before the verb: 我**也**喜欢你。 It never goes at the end of the sentence, where English puts “too”.",
    "**都** means “all”, or “both” when there are two people. First name the people, then say 都, then the verb: 我们**都**是记者。 爸爸和妈妈**都**在家。",
    "**都不** means that none of them do it: 我的朋友**都不**喝咖啡。",
    "**也不** means “not … either”: 我不想去那儿，他**也不**想。"
   ],
   "ex": [
    [
     "我也喜欢你。",
     "wǒ yě xǐhuan nǐ — I like you too."
    ],
    [
     "我们都是记者。",
     "wǒmen dōu shì jìzhě — We are all journalists."
    ],
    [
     "爸爸和妈妈都在家。",
     "bàba hé māma dōu zài jiā — Both Dad and Mum are at home."
    ],
    [
     "我的朋友都不喝咖啡。",
     "wǒ de péngyou dōu bù hē kāfēi — None of my friends drink coffee."
    ],
    [
     "我不想去那儿，他也不想。",
     "wǒ bù xiǎng qù nàr, tā yě bù xiǎng — I don't want to go there. He doesn't want to either."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: Today is my birthday too. (begin with “today”)",
     [
      "今天也是我的生日。"
     ]
    ],
    [
     "Say in Mandarin Chinese: He can also speak French. (use 会说)",
     [
      "他也会说法语。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Everybody is waiting for you. (大家 … 在等)",
     [
      "大家都在等你。"
     ]
    ],
    [
     "Say in Mandarin Chinese: They all like it very much. (use 很喜欢)",
     [
      "他们都很喜欢。",
      "她们都很喜欢。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Both Dad and Mum are at home.",
     [
      "爸爸和妈妈都在家。",
      "爸爸妈妈都在家。"
     ]
    ],
    [
     "Say in Mandarin Chinese: None of my friends drink coffee.",
     [
      "我的朋友都不喝咖啡。"
     ]
    ]
   ],
   "mistake": [
    "我喜欢你也。",
    "我也喜欢你。",
    "也 goes before the verb, never at the end of the sentence."
   ]
  },
  "dialogue": {
   "title": "今天是我的生日",
   "lines": [
    [
     "A",
     "今天是我的生日。",
     "jīntiān shì wǒ de shēngrì — Today is my birthday."
    ],
    [
     "B",
     "生日快乐！今天也是我妈妈的生日。",
     "shēngrì kuàilè! jīntiān yě shì wǒ māma de shēngrì — Happy birthday! Today is my mum's birthday too."
    ],
    [
     "A",
     "你妈妈现在在家吗？",
     "nǐ māma xiànzài zài jiā ma? — Is your mum at home now?"
    ],
    [
     "B",
     "爸爸和妈妈都在家。",
     "bàba hé māma dōu zài jiā — Both Dad and Mum are at home."
    ],
    [
     "A",
     "他们喝咖啡吗？",
     "tāmen hē kāfēi ma? — Do they drink coffee?"
    ],
    [
     "B",
     "他们都不喝咖啡，他们喝茶。",
     "tāmen dōu bù hē kāfēi, tāmen hē chá — Neither of them drinks coffee; they drink tea."
    ],
    [
     "A",
     "我也喜欢喝茶。我们一起喝茶吧！",
     "wǒ yě xǐhuan hē chá. wǒmen yìqǐ hē chá ba! — I like drinking tea too. Let's have tea together!"
    ]
   ],
   "qs": [
    {
     "q": "Who else has a birthday today?",
     "a": [
      "B's mum",
      "B's mother",
      "his mum",
      "her mum"
     ]
    },
    {
     "q": "What do B's parents drink?",
     "a": [
      "tea"
     ]
    }
   ]
  },
  "text": {
   "title": "我的家人",
   "kind": "Story",
   "paras": [
    [
     "我叫小明。我爸爸是记者，我妈妈也是记者。他们都会说法语。",
     "wǒ jiào Xiǎomíng. wǒ bàba shì jìzhě, wǒ māma yě shì jìzhě. tāmen dōu huì shuō Fǎyǔ — My name is Xiaoming. My dad is a journalist, and my mum is a journalist too. They can both speak French."
    ],
    [
     "我们每天一起吃早餐。爸爸和妈妈都喝咖啡。我不喝咖啡，我喝茶。",
     "wǒmen měi tiān yìqǐ chī zǎocān. bàba hé māma dōu hē kāfēi. wǒ bù hē kāfēi, wǒ hē chá — We eat breakfast together every day. Dad and Mum both drink coffee. I don't drink coffee; I drink tea."
    ],
    [
     "今天是我的生日。爸爸和妈妈都在家，我的朋友也来了。大家都很开心。",
     "jīntiān shì wǒ de shēngrì. bàba hé māma dōu zài jiā, wǒ de péngyou yě lái le. dàjiā dōu hěn kāixīn — Today is my birthday. Dad and Mum are both at home, and my friends have come too. Everybody is very happy."
    ]
   ],
   "qs": [
    {
     "q": "What job do both parents have?",
     "a": [
      "journalist",
      "they are journalists",
      "journalists"
     ]
    },
    {
     "q": "Who drinks tea at breakfast?",
     "a": [
      "Xiaoming",
      "the boy",
      "the writer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your family and a friend (about 80 to 100 characters). Say what they all do, and what you do too.",
   "sub": "Names the people, uses 也 for “too” at least twice and 都 for “all” or “both” at least twice, each before the verb.",
   "use": [
    "都",
    "每天",
    "大家"
   ],
   "model": [
    "我叫小明。我爸爸是记者，我妈妈也是记者。他们每天都喝咖啡，我不喝咖啡，我喝茶。我的朋友叫小丽，她也喜欢喝茶。我和小丽都会说法语。今天是我的生日，小丽也来了。爸爸和妈妈都在家，大家都很开心。",
    "也 and 都 always stand after the people and before the verb, and every sentence is short and complete."
   ]
  }
 },
 {
  "level": "A2",
  "title": "就 and 才: earlier or later than expected",
  "goal": "Show whether something happened sooner or later than expected by choosing 就 or 才.",
  "can": [
   "Say something happened early with time + 就 + verb + 了",
   "Say something happened late with time + 才 + verb",
   "Say “it is only …” with 才 before a time"
  ],
  "words": [
   [
    "就",
    "as early as; then (sooner than expected)",
    "adv",
    "jiù"
   ],
   [
    "才",
    "not until; only",
    "adv",
    "cái"
   ],
   [
    "上课",
    "to have class; to start class",
    "v",
    "shàngkè"
   ],
   [
    "下班",
    "to finish work",
    "v",
    "xiàbān"
   ],
   [
    "起床",
    "to get up",
    "v",
    "qǐchuáng"
   ],
   [
    "醒",
    "to wake up",
    "v",
    "xǐng"
   ],
   [
    "睡觉",
    "to sleep; to go to bed",
    "v",
    "shuìjiào"
   ],
   [
    "可是",
    "but",
    "conj",
    "kěshì"
   ],
   [
    "通常",
    "usually",
    "adv",
    "tōngcháng"
   ],
   [
    "很早",
    "very early",
    "phrase",
    "hěn zǎo"
   ],
   [
    "堵车",
    "to have a traffic jam",
    "v",
    "dǔchē"
   ],
   [
    "开会",
    "to have a meeting",
    "v",
    "kāihuì"
   ],
   [
    "信封",
    "envelope",
    "n",
    "xìnfēng"
   ],
   [
    "打开",
    "to open",
    "v",
    "dǎkāi"
   ]
  ],
  "grammar": {
   "title": "就 and 才: sooner or later than expected",
   "summary": "Put 就 (early) or 才 (late) between the time and the verb: 他九点一刻才来。 He didn't come until quarter past nine.",
   "body": [
    "A time alone does not say how you feel about it. Add **就** after the time, and the speaker finds it early: 我今天很早**就**醒了。",
    "Add **才** after the time, and the speaker finds it late. English says “not until”: 我们九点上课，可是他九点一刻**才**来。 Note that there is no “not” in the Chinese sentence.",
    "Compare the endings. The finished early action has **了**: 很早就醒**了**。 The late one has none: 九点一刻才来。",
    "Before a time, **才** means “it is only”: 现在**才**6点半，怎么会堵车呢？ The speaker finds half past six too early for a traffic jam."
   ],
   "ex": [
    [
     "我们九点上课，可是他九点一刻才来。",
     "wǒmen jiǔ diǎn shàngkè, kěshì tā jiǔ diǎn yí kè cái lái — We start class at nine o'clock, but he didn't come until quarter past."
    ],
    [
     "我今天很早就醒了。",
     "wǒ jīntiān hěn zǎo jiù xǐng le — I was awake early today."
    ],
    [
     "我通常从上午九点工作到下午五点，但是今天晚上我十点才下班。",
     "wǒ tōngcháng cóng shàngwǔ jiǔ diǎn gōngzuò dào xiàwǔ wǔ diǎn, dànshì jīntiān wǎnshang wǒ shí diǎn cái xiàbān — I usually work from nine in the morning to five in the afternoon, but tonight I didn't finish work until ten."
    ],
    [
     "现在才6点半，怎么会堵车呢？",
     "xiànzài cái liù diǎn bàn, zěnme huì dǔchē ne? — It's only half past six now; how can there be a traffic jam?"
    ],
    [
     "汤姆告诉我，到我生日那天我才能打开信封。",
     "Tāngmǔ gàosu wǒ, dào wǒ shēngrì nà tiān wǒ cái néng dǎkāi xìnfēng — Tom told me that I couldn't open the envelope until my birthday."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: I was awake early today. (use 很早 and 就)",
     [
      "我今天很早就醒了。",
      "今天我很早就醒了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: He didn't come until quarter past nine.",
     [
      "他九点一刻才来。"
     ]
    ],
    [
     "Say in Mandarin Chinese: He came at seven already (that is early).",
     [
      "他七点就来了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I didn't finish work until ten. (use 下班)",
     [
      "我十点才下班。"
     ]
    ],
    [
     "Choose 就 or 才 and write the whole sentence: 我五点___起床了。 (that is early)",
     [
      "我五点就起床了。"
     ]
    ],
    [
     "We start class at nine, but he didn't come until quarter past. Write the whole sentence with 可是.",
     [
      "我们九点上课，可是他九点一刻才来。"
     ]
    ]
   ],
   "mistake": [
    "他九点一刻才来了。",
    "他九点一刻才来。",
    "With 才 for a late event, leave out 了 at the end."
   ]
  },
  "dialogue": {
   "title": "你怎么才来？",
   "lines": [
    [
     "A",
     "你怎么才来？我七点半就到了。",
     "nǐ zěnme cái lái? wǒ qī diǎn bàn jiù dào le — How come you're only here now? I got here at half past seven already."
    ],
    [
     "B",
     "对不起，我昨天晚上十点才下班。",
     "duìbuqǐ, wǒ zuótiān wǎnshang shí diǎn cái xiàbān — Sorry, I didn't finish work until ten last night."
    ],
    [
     "A",
     "你今天几点起床的？",
     "nǐ jīntiān jǐ diǎn qǐchuáng de? — What time did you get up today?"
    ],
    [
     "B",
     "我通常六点起床，可是今天八点才醒。",
     "wǒ tōngcháng liù diǎn qǐchuáng, kěshì jīntiān bā diǎn cái xǐng — I usually get up at six, but today I didn't wake up until eight."
    ],
    [
     "A",
     "路上堵车吗？",
     "lùshang dǔchē ma? — Was there a traffic jam on the way?"
    ],
    [
     "B",
     "不堵车，十分钟就到了。",
     "bù dǔchē, shí fēnzhōng jiù dào le — No jam; I was here in just ten minutes."
    ],
    [
     "A",
     "快进去吧，我们九点上课。",
     "kuài jìnqù ba, wǒmen jiǔ diǎn shàngkè — Go in quickly, we start class at nine."
    ]
   ],
   "qs": [
    {
     "q": "Why did B wake up late?",
     "a": [
      "he finished work at ten",
      "she finished work late",
      "finished work at ten last night",
      "worked late"
     ]
    },
    {
     "q": "How long did B's journey take?",
     "a": [
      "ten minutes",
      "10 minutes"
     ]
    }
   ]
  },
  "text": {
   "title": "星期一的早上",
   "kind": "Story",
   "paras": [
    [
     "我通常七点起床，可是这个星期一我五点就醒了。我不想再睡觉，六点就出门了。",
     "wǒ tōngcháng qī diǎn qǐchuáng, kěshì zhège xīngqīyī wǒ wǔ diǎn jiù xǐng le. wǒ bù xiǎng zài shuìjiào, liù diǎn jiù chūmén le — I usually get up at seven, but this Monday I was awake at five. I didn't want to go back to sleep, and I had left the house by six."
    ],
    [
     "路上的车很多，公共汽车开得很慢。现在才六点半，怎么会堵车呢？我八点半才到公司。",
     "lùshang de chē hěn duō, gōnggòng qìchē kāi de hěn màn. xiànzài cái liù diǎn bàn, zěnme huì dǔchē ne? wǒ bā diǎn bàn cái dào gōngsī — There were a lot of cars on the road and the bus went very slowly. It was only half past six; how could there be a traffic jam? I didn't get to the office until half past eight."
    ],
    [
     "我们九点开会，可是小王九点一刻才来。他说：“我昨天晚上十点才下班，今天八点半才醒。”大家都笑了。",
     "wǒmen jiǔ diǎn kāihuì, kěshì Xiǎo Wáng jiǔ diǎn yí kè cái lái. tā shuō: “wǒ zuótiān wǎnshang shí diǎn cái xiàbān, jīntiān bā diǎn bàn cái xǐng.” dàjiā dōu xiào le — We had a meeting at nine, but Xiao Wang didn't come until quarter past. He said, “I didn't finish work until ten last night, and I didn't wake up until half past eight today.” Everybody laughed."
    ]
   ],
   "qs": [
    {
     "q": "What time did the writer wake up on Monday?",
     "a": [
      "five",
      "five o'clock",
      "5",
      "5 o'clock"
     ]
    },
    {
     "q": "When did the writer get to the office?",
     "a": [
      "half past eight",
      "8:30",
      "eight thirty"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend about a day when things happened earlier or later than usual (about 100 characters).",
   "sub": "Says what usually happens with 通常, then uses 就 at least twice for early events and 才 at least twice for late ones.",
   "use": [
    "通常",
    "可是",
    "睡觉"
   ],
   "model": [
    "我通常七点起床，可是今天我五点就醒了。我六点半就到了公司，可是公司还没有人。我的同事九点才来。晚上我们开会，我八点才下班。路上堵车，我九点半才到家。我太累了，十点就睡觉了。明天我想晚一点儿起床！",
    "The usual time comes first, so the reader can feel why each 就 is early and each 才 is late."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Formal and informal requests: 劳驾, 麻烦您 and 麻烦你啦",
  "goal": "Make a request formally to a stranger and casually to a friend, and switch between the two.",
  "can": [
   "Open a formal request with 劳驾, 请问 or 能麻烦您…吗",
   "Ask a customer's or guest's details with 我能问一下您的…吗",
   "Ask a friend informally with 你, 吧 and 麻烦你啦"
  ],
  "words": [
   [
    "劳驾",
    "excuse me; may I trouble you",
    "phrase",
    "láojià"
   ],
   [
    "请问",
    "excuse me, may I ask",
    "phrase",
    "qǐngwèn"
   ],
   [
    "左右",
    "about, approximately (after a number)",
    "adv",
    "zuǒyòu"
   ],
   [
    "等",
    "to wait",
    "v",
    "děng"
   ],
   [
    "姓名",
    "full name",
    "n",
    "xìngmíng"
   ],
   [
    "住址",
    "address",
    "n",
    "zhùzhǐ"
   ],
   [
    "服务员",
    "waiter, waitress",
    "n",
    "fúwùyuán"
   ],
   [
    "付账",
    "to pay the bill",
    "v",
    "fùzhàng"
   ],
   [
    "点菜",
    "to order food",
    "v",
    "diǎncài"
   ],
   [
    "一路顺风",
    "have a good trip",
    "phrase",
    "yílù shùnfēng"
   ],
   [
    "紧急情况",
    "emergency",
    "n",
    "jǐnjí qíngkuàng"
   ],
   [
    "联系",
    "to contact",
    "v",
    "liánxì"
   ],
   [
    "开窗",
    "to open the window",
    "v",
    "kāi chuāng"
   ],
   [
    "帮助",
    "help; to help",
    "n",
    "bāngzhù"
   ]
  ],
  "grammar": {
   "title": "Formal and informal requests",
   "summary": "To a stranger: 能麻烦您等一个小时左右吗？ Could I trouble you to wait about an hour? To a friend: 麻烦你啦。 Thanks for doing this.",
   "body": [
    "With strangers, customers and guests, open politely and keep **您**. **劳驾** gets someone's attention before a request: **劳驾**，来一杯咖啡。 **请问** comes before a question: 不好意思，**请问**我可以开窗吗？",
    "**能麻烦您…吗？** turns an instruction into a polite request: **能麻烦您**等一个小时左右吗？ The time with **左右** (“about”) makes it softer still.",
    "To ask for personal details, use **我能问一下您的…吗？**: 我能问一下**您的**姓名和住址吗？",
    "With a friend these forms sound stiff. Use **你**, a short sentence and a light ending. 你到了就打我电话。 is a plain instruction between friends, and **麻烦你啦** is a friendly thank-you in advance.",
    "One person uses both styles on the same day. The traveller in this unit says 谢谢**您**的帮助 at the hotel desk and **你**到了就打我电话 to a friend a few minutes later."
   ],
   "ex": [
    [
     "劳驾，来一杯咖啡。",
     "láojià, lái yì bēi kāfēi — Excuse me, a cup of coffee, please."
    ],
    [
     "能麻烦您等一个小时左右吗？",
     "néng máfan nín děng yí gè xiǎoshí zuǒyòu ma? — Could I trouble you to wait about an hour?"
    ],
    [
     "我能问一下您的姓名和住址吗？",
     "wǒ néng wèn yíxià nín de xìngmíng hé zhùzhǐ ma? — May I ask you for your name and address?"
    ],
    [
     "不好意思，请问我可以开窗吗？",
     "bù hǎoyìsi, qǐngwèn wǒ kěyǐ kāi chuāng ma? — Excuse me, may I open the window?"
    ],
    [
     "麻烦你啦。",
     "máfan nǐ la — Sorry to trouble you. (to a friend)"
    ],
    [
     "你到了就打我电话。",
     "nǐ dào le jiù dǎ wǒ diànhuà — Call me as soon as you arrive. (to a friend)"
    ]
   ],
   "drills": [
    [
     "To a waiter you don't know: Excuse me, a cup of coffee, please. (begin with 劳驾)",
     [
      "劳驾，来一杯咖啡。"
     ]
    ],
    [
     "At a hotel desk: May I ask you for your name and address?",
     [
      "我能问一下您的姓名和住址吗？"
     ]
    ],
    [
     "To a customer: Could I trouble you to wait about an hour?",
     [
      "能麻烦您等一个小时左右吗？"
     ]
    ],
    [
     "To a guest who is leaving on a journey: Have a good trip. (formal, begin with 祝)",
     [
      "祝您一路顺风。"
     ]
    ],
    [
     "To a friend: Call me as soon as you arrive. (use 就 and 打我电话)",
     [
      "你到了就打我电话。"
     ]
    ],
    [
     "In a restaurant: Waiter, I would like to pay. (use 付账)",
     [
      "服务员，我想付账。"
     ]
    ]
   ],
   "mistake": [
    "能麻烦你等一个小时左右吗？",
    "能麻烦您等一个小时左右吗？",
    "To a customer or guest, keep 您; 你 does not match the formal opening."
   ]
  },
  "dialogue": {
   "title": "在旅馆",
   "lines": [
    [
     "A",
     "请问，现在有房间吗？",
     "qǐngwèn, xiànzài yǒu fángjiān ma? — Excuse me, are there any rooms now?"
    ],
    [
     "B",
     "有。我能问一下您的姓名和住址吗？",
     "yǒu. wǒ néng wèn yíxià nín de xìngmíng hé zhùzhǐ ma? — Yes. May I ask you for your name and address?"
    ],
    [
     "A",
     "可以。我叫王明，住在北京。",
     "kěyǐ. wǒ jiào Wáng Míng, zhù zài Běijīng — Certainly. My name is Wang Ming and I live in Beijing."
    ],
    [
     "B",
     "谢谢。能麻烦您等一个小时左右吗？",
     "xièxie. néng máfan nín děng yí gè xiǎoshí zuǒyòu ma? — Thank you. Could I trouble you to wait about an hour?"
    ],
    [
     "A",
     "没关系。劳驾，来一杯咖啡。",
     "méi guānxi. láojià, lái yì bēi kāfēi — That's all right. A cup of coffee, please."
    ],
    [
     "B",
     "好，请坐。",
     "hǎo, qǐng zuò — Certainly. Please have a seat."
    ],
    [
     "A",
     "谢谢您的帮助。",
     "xièxie nín de bāngzhù — Thank you for your help."
    ]
   ],
   "qs": [
    {
     "q": "How long must the guest wait?",
     "a": [
      "about an hour",
      "an hour",
      "one hour"
     ]
    },
    {
     "q": "What does the guest order?",
     "a": [
      "coffee",
      "a cup of coffee"
     ]
    }
   ]
  },
  "text": {
   "title": "三条短信",
   "kind": "Letter",
   "paras": [
    [
     "王先生，您好！您的房间已经准备好了。能麻烦您三点左右来吗？紧急情况下，您可以联系我。",
     "Wáng xiānsheng, nín hǎo! nín de fángjiān yǐjīng zhǔnbèi hǎo le. néng máfan nín sān diǎn zuǒyòu lái ma? jǐnjí qíngkuàng xià, nín kěyǐ liánxì wǒ — Hello, Mr Wang! Your room is ready. Could I trouble you to come at about three? In an emergency you can contact me."
    ],
    [
     "小李，我到北京了！房间很好，就是有点儿贵。晚上一起吃饭吧，你来点菜，我来付账！你到了就打我电话。",
     "Xiǎo Lǐ, wǒ dào Běijīng le! fángjiān hěn hǎo, jiùshì yǒudiǎnr guì. wǎnshang yìqǐ chīfàn ba, nǐ lái diǎncài, wǒ lái fùzhàng! nǐ dào le jiù dǎ wǒ diànhuà — Xiao Li, I'm in Beijing! The room is nice, just a bit expensive. Let's eat together tonight: you order, I'll pay! Call me as soon as you get there."
    ],
    [
     "小王，我在车上，路上堵车。再给我五分钟。你在门口等我一下，麻烦你啦！",
     "Xiǎo Wáng, wǒ zài chē shàng, lùshang dǔchē. zài gěi wǒ wǔ fēnzhōng. nǐ zài ménkǒu děng wǒ yíxià, máfan nǐ la! — Xiao Wang, I'm on the bus and there's a traffic jam. Give me five more minutes. Wait for me at the door, thanks!"
    ]
   ],
   "qs": [
    {
     "q": "Which message is formal: the first, second or third?",
     "a": [
      "the first",
      "first",
      "1"
     ]
    },
    {
     "q": "Who will pay for dinner?",
     "a": [
      "Xiao Wang",
      "Wang",
      "the traveller"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at a hotel desk. An older guest you have never met has arrived early. Ask the guest to wait about an hour.",
    "criteria": [
     "Uses 您, not 你",
     "Uses the polite frame 能麻烦您…吗",
     "Gives the approximate time with 左右"
    ],
    "model": [
     "不好意思，能麻烦您等一个小时左右吗？",
     "bù hǎoyìsi, néng máfan nín děng yí gè xiǎoshí zuǒyòu ma? — I'm sorry, could I trouble you to wait about an hour?"
    ],
    "evidence": [
     "能麻烦您等一个小时左右吗？",
     "néng máfan nín děng yí gè xiǎoshí zuǒyòu ma? — Could I trouble you to wait about an hour?"
    ]
   },
   {
    "prompt": "You are late to meet a close friend. Send a text: ask for five more minutes and thank your friend casually for the trouble.",
    "criteria": [
     "Uses 你, not 您",
     "Uses a short direct sentence rather than 能麻烦您…吗",
     "Ends with the casual 麻烦你啦"
    ],
    "model": [
     "再给我五分钟，麻烦你啦！",
     "zài gěi wǒ wǔ fēnzhōng, máfan nǐ la! — Give me five more minutes, thanks!"
    ],
    "evidence": [
     "麻烦你啦。",
     "máfan nǐ la — Sorry to trouble you. (to a friend)"
    ]
   },
   {
    "prompt": "You answer the phone for a company. An unknown customer is calling. Ask politely for the customer's full name.",
    "criteria": [
     "Uses 您的, not 你的",
     "Uses 我能问一下…吗 rather than a direct question",
     "Uses the formal word 姓名"
    ],
    "model": [
     "请问，我能问一下您的姓名吗？",
     "qǐngwèn, wǒ néng wèn yíxià nín de xìngmíng ma? — Excuse me, may I ask your name?"
    ],
    "evidence": [
     "我能问一下您的姓名和住址吗？",
     "wǒ néng wèn yíxià nín de xìngmíng hé zhùzhǐ ma? — May I ask you for your name and address?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "先…然后…最后: telling things in order",
  "goal": "Tell a story or give instructions in order with 先, 再, 然后 and 最后.",
  "can": [
   "Order two steps with 先…再… or 先…然后…",
   "Give directions step by step with 然后",
   "Close a sequence with 最后"
  ],
  "words": [
   [
    "先",
    "first",
    "adv",
    "xiān"
   ],
   [
    "再",
    "then; again (for something still to come)",
    "adv",
    "zài"
   ],
   [
    "然后",
    "then, after that",
    "conj",
    "ránhòu"
   ],
   [
    "最后",
    "finally; last",
    "adv",
    "zuìhòu"
   ],
   [
    "伤口",
    "wound",
    "n",
    "shāngkǒu"
   ],
   [
    "清洗",
    "to clean, to wash out",
    "v",
    "qīngxǐ"
   ],
   [
    "绷带",
    "bandage",
    "n",
    "bēngdài"
   ],
   [
    "红绿灯",
    "traffic lights",
    "n",
    "hónglǜdēng"
   ],
   [
    "预定",
    "to book",
    "v",
    "yùdìng"
   ],
   [
    "机票",
    "plane ticket",
    "n",
    "jīpiào"
   ],
   [
    "飞机",
    "plane",
    "n",
    "fēijī"
   ],
   [
    "旅程",
    "journey",
    "n",
    "lǚchéng"
   ],
   [
    "完成",
    "to complete",
    "v",
    "wánchéng"
   ],
   [
    "搬",
    "to move (house or things)",
    "v",
    "bān"
   ]
  ],
  "grammar": {
   "title": "Sequence: 先, 再, 然后, 最后",
   "summary": "先 and 再 order two steps: 他先清洗了伤口，再绑上绷带。 He cleaned the wound first and then put on a bandage.",
   "body": [
    "**先** (“first”) and **再** (“then”) stand directly before their verbs, after the subject: 他**先**清洗了伤口，**再**绑上绷带。",
    "**然后** (“after that”) opens a new clause, so it comes before everything else in that clause: 我学习了两个多小时，**然后**就去睡觉了。",
    "The same words work for instructions: 你往前走，**然后**往右转，过了红绿灯就到了。 And for plans: **先**坐飞机到北京，**然后**坐火车。",
    "**最后** gives the last step or the final result: 丹和琳达**最后**搬去了伦敦。 Like 先, it can follow the subject."
   ],
   "ex": [
    [
     "他先清洗了伤口，再绑上绷带。",
     "tā xiān qīngxǐ le shāngkǒu, zài bǎng shàng bēngdài — He cleaned the wound first and then put on a bandage."
    ],
    [
     "我学习了两个多小时，然后就去睡觉了。",
     "wǒ xuéxí le liǎng gè duō xiǎoshí, ránhòu jiù qù shuìjiào le — I studied for more than two hours, and then I went to bed."
    ],
    [
     "你往前走，然后往右转，过了红绿灯就到了。",
     "nǐ wǎng qián zǒu, ránhòu wǎng yòu zhuǎn, guò le hónglǜdēng jiù dào le — Go forward, then turn right; once you're past the traffic lights, you're there."
    ],
    [
     "预定机票时我决定最容易的办法就是先坐飞机到北京，然后坐火车完成我的旅程。",
     "yùdìng jīpiào shí wǒ juédìng zuì róngyì de bànfǎ jiù shì xiān zuò fēijī dào Běijīng, ránhòu zuò huǒchē wánchéng wǒ de lǚchéng — When booking flights, I decided the easiest way was to fly to Beijing first and then complete my journey by train."
    ],
    [
     "丹和琳达最后搬去了伦敦。",
     "Dān hé Líndá zuìhòu bān qù le Lúndūn — Dan and Linda eventually moved to London."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: I looked at Tom, and then I smiled. (use 看着 and 笑了)",
     [
      "我看着汤姆，然后笑了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: He cleaned the wound first and then put on a bandage. (use 先, 再, 绑上)",
     [
      "他先清洗了伤口，再绑上绷带。"
     ]
    ],
    [
     "Tell a visitor: Go forward, then turn right. (use 转)",
     [
      "你往前走，然后往右转。",
      "往前走，然后往右转。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I studied for more than two hours, and then I went to bed.",
     [
      "我学习了两个多小时，然后就去睡觉了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: First go by plane to Beijing, then go by train. (no subject)",
     [
      "先坐飞机到北京，然后坐火车。"
     ]
    ]
   ],
   "mistake": [
    "先他清洗了伤口，再绑上绷带。",
    "他先清洗了伤口，再绑上绷带。",
    "先 follows the subject and stands before the verb."
   ]
  },
  "dialogue": {
   "title": "你的手怎么了？",
   "lines": [
    [
     "A",
     "你的手怎么了？",
     "nǐ de shǒu zěnme le? — What happened to your hand?"
    ],
    [
     "B",
     "我刚才做饭的时候不小心受伤了。",
     "wǒ gāngcái zuòfàn de shíhou bù xiǎoxīn shòushāng le — I hurt it by accident while I was cooking just now."
    ],
    [
     "A",
     "你应该先清洗伤口，再绑上绷带。",
     "nǐ yīnggāi xiān qīngxǐ shāngkǒu, zài bǎng shàng bēngdài — You should clean the wound first and then put on a bandage."
    ],
    [
     "B",
     "可是我家里没有绷带。药店在哪儿？",
     "kěshì wǒ jiā lǐ méiyǒu bēngdài. yàodiàn zài nǎr? — But I have no bandages at home. Where's the pharmacy?"
    ],
    [
     "A",
     "你往前走，然后往右转，过了红绿灯就到了。",
     "nǐ wǎng qián zǒu, ránhòu wǎng yòu zhuǎn, guò le hónglǜdēng jiù dào le — Go forward, then turn right; once you're past the traffic lights, you're there."
    ],
    [
     "B",
     "谢谢。我先去药店，然后去学校。",
     "xièxie. wǒ xiān qù yàodiàn, ránhòu qù xuéxiào — Thanks. I'll go to the pharmacy first and then to school."
    ],
    [
     "A",
     "别去学校了，你先休息一下吧。",
     "bié qù xuéxiào le, nǐ xiān xiūxi yíxià ba — Don't go to school, have a rest first."
    ]
   ],
   "qs": [
    {
     "q": "What must B do before putting on a bandage?",
     "a": [
      "clean the wound",
      "wash the wound"
     ]
    },
    {
     "q": "What will B pass just before reaching the pharmacy?",
     "a": [
      "the traffic lights",
      "traffic lights",
      "a traffic light"
     ]
    }
   ]
  },
  "text": {
   "title": "去哈尔滨",
   "kind": "Story",
   "paras": [
    [
     "去年冬天，我想去哈尔滨看雪。哈尔滨在中国的东北，离北京大概一千公里。预定机票时，我决定先坐飞机到北京，然后坐火车完成我的旅程。",
     "qùnián dōngtiān, wǒ xiǎng qù Hā'ěrbīn kàn xuě. Hā'ěrbīn zài Zhōngguó de dōngběi, lí Běijīng dàgài yì qiān gōnglǐ. yùdìng jīpiào shí, wǒ juédìng xiān zuò fēijī dào Běijīng, ránhòu zuò huǒchē wánchéng wǒ de lǚchéng — Last winter I wanted to go to Harbin to see the snow. Harbin is in the north-east of China, about a thousand kilometres from Beijing. When I booked my flight, I decided to fly to Beijing first and then complete my journey by train."
    ],
    [
     "到了北京，我先去看了一个老朋友。我们一起吃了午饭，然后他送我去火车站。我差点儿没赶上火车！",
     "dào le Běijīng, wǒ xiān qù kàn le yí gè lǎo péngyou. wǒmen yìqǐ chī le wǔfàn, ránhòu tā sòng wǒ qù huǒchēzhàn. wǒ chàdiǎnr méi gǎnshàng huǒchē! — When I got to Beijing, I went to see an old friend first. We had lunch together, and then he took me to the station. I nearly missed the train!"
    ],
    [
     "在火车上，我先给妈妈打了电话，再看了两个小时的书，最后睡着了。第二天早上我醒来的时候，外面都是雪。",
     "zài huǒchē shàng, wǒ xiān gěi māma dǎ le diànhuà, zài kàn le liǎng gè xiǎoshí de shū, zuìhòu shuìzháo le. dì-èr tiān zǎoshang wǒ xǐnglái de shíhou, wàimiàn dōu shì xuě — On the train I phoned my mum first, then read for two hours, and finally fell asleep. When I woke up the next morning, there was snow everywhere outside."
    ]
   ],
   "qs": [
    {
     "q": "How did the writer travel from Beijing to Harbin?",
     "a": [
      "by train",
      "train"
     ]
    },
    {
     "q": "What did the writer do first on the train?",
     "a": [
      "phoned mum",
      "called mum",
      "phoned his mother",
      "called her mother"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "一…就…: as soon as, whenever",
  "goal": "Link two events that follow each other at once with 一…就….",
  "can": [
   "Say “as soon as …” with 一 + verb, 就 + verb",
   "Use two different subjects: 天一黑，我们就回家",
   "Describe a habit or reaction: 她一看到蜘蛛就尖叫"
  ],
  "words": [
   [
    "看到",
    "to see, to catch sight of",
    "v",
    "kàndào"
   ],
   [
    "蜘蛛",
    "spider",
    "n",
    "zhīzhū"
   ],
   [
    "尖叫",
    "to scream",
    "v",
    "jiānjiào"
   ],
   [
    "一部分",
    "a part, some of",
    "n",
    "yí bùfen"
   ],
   [
    "焰火",
    "fireworks",
    "n",
    "yànhuǒ"
   ],
   [
    "闷热",
    "hot and stuffy, sultry",
    "adj",
    "mēnrè"
   ],
   [
    "心情",
    "mood",
    "n",
    "xīnqíng"
   ],
   [
    "开始",
    "to begin",
    "v",
    "kāishǐ"
   ],
   [
    "犯困",
    "to get sleepy",
    "v",
    "fànkùn"
   ],
   [
    "上网",
    "to go online",
    "v",
    "shàngwǎng"
   ],
   [
    "找",
    "to look for; to call on",
    "v",
    "zhǎo"
   ],
   [
    "一大笔钱",
    "a large sum of money",
    "phrase",
    "yí dà bǐ qián"
   ],
   [
    "捐",
    "to donate",
    "v",
    "juān"
   ],
   [
    "慈善机构",
    "charity (organisation)",
    "n",
    "císhàn jīgòu"
   ]
  ],
  "grammar": {
   "title": "一…就…: as soon as",
   "summary": "一 goes before the first verb and 就 before the second: 我工作一做完就来找你们。 I'll come and find you as soon as I've finished my work.",
   "body": [
    "**一** + first verb, **就** + second verb: the second event follows the first at once. 我工作**一**做完**就**来找你们。",
    "The pattern also describes what always happens. English then says “whenever”: 她**一**看到蜘蛛**就**尖叫。",
    "The two halves can have different subjects. 一 and 就 each follow their own subject: 天气**一**闷热，我的心情**就**不好。",
    "Here 一 is not a number and takes no measure word. Compare 我**一**得到**一大笔钱**就捐一部分给慈善机构: the first 一 means “as soon as”, the second means “a”."
   ],
   "ex": [
    [
     "我工作一做完就来找你们。",
     "wǒ gōngzuò yí zuòwán jiù lái zhǎo nǐmen — I'll come and find you as soon as I've finished my work."
    ],
    [
     "她一看到蜘蛛就尖叫。",
     "tā yí kàndào zhīzhū jiù jiānjiào — She screams whenever she sees a spider."
    ],
    [
     "天气一闷热，我的心情就不好。",
     "tiānqì yì mēnrè, wǒ de xīnqíng jiù bù hǎo — Whenever the weather is hot and stuffy, I'm in a bad mood."
    ],
    [
     "天一黑，就会开始放焰火了。",
     "tiān yì hēi, jiù huì kāishǐ fàng yànhuǒ le — As soon as it gets dark, the fireworks will start."
    ],
    [
     "我一得到一大笔钱就捐一部分给慈善机构。",
     "wǒ yì dédào yí dà bǐ qián jiù juān yí bùfen gěi císhàn jīgòu — Whenever I get a large sum of money, I donate part of it to charity."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: She screams whenever she sees a spider.",
     [
      "她一看到蜘蛛就尖叫。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Whenever the weather is hot and stuffy, I'm in a bad mood. (我的心情 … 不好)",
     [
      "天气一闷热，我的心情就不好。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I'll come and find you all as soon as I've finished my work.",
     [
      "我工作一做完就来找你们。"
     ]
    ],
    [
     "Say in Mandarin Chinese: As soon as I got home, I went to sleep. (use 到家 and 睡觉了)",
     [
      "我一到家就睡觉了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: As soon as it gets dark, we'll go home. (天 … 黑; 我们 … 回家)",
     [
      "天一黑，我们就回家。",
      "天一黑我们就回家。"
     ]
    ]
   ],
   "mistake": [
    "天气一闷热，就我的心情不好。",
    "天气一闷热，我的心情就不好。",
    "就 follows the second subject; it does not stand before it."
   ]
  },
  "dialogue": {
   "title": "晚上有焰火",
   "lines": [
    [
     "A",
     "你怎么不看书了？",
     "nǐ zěnme bú kàn shū le? — How come you've stopped reading?"
    ],
    [
     "B",
     "不知道为什么我一开始学习就会犯困。",
     "bù zhīdào wèi shénme wǒ yì kāishǐ xuéxí jiù huì fànkùn — For some reason, I get sleepy as soon as I start studying."
    ],
    [
     "A",
     "你昨天晚上几点睡觉的？",
     "nǐ zuótiān wǎnshang jǐ diǎn shuìjiào de? — What time did you go to bed last night?"
    ],
    [
     "B",
     "两点。我一上网就忘了时间。",
     "liǎng diǎn. wǒ yí shàngwǎng jiù wàng le shíjiān — Two. As soon as I go online, I lose track of time."
    ],
    [
     "A",
     "那你先睡一会儿吧。今天晚上有焰火。",
     "nà nǐ xiān shuì yíhuìr ba. jīntiān wǎnshang yǒu yànhuǒ — Then sleep for a while first. There are fireworks tonight."
    ],
    [
     "B",
     "太好了！几点开始？",
     "tài hǎo le! jǐ diǎn kāishǐ? — Great! What time does it start?"
    ],
    [
     "A",
     "天一黑，就会开始放焰火了。",
     "tiān yì hēi, jiù huì kāishǐ fàng yànhuǒ le — As soon as it gets dark, the fireworks will start."
    ],
    [
     "B",
     "好，我一醒就来找你。",
     "hǎo, wǒ yì xǐng jiù lái zhǎo nǐ — OK, I'll come and find you as soon as I wake up."
    ]
   ],
   "qs": [
    {
     "q": "Why did B go to bed so late?",
     "a": [
      "was online",
      "lost track of time online",
      "he was online",
      "she was on the internet"
     ]
    },
    {
     "q": "When do the fireworks start?",
     "a": [
      "as soon as it gets dark",
      "when it gets dark",
      "after dark"
     ]
    }
   ]
  },
  "text": {
   "title": "夏天的晚上",
   "kind": "Story",
   "paras": [
    [
     "我不喜欢夏天。天气一闷热，我的心情就不好。我一开始学习就犯困，可是晚上一上床又睡不着了。",
     "wǒ bù xǐhuan xiàtiān. tiānqì yì mēnrè, wǒ de xīnqíng jiù bù hǎo. wǒ yì kāishǐ xuéxí jiù fànkùn, kěshì wǎnshang yí shàngchuáng yòu shuìbuzháo le — I don't like summer. Whenever the weather is hot and stuffy, I'm in a bad mood. I get sleepy as soon as I start studying, but at night, as soon as I go to bed, I can't sleep any more."
    ],
    [
     "昨天下午，我的朋友小王打电话来。他说：“今天晚上有焰火。我工作一做完就来找你们。”我一听到这个消息就高兴了。",
     "zuótiān xiàwǔ, wǒ de péngyou Xiǎo Wáng dǎ diànhuà lái. tā shuō: “jīntiān wǎnshang yǒu yànhuǒ. wǒ gōngzuò yí zuòwán jiù lái zhǎo nǐmen.” wǒ yì tīngdào zhège xiāoxi jiù gāoxìng le — Yesterday afternoon my friend Xiao Wang phoned. He said, “There are fireworks tonight. I'll come and find you as soon as I've finished my work.” I cheered up as soon as I heard the news."
    ],
    [
     "天一黑，焰火就开始了。孩子们一看到焰火就大叫起来。那天晚上，我一回到家就睡着了。",
     "tiān yì hēi, yànhuǒ jiù kāishǐ le. háizimen yí kàndào yànhuǒ jiù dà jiào qǐlái. nà tiān wǎnshang, wǒ yì huídào jiā jiù shuìzháo le — As soon as it got dark, the fireworks started. The children shouted out loud the moment they saw them. That night I fell asleep as soon as I got home."
    ]
   ],
   "qs": [
    {
     "q": "What happens when the writer goes to bed in summer?",
     "a": [
      "can't sleep",
      "he can't sleep",
      "she can't fall asleep",
      "cannot sleep"
     ]
    },
    {
     "q": "When did Xiao Wang say he would come?",
     "a": [
      "as soon as he finished work",
      "after work",
      "when his work was done"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "越来越 and 越…越…: more and more",
  "goal": "Describe change and linked change with 越来越 and 越…越….",
  "can": [
   "Say “more and more” with 越来越 + adjective + 了",
   "Say “the more … the more …” with 越…越…",
   "Talk about “more and more people” with 越来越多的"
  ],
  "words": [
   [
    "越来越",
    "more and more",
    "adv",
    "yuèláiyuè"
   ],
   [
    "越",
    "the more … (in pairs)",
    "adv",
    "yuè"
   ],
   [
    "变得",
    "to become",
    "v",
    "biànde"
   ],
   [
    "天空",
    "sky",
    "n",
    "tiānkōng"
   ],
   [
    "暗",
    "dark, dim",
    "adj",
    "àn"
   ],
   [
    "生活条件",
    "living conditions",
    "n",
    "shēnghuó tiáojiàn"
   ],
   [
    "不耐烦",
    "impatient",
    "adj",
    "búnàifán"
   ],
   [
    "童年",
    "childhood",
    "n",
    "tóngnián"
   ],
   [
    "记忆",
    "memory",
    "n",
    "jìyì"
   ],
   [
    "模糊",
    "blurred, vague",
    "adj",
    "móhu"
   ],
   [
    "拥有",
    "to have, to own",
    "v",
    "yōngyǒu"
   ],
   [
    "事业",
    "career",
    "n",
    "shìyè"
   ],
   [
    "实现",
    "to achieve, to realise",
    "v",
    "shíxiàn"
   ],
   [
    "经济独立",
    "economic independence",
    "n",
    "jīngjì dúlì"
   ]
  ],
  "grammar": {
   "title": "越来越 and 越…越…",
   "summary": "越来越 before an adjective shows steady change: 人们的生活条件越来越好了。 People's living conditions are getting better and better.",
   "body": [
    "**越来越** + adjective describes a change that keeps going. A final **了** marks the new situation: 人们的生活条件**越来越**好了。",
    "The verb **变得** (“become”) can come first: 天空**变得越来越**暗了。",
    "**越** A **越** B ties two changes together, “the more A, the more B”: 我们**越**等**越**不耐烦。 The first 越 can take a verb, the second the result.",
    "Before a noun, “more and more” is **越来越多的**: **越来越多的**女人拥有自己的事业并实现和丈夫的经济独立。",
    "越来越 already carries the degree, so the adjectives in all these sentences stand without 很."
   ],
   "ex": [
    [
     "人们的生活条件越来越好了。",
     "rénmen de shēnghuó tiáojiàn yuèláiyuè hǎo le — People's living conditions are getting better and better."
    ],
    [
     "天空变得越来越暗了。",
     "tiānkōng biànde yuèláiyuè àn le — The sky became darker and darker."
    ],
    [
     "我们越等越不耐烦。",
     "wǒmen yuè děng yuè búnàifán — The longer we waited, the more impatient we became."
    ],
    [
     "我对童年的记忆越来越模糊了。",
     "wǒ duì tóngnián de jìyì yuèláiyuè móhu le — My memory of my childhood is getting more and more blurred."
    ],
    [
     "越来越多的女人拥有自己的事业并实现和丈夫的经济独立。",
     "yuèláiyuè duō de nǚrén yōngyǒu zìjǐ de shìyè bìng shíxiàn hé zhàngfu de jīngjì dúlì — More and more women have their own careers and achieve economic independence from their husbands."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: People's living conditions are getting better and better.",
     [
      "人们的生活条件越来越好了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: The sky became darker and darker. (use 变得)",
     [
      "天空变得越来越暗了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: The longer we waited, the more impatient we became.",
     [
      "我们越等越不耐烦。"
     ]
    ],
    [
     "Say in Mandarin Chinese: He is running faster and faster. (跑得 … 了)",
     [
      "他跑得越来越快了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Your Chinese is getting better and better. (to a friend; use 中文 and 了)",
     [
      "你的中文越来越好了。"
     ]
    ]
   ],
   "mistake": [
    "他跑得越来越很快了。",
    "他跑得越来越快了。",
    "越来越 already gives the degree, so do not add 很."
   ]
  },
  "dialogue": {
   "title": "车怎么还不来？",
   "lines": [
    [
     "A",
     "车怎么还不来？我们已经等了半个小时了。",
     "chē zěnme hái bù lái? wǒmen yǐjīng děng le bàn gè xiǎoshí le — Why hasn't the bus come yet? We've been waiting for half an hour."
    ],
    [
     "B",
     "我也越等越不耐烦。",
     "wǒ yě yuè děng yuè búnàifán — I'm getting more impatient the longer I wait, too."
    ],
    [
     "A",
     "你看，天空变得越来越暗了。",
     "nǐ kàn, tiānkōng biànde yuèláiyuè àn le — Look, the sky is getting darker and darker."
    ],
    [
     "B",
     "风也越来越大了。",
     "fēng yě yuèláiyuè dà le — The wind is getting stronger and stronger too."
    ],
    [
     "A",
     "我们走路回家吧。",
     "wǒmen zǒulù huí jiā ba — Let's walk home."
    ],
    [
     "B",
     "好，我们得走快一点儿，雨会越下越大的。",
     "hǎo, wǒmen děi zǒu kuài yìdiǎnr, yǔ huì yuè xià yuè dà de — OK, we have to walk a bit faster; the rain will get heavier and heavier."
    ],
    [
     "A",
     "等一下，车来了！",
     "děng yíxià, chē lái le! — Wait a moment, the bus is here!"
    ]
   ],
   "qs": [
    {
     "q": "How long have they been waiting?",
     "a": [
      "half an hour",
      "30 minutes",
      "thirty minutes"
     ]
    },
    {
     "q": "What does A suggest before the bus comes?",
     "a": [
      "walking home",
      "to walk home",
      "walk home"
     ]
    }
   ]
  },
  "text": {
   "title": "我的小镇",
   "kind": "Story",
   "paras": [
    [
     "我是在一个小镇上长大的。那时候镇上没有红绿灯，路上的车也很少。每天晚上，孩子们都在街上玩儿，越玩儿越高兴，谁也不想回家。",
     "wǒ shì zài yí gè xiǎo zhèn shàng zhǎngdà de. nà shíhou zhèn shàng méiyǒu hónglǜdēng, lùshang de chē yě hěn shǎo. měi tiān wǎnshang, háizimen dōu zài jiē shàng wánr, yuè wánr yuè gāoxìng, shéi yě bù xiǎng huí jiā — I grew up in a small town. At that time there were no traffic lights in the town and few cars on the roads. Every evening the children played in the street; the longer they played, the happier they were, and nobody wanted to go home."
    ],
    [
     "现在人们的生活条件越来越好了，路上的车也越来越多了。妈妈说，越来越多的女人拥有自己的事业，这让她很高兴。",
     "xiànzài rénmen de shēnghuó tiáojiàn yuèláiyuè hǎo le, lùshang de chē yě yuèláiyuè duō le. māma shuō, yuèláiyuè duō de nǚrén yōngyǒu zìjǐ de shìyè, zhè ràng tā hěn gāoxìng — Now people's living conditions are getting better and better, and there are more and more cars on the roads. My mum says that more and more women have their own careers, and that makes her happy."
    ],
    [
     "我对童年的记忆越来越模糊了。昨天我回到了那条老街。我越走越慢，因为每一座房子都让我想起一个朋友。天空变得越来越暗了，可是我还不想离开。",
     "wǒ duì tóngnián de jìyì yuèláiyuè móhu le. zuótiān wǒ huídào le nà tiáo lǎo jiē. wǒ yuè zǒu yuè màn, yīnwèi měi yí zuò fángzi dōu ràng wǒ xiǎngqǐ yí gè péngyou. tiānkōng biànde yuèláiyuè àn le, kěshì wǒ hái bù xiǎng líkāi — My memory of my childhood is getting more and more blurred. Yesterday I went back to that old street. I walked more and more slowly, because every house reminded me of a friend. The sky grew darker and darker, but I still didn't want to leave."
    ]
   ],
   "qs": [
    {
     "q": "What makes the writer's mother happy?",
     "a": [
      "more and more women have their own careers",
      "women having careers",
      "women have careers"
     ]
    },
    {
     "q": "Why did the writer walk more and more slowly?",
     "a": [
      "every house reminded him of a friend",
      "each house reminded the writer of a friend",
      "the houses brought back friends"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "除了…以外: except and besides",
  "goal": "Use 除了 to say “except” or “besides”, and make clear which one you mean.",
  "can": [
   "Say “except” with 除了…都",
   "Say “besides” with 除了…还 or 也",
   "Add 以外 or 之外 to close the phrase"
  ],
  "words": [
   [
    "除了",
    "except; besides",
    "prep",
    "chúle"
   ],
   [
    "以外",
    "apart from (closes 除了)",
    "n",
    "yǐwài"
   ],
   [
    "之外",
    "apart from (closes 除了)",
    "n",
    "zhīwài"
   ],
   [
    "蔬菜",
    "vegetables",
    "n",
    "shūcài"
   ],
   [
    "洋葱",
    "onion",
    "n",
    "yángcōng"
   ],
   [
    "数年",
    "several years",
    "n",
    "shù nián"
   ],
   [
    "看不见",
    "cannot see",
    "v",
    "kànbujiàn"
   ],
   [
    "建议",
    "advice, suggestion",
    "n",
    "jiànyì"
   ],
   [
    "习惯",
    "habit; to be used to",
    "n",
    "xíguàn"
   ],
   [
    "很少",
    "seldom; very few",
    "adv",
    "hěnshǎo"
   ],
   [
    "离开",
    "to leave",
    "v",
    "líkāi"
   ],
   [
    "桌子",
    "table, desk",
    "n",
    "zhuōzi"
   ],
   [
    "有空",
    "to have free time",
    "v",
    "yǒukòng"
   ],
   [
    "舒服",
    "comfortable; well",
    "adj",
    "shūfu"
   ]
  ],
  "grammar": {
   "title": "除了: except or besides",
   "summary": "The word after the comma decides the meaning: 除了水果，他什么都没吃。 Apart from fruit, he hasn't eaten anything.",
   "body": [
    "除了 can exclude or add. With **都** in the second half it excludes, “except”: **除了**洋葱我什么**都**可以吃。 I can eat everything, but not onions.",
    "The same **都** with a negative gives “nothing but”: **除了**雾我什么**都**看不见。",
    "With **还** or **也** it adds, “besides”: **除了**一些建议之外，我**还**给了他一辆自行车。 He got the advice and the bicycle.",
    "**以外** or **之外** may close the phrase. It is optional and changes nothing: 在家里**除了**吃饭**以外**我很少离开我的桌子。"
   ],
   "ex": [
    [
     "除了洋葱我什么都可以吃。",
     "chúle yángcōng wǒ shénme dōu kěyǐ chī — I can eat anything except onions."
    ],
    [
     "除了水果，他什么都没吃。",
     "chúle shuǐguǒ, tā shénme dōu méi chī — Apart from fruit, he hasn't eaten anything."
    ],
    [
     "除了雾我什么都看不见。",
     "chúle wù wǒ shénme dōu kànbujiàn — I could see nothing but fog."
    ],
    [
     "除了一些建议之外，我还给了他一辆自行车。",
     "chúle yìxiē jiànyì zhīwài, wǒ hái gěi le tā yí liàng zìxíngchē — Besides some advice, I also gave him a bicycle."
    ],
    [
     "这是我数年的习惯了，在家里除了吃饭以外我很少离开我的桌子。",
     "zhè shì wǒ shù nián de xíguàn le, zài jiā lǐ chúle chīfàn yǐwài wǒ hěn shǎo líkāi wǒ de zhuōzi — It has been my habit for several years: at home, apart from meals, I seldom leave my desk."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: I can eat anything except onions. (begin with 除了)",
     [
      "除了洋葱我什么都可以吃。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Apart from fruit, he hasn't eaten anything. (begin with 除了)",
     [
      "除了水果，他什么都没吃。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I could see nothing but fog. (begin with 除了)",
     [
      "除了雾我什么都看不见。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Besides some advice, I also gave him a bicycle. (begin with 除了; close the phrase with 之外; use 一辆)",
     [
      "除了一些建议之外，我还给了他一辆自行车。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Except Monday, I have free time every day. (begin with 除了)",
     [
      "除了星期一，我每天都有空。",
      "除了星期一以外，我每天都有空。"
     ]
    ]
   ],
   "mistake": [
    "除了一些建议之外，我都给了他一辆自行车。",
    "除了一些建议之外，我还给了他一辆自行车。",
    "To add something (“besides”), use 还 in the second half; 都 is for “except”."
   ]
  },
  "dialogue": {
   "title": "点菜",
   "lines": [
    [
     "A",
     "你想吃什么？今天我来点菜。",
     "nǐ xiǎng chī shénme? jīntiān wǒ lái diǎncài — What would you like to eat? I'll order today."
    ],
    [
     "B",
     "除了洋葱我什么都可以吃。",
     "chúle yángcōng wǒ shénme dōu kěyǐ chī — I can eat anything except onions."
    ],
    [
     "A",
     "好。除了鱼，我们还要什么？",
     "hǎo. chúle yú, wǒmen hái yào shénme? — OK. Besides fish, what else shall we have?"
    ],
    [
     "B",
     "再要一点儿蔬菜吧。小李怎么没来？",
     "zài yào yìdiǎnr shūcài ba. Xiǎo Lǐ zěnme méi lái? — Let's have some vegetables too. Why hasn't Xiao Li come?"
    ],
    [
     "A",
     "他不舒服。这两天除了水果，他什么都没吃。",
     "tā bù shūfu. zhè liǎng tiān chúle shuǐguǒ, tā shénme dōu méi chī — He isn't well. These past two days he hasn't eaten anything apart from fruit."
    ],
    [
     "B",
     "我们吃完饭去看看他吧。你明天有空吗？",
     "wǒmen chīwán fàn qù kànkan tā ba. nǐ míngtiān yǒu kòng ma? — Let's go and see him after the meal. Or are you free tomorrow?"
    ],
    [
     "A",
     "除了今天晚上，我这个星期都很忙。现在就去吧。",
     "chúle jīntiān wǎnshang, wǒ zhège xīngqī dōu hěn máng. xiànzài jiù qù ba — Except for tonight, I'm busy all week. Let's go right away."
    ]
   ],
   "qs": [
    {
     "q": "What can't B eat?",
     "a": [
      "onions",
      "onion"
     ]
    },
    {
     "q": "What has Xiao Li eaten these two days?",
     "a": [
      "only fruit",
      "fruit",
      "nothing but fruit"
     ]
    }
   ]
  },
  "text": {
   "title": "新同事小林",
   "kind": "Story",
   "paras": [
    [
     "小林是我们公司新来的同事。除了洋葱他什么都可以吃，所以跟他一起去饭馆很容易。",
     "Xiǎo Lín shì wǒmen gōngsī xīn lái de tóngshì. chúle yángcōng tā shénme dōu kěyǐ chī, suǒyǐ gēn tā yìqǐ qù fànguǎn hěn róngyì — Xiao Lin is a new colleague at our company. He can eat anything except onions, so going to a restaurant with him is easy."
    ],
    [
     "他工作很认真，除了吃饭以外很少离开他的桌子。可是除了工作，他还有很多爱好：他会下棋，也会弹吉他。除了星期一，他每天晚上都去跑步。",
     "tā gōngzuò hěn rènzhēn, chúle chīfàn yǐwài hěn shǎo líkāi tā de zhuōzi. kěshì chúle gōngzuò, tā hái yǒu hěn duō àihào: tā huì xiàqí, yě huì tán jítā. chúle xīngqīyī, tā měi tiān wǎnshang dōu qù pǎobù — He works hard and seldom leaves his desk except to eat. But besides work he also has many hobbies: he can play chess and the guitar. He goes running every evening except Monday."
    ],
    [
     "上个星期他生病了。除了我以外，还有三个同事去看他。我们给了他很多建议，可是他笑着说：“除了睡觉，我什么都不想做。”",
     "shàng gè xīngqī tā shēngbìng le. chúle wǒ yǐwài, hái yǒu sān gè tóngshì qù kàn tā. wǒmen gěi le tā hěn duō jiànyì, kěshì tā xiào zhe shuō: “chúle shuìjiào, wǒ shénme dōu bù xiǎng zuò.” — Last week he was ill. Besides me, three other colleagues went to see him. We gave him lots of advice, but he said with a smile, “I don't want to do anything except sleep.”"
    ]
   ],
   "qs": [
    {
     "q": "On which evening does Xiao Lin not go running?",
     "a": [
      "Monday",
      "Mondays"
     ]
    },
    {
     "q": "How many colleagues visited him in all, counting the writer?",
     "a": [
      "four",
      "4"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "让 and 叫: make, let and have someone do it",
  "goal": "Say what someone asks, lets or makes another person do with 让 and 叫.",
  "can": [
   "Report a request with 让 + person + verb",
   "Give or refuse permission with 让 and 不让",
   "Have something done with 叫人 + 把 …"
  ],
  "words": [
   [
    "跳下去",
    "to jump down",
    "v",
    "tiào xiàqù"
   ],
   [
    "递给",
    "to pass to",
    "v",
    "dì gěi"
   ],
   [
    "雨天",
    "rainy day",
    "n",
    "yǔtiān"
   ],
   [
    "情绪低落",
    "depressed, in low spirits",
    "phrase",
    "qíngxù dīluò"
   ],
   [
    "自行车",
    "bicycle",
    "n",
    "zìxíngchē"
   ],
   [
    "修好",
    "to repair (successfully)",
    "v",
    "xiūhǎo"
   ],
   [
    "一下午",
    "a whole afternoon",
    "phrase",
    "yí xiàwǔ"
   ],
   [
    "坏了",
    "to be broken",
    "v",
    "huài le"
   ],
   [
    "学生",
    "student",
    "n",
    "xuéshēng"
   ],
   [
    "态度",
    "attitude",
    "n",
    "tàidù"
   ],
   [
    "改进",
    "to improve",
    "v",
    "gǎijìn"
   ],
   [
    "失望",
    "disappointed",
    "adj",
    "shīwàng"
   ],
   [
    "提前",
    "in advance",
    "adv",
    "tíqián"
   ],
   [
    "坐下",
    "to sit down",
    "v",
    "zuòxià"
   ]
  ],
  "grammar": {
   "title": "让 and 叫: make, let, have",
   "summary": "让 + person + verb covers “ask”, “let” and “make”: 他让我把盐递给他。 He asked me to pass him the salt.",
   "body": [
    "**让** takes a person and then a second verb. With a request it means “ask” or “tell”: 他**让我**把盐递给他。 她**叫他**坐下。 shows that **叫** works the same way.",
    "With permission it means “let”: **让我**为你做这件事！ The negative stands before 让: 我**不会让**你跳下去的。",
    "With a feeling it means “make”. The subject can be a thing: 雨天**让我**情绪低落。",
    "**叫人** + 把 + thing + verb means that you have someone do a job for you: 我**叫人把**我的自行车修好了。 You did not repair it yourself."
   ],
   "ex": [
    [
     "他让我把盐递给他。",
     "tā ràng wǒ bǎ yán dì gěi tā — He asked me to pass him the salt."
    ],
    [
     "她叫他坐下。",
     "tā jiào tā zuòxià — She asked him to sit down."
    ],
    [
     "雨天让我情绪低落。",
     "yǔtiān ràng wǒ qíngxù dīluò — Rainy days make me depressed."
    ],
    [
     "我不会让你跳下去的。",
     "wǒ bú huì ràng nǐ tiào xiàqù de — I won't let you jump down."
    ],
    [
     "我叫人把我的自行车修好了。",
     "wǒ jiào rén bǎ wǒ de zìxíngchē xiūhǎo le — I had my bicycle repaired."
    ],
    [
     "为了改进学生的学习态度，学校让他们晚一个小时来上课。",
     "wèile gǎijìn xuésheng de xuéxí tàidu, xuéxiào ràng tāmen wǎn yí gè xiǎoshí lái shàngkè — To improve the students' attitude to their studies, the school lets them come to class an hour later."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: Let me do this for you! (to a friend; use 这件事)",
     [
      "让我为你做这件事！"
     ]
    ],
    [
     "Say in Mandarin Chinese: Rainy days make me depressed.",
     [
      "雨天让我情绪低落。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I had my bicycle repaired. (use 叫人把)",
     [
      "我叫人把我的自行车修好了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: He asked me to pass him the salt. (use 让)",
     [
      "他让我把盐递给他。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I will let you know in advance. (to a friend; use 会)",
     [
      "我会让你提前知道。"
     ]
    ],
    [
     "Say in Mandarin Chinese: She asked him to sit down. (use 叫)",
     [
      "她叫他坐下。"
     ]
    ]
   ],
   "mistake": [
    "雨天让情绪低落我。",
    "雨天让我情绪低落。",
    "The person comes directly after 让, before the feeling or action."
   ]
  },
  "dialogue": {
   "title": "你让我等了一下午",
   "lines": [
    [
     "A",
     "你让我等了一下午！",
     "nǐ ràng wǒ děng le yí xiàwǔ! — You kept me waiting all afternoon!"
    ],
    [
     "B",
     "对不起，我的自行车坏了。",
     "duìbuqǐ, wǒ de zìxíngchē huài le — Sorry, my bicycle was broken."
    ],
    [
     "A",
     "你怎么不给我打电话？",
     "nǐ zěnme bù gěi wǒ dǎ diànhuà? — Why didn't you phone me?"
    ],
    [
     "B",
     "手机在家里。我叫人把我的自行车修好了，就来了。",
     "shǒujī zài jiā lǐ. wǒ jiào rén bǎ wǒ de zìxíngchē xiūhǎo le, jiù lái le — My phone's at home. I had my bicycle repaired and came straight here."
    ],
    [
     "A",
     "这真让我失望。",
     "zhè zhēn ràng wǒ shīwàng — That really disappoints me."
    ],
    [
     "B",
     "下次我会让你提前知道。今天让我请你吃饭吧。",
     "xià cì wǒ huì ràng nǐ tíqián zhīdào. jīntiān ràng wǒ qǐng nǐ chīfàn ba — Next time I'll let you know in advance. Let me treat you to dinner today."
    ],
    [
     "A",
     "好吧，我原谅你。",
     "hǎo ba, wǒ yuánliàng nǐ — All right, I forgive you."
    ]
   ],
   "qs": [
    {
     "q": "Why was B late?",
     "a": [
      "the bicycle was broken",
      "his bike broke",
      "her bicycle was broken",
      "broken bicycle"
     ]
    },
    {
     "q": "What does B offer to do today?",
     "a": [
      "treat A to dinner",
      "buy dinner",
      "pay for a meal",
      "invite A to eat"
     ]
    }
   ]
  },
  "text": {
   "title": "修电脑",
   "kind": "Story",
   "paras": [
    [
     "上个星期我的电脑坏了。我给一家公司打了电话，他们让我在家里等。",
     "shàng gè xīngqī wǒ de diànnǎo huài le. wǒ gěi yì jiā gōngsī dǎ le diànhuà, tāmen ràng wǒ zài jiā lǐ děng — Last week my computer broke. I phoned a company, and they told me to wait at home."
    ],
    [
     "他们让我等了一下午，可是没有人来。晚上我又打电话，一个年轻人让我再等一天。这让我很生气，也让我很失望。",
     "tāmen ràng wǒ děng le yí xiàwǔ, kěshì méiyǒu rén lái. wǎnshang wǒ yòu dǎ diànhuà, yí gè niánqīngrén ràng wǒ zài děng yì tiān. zhè ràng wǒ hěn shēngqì, yě ràng wǒ hěn shīwàng — They kept me waiting all afternoon, but nobody came. In the evening I phoned again, and a young man told me to wait one more day. That made me angry, and it disappointed me too."
    ],
    [
     "第二天，公司的经理来了。他让我坐下，自己把电脑修好了。我想付钱，可是他不让我付。他说：“我们的态度还要改进。”",
     "dì-èr tiān, gōngsī de jīnglǐ lái le. tā ràng wǒ zuòxià, zìjǐ bǎ diànnǎo xiūhǎo le. wǒ xiǎng fù qián, kěshì tā bú ràng wǒ fù. tā shuō: “wǒmen de tàidu hái yào gǎijìn.” — The next day the company's manager came. He had me sit down and repaired the computer himself. I wanted to pay, but he wouldn't let me. He said, “Our attitude still needs to improve.”"
    ]
   ],
   "qs": [
    {
     "q": "Who repaired the computer?",
     "a": [
      "the manager",
      "the company's manager"
     ]
    },
    {
     "q": "How much did the writer pay?",
     "a": [
      "nothing",
      "he paid nothing",
      "0"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "必须, 应该, 最好, 不必: how strong is the advice?",
  "goal": "Tell apart and use obligation, advice and the absence of obligation.",
  "can": [
   "State a rule with 必须",
   "Give advice with 应该 and 最好",
   "Say that something isn't necessary with 不必"
  ],
  "words": [
   [
    "必须",
    "must, have to",
    "adv",
    "bìxū"
   ],
   [
    "应该",
    "should",
    "v",
    "yīnggāi"
   ],
   [
    "最好",
    "had better; best",
    "adv",
    "zuìhǎo"
   ],
   [
    "尽快",
    "as soon as possible",
    "adv",
    "jǐnkuài"
   ],
   [
    "付",
    "to pay",
    "v",
    "fù"
   ],
   [
    "押金",
    "deposit",
    "n",
    "yājīn"
   ],
   [
    "至少",
    "at least",
    "adv",
    "zhìshǎo"
   ],
   [
    "购买",
    "to purchase",
    "v",
    "gòumǎi"
   ],
   [
    "任何",
    "any",
    "adj",
    "rènhé"
   ],
   [
    "愿意",
    "to be willing",
    "v",
    "yuànyì"
   ],
   [
    "马上",
    "at once, right away",
    "adv",
    "mǎshàng"
   ],
   [
    "洗手",
    "to wash one's hands",
    "v",
    "xǐshǒu"
   ],
   [
    "厕所",
    "toilet",
    "n",
    "cèsuǒ"
   ],
   [
    "注意",
    "to pay attention",
    "v",
    "zhùyì"
   ]
  ],
  "grammar": {
   "title": "必须, 应该, 最好, 不必",
   "summary": "必须 leaves no choice: 你必须付三个月的房租作为押金。 You have to pay three months' rent as a deposit.",
   "body": [
    "**必须** is a rule or a hard necessity: 你**必须**付三个月的房租作为押金。 There is no choice.",
    "**应该** is what is right or sensible: 您**应该**去看看医生。 The listener can still decide.",
    "**最好** recommends the best course, like “had better”: 你**最好**尽快去做。 It goes after the subject and before the verb.",
    "The opposite of an obligation is **不必**, “needn't”: 您现在**不必**购买任何东西。 It does not forbid anything. A polite speaker can use it to free someone: 如果您不愿意的话，就**不必**回答。",
    "**不应该** is different. It says that doing the thing is wrong: 你**不应该**出去。"
   ],
   "ex": [
    [
     "你必须付三个月的房租作为押金。",
     "nǐ bìxū fù sān gè yuè de fángzū zuòwéi yājīn — You have to pay three months' rent as a deposit."
    ],
    [
     "您应该去看看医生。",
     "nín yīnggāi qù kànkan yīshēng — You should go and see the doctor."
    ],
    [
     "你最好尽快去做。",
     "nǐ zuìhǎo jǐnkuài qù zuò — You'd better do it as soon as possible."
    ],
    [
     "您现在不必购买任何东西。",
     "nín xiànzài búbì gòumǎi rènhé dōngxi — You don't have to buy anything right now."
    ],
    [
     "如果您不愿意的话，就不必回答。",
     "rúguǒ nín bú yuànyì dehuà, jiù búbì huídá — If you're not willing to, you don't have to answer."
    ],
    [
     "离开厕所前应该洗手。",
     "líkāi cèsuǒ qián yīnggāi xǐshǒu — You should wash your hands before leaving the toilet."
    ]
   ],
   "drills": [
    [
     "To an older stranger: You should go and see the doctor. (use 看看)",
     [
      "您应该去看看医生。"
     ]
    ],
    [
     "To a friend: You'd better do it as soon as possible.",
     [
      "你最好尽快去做。"
     ]
    ],
    [
     "To a customer: You don't have to buy anything right now.",
     [
      "您现在不必购买任何东西。"
     ]
    ],
    [
     "To a tenant, as a rule (use 你): You have to pay three months' rent as a deposit.",
     [
      "你必须付三个月的房租作为押金。"
     ]
    ],
    [
     "To a stranger: If you're not willing to, you don't have to answer. (如果…的话，就…)",
     [
      "如果您不愿意的话，就不必回答。"
     ]
    ],
    [
     "To a friend: You should pay more attention to what you say. (use 更注意 and 你说的话)",
     [
      "你应该更注意你说的话。"
     ]
    ]
   ],
   "mistake": [
    "你最好不必告诉别人这件事。",
    "你最好不要告诉别人这件事。",
    "不必 means “needn't”, not “don't”. To advise against something, say 最好不要."
   ]
  },
  "dialogue": {
   "title": "看医生",
   "lines": [
    [
     "A",
     "医生，我最近晚上睡不好。",
     "yīshēng, wǒ zuìjìn wǎnshang shuìbuhǎo — Doctor, I haven't been sleeping well at night lately."
    ],
    [
     "B",
     "你每天睡几个小时？",
     "nǐ měi tiān shuì jǐ gè xiǎoshí? — How many hours do you sleep a day?"
    ],
    [
     "A",
     "四个小时左右。",
     "sì gè xiǎoshí zuǒyòu — About four hours."
    ],
    [
     "B",
     "太少了，你应该至少睡七个小时。",
     "tài shǎo le, nǐ yīnggāi zhìshǎo shuì qī gè xiǎoshí — That's too little. You should sleep at least seven hours."
    ],
    [
     "A",
     "我必须吃药吗？",
     "wǒ bìxū chī yào ma? — Do I have to take medicine?"
    ],
    [
     "B",
     "现在不必吃药，可是你晚上最好不要喝咖啡。",
     "xiànzài búbì chī yào, kěshì nǐ wǎnshang zuìhǎo bú yào hē kāfēi — You don't need medicine right now, but you'd better not drink coffee in the evening."
    ],
    [
     "A",
     "我知道了。谢谢您，医生。",
     "wǒ zhīdào le. xièxie nín, yīshēng — I see. Thank you, doctor."
    ]
   ],
   "qs": [
    {
     "q": "Does A have to take medicine?",
     "a": [
      "no",
      "no, not now",
      "not right now"
     ]
    },
    {
     "q": "What should A avoid in the evening?",
     "a": [
      "coffee",
      "drinking coffee"
     ]
    }
   ]
  },
  "text": {
   "title": "租房子的建议",
   "kind": "Article",
   "paras": [
    [
     "在大城市租房子以前，你应该先去看看房子。你最好白天去，最好跟一个朋友一起去，因为两个人比一个人看得清楚。",
     "zài dà chéngshì zū fángzi yǐqián, nǐ yīnggāi xiān qù kànkan fángzi. nǐ zuìhǎo báitiān qù, zuìhǎo gēn yí gè péngyou yìqǐ qù, yīnwèi liǎng gè rén bǐ yí gè rén kàn de qīngchu — Before you rent a flat in a big city, you should go and look at it first. You'd better go in the daytime, and best of all with a friend, because two people see more clearly than one."
    ],
    [
     "然后你应该问清楚押金是多少。有的人会说：“你必须付三个月的房租作为押金。”如果你觉得太贵，就不必马上决定。",
     "ránhòu nǐ yīnggāi wèn qīngchu yājīn shì duōshao. yǒu de rén huì shuō: “nǐ bìxū fù sān gè yuè de fángzū zuòwéi yājīn.” rúguǒ nǐ juéde tài guì, jiù búbì mǎshàng juédìng — Then you should find out exactly how much the deposit is. Some people will say, “You have to pay three months' rent as a deposit.” If you think that's too expensive, you needn't decide right away."
    ],
    [
     "有的房东喜欢问很多问题。如果你不愿意的话，就不必回答。可是如果房子里有任何问题，你最好尽快告诉房东。",
     "yǒu de fángdōng xǐhuan wèn hěn duō wèntí. rúguǒ nǐ bú yuànyì dehuà, jiù búbì huídá. kěshì rúguǒ fángzi lǐ yǒu rènhé wèntí, nǐ zuìhǎo jǐnkuài gàosu fángdōng — Some landlords like to ask a lot of questions. If you don't want to, you needn't answer. But if there is any problem in the flat, you'd better tell the landlord as soon as possible."
    ]
   ],
   "qs": [
    {
     "q": "Why is it best to take a friend?",
     "a": [
      "two people see more clearly than one",
      "two people see better",
      "two see more clearly"
     ]
    },
    {
     "q": "What should you do if something is wrong with the flat?",
     "a": [
      "tell the landlord as soon as possible",
      "tell the landlord",
      "tell the landlord quickly"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "什么都, 谁都, 哪儿都: everything, nobody, anywhere",
  "goal": "Turn question words into “everything”, “nobody” and “anywhere” with 都 and 也.",
  "can": [
   "Say “everything” with 什么都 + verb",
   "Say “nothing” with 什么都不, 什么都没 or 什么也没",
   "Say “nobody” and “nowhere” with 谁都 and 哪儿都"
  ],
  "words": [
   [
    "什么都",
    "everything; (with a negative) nothing",
    "phrase",
    "shénme dōu"
   ],
   [
    "谁都",
    "everyone, anyone; (with a negative) no one",
    "phrase",
    "shéi dōu"
   ],
   [
    "哪儿",
    "where; anywhere",
    "pronoun",
    "nǎr"
   ],
   [
    "其实",
    "actually, in fact",
    "adv",
    "qíshí"
   ],
   [
    "发誓",
    "to swear, to vow",
    "v",
    "fāshì"
   ],
   [
    "承诺",
    "to promise",
    "v",
    "chéngnuò"
   ],
   [
    "了解",
    "to know well, to understand",
    "v",
    "liǎojiě"
   ],
   [
    "找不到",
    "cannot find",
    "v",
    "zhǎobudào"
   ],
   [
    "看不到",
    "cannot see",
    "v",
    "kànbudào"
   ],
   [
    "眼镜",
    "glasses",
    "n",
    "yǎnjìng"
   ],
   [
    "秘密",
    "secret",
    "n",
    "mìmì"
   ],
   [
    "告诉",
    "to tell",
    "v",
    "gàosu"
   ],
   [
    "相信",
    "to believe",
    "v",
    "xiāngxìn"
   ],
   [
    "有可能",
    "to be possible",
    "phrase",
    "yǒu kěnéng"
   ]
  ],
  "grammar": {
   "title": "Question words with 都 and 也",
   "summary": "A question word before 都 stops asking and means “every” or “any”: 她什么都不知道。 She knows nothing.",
   "body": [
    "In a question 什么 stays after the verb. Move it in front of the verb and add **都**, and it means “everything”: 其实我**什么都**知道。",
    "With **不** or **没** the same pattern means “nothing”: 她**什么都不**知道。 In negative sentences **也** can replace 都: 我发誓我**什么也没**做。",
    "Other question words do the same. **哪儿都** is “anywhere”: 我在**哪儿都**找不到她。",
    "**谁都** is “anyone”. In a warning, 别 follows 都: 对**谁都**别说哟。",
    "One sentence can turn on the difference: 他以为我**什么都不**知道，其实我**什么都**知道。"
   ],
   "ex": [
    [
     "她什么都不知道。",
     "tā shénme dōu bù zhīdào — She knows nothing."
    ],
    [
     "我发誓我什么也没做。",
     "wǒ fāshì wǒ shénme yě méi zuò — I swear I didn't do anything."
    ],
    [
     "我在哪儿都找不到她。",
     "wǒ zài nǎr dōu zhǎobudào tā — I couldn't find her anywhere."
    ],
    [
     "对谁都别说哟。",
     "duì shéi dōu bié shuō yo — Don't tell anyone."
    ],
    [
     "他以为我什么都不知道，其实我什么都知道。",
     "tā yǐwéi wǒ shénme dōu bù zhīdào, qíshí wǒ shénme dōu zhīdào — He thinks I know nothing, but actually I know everything."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: I couldn't find her anywhere.",
     [
      "我在哪儿都找不到她。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I swear I didn't do anything. (use 也)",
     [
      "我发誓我什么也没做。"
     ]
    ],
    [
     "Say in Mandarin Chinese: We can't promise anything. (use 能)",
     [
      "我们什么都不能承诺。"
     ]
    ],
    [
     "Say in Mandarin Chinese: She doesn't know anything about me. (她对我 … 了解)",
     [
      "她对我什么都不了解。"
     ]
    ],
    [
     "Say in Mandarin Chinese: He thinks I know nothing, but actually I know everything.",
     [
      "他以为我什么都不知道，其实我什么都知道。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Apparently, anything could happen today. (显然，今天什么事 … 有可能发生)",
     [
      "显然，今天什么事都有可能发生。"
     ]
    ]
   ],
   "mistake": [
    "她都不知道什么。",
    "她什么都不知道。",
    "什么 goes before 都, and both go before the verb."
   ]
  },
  "dialogue": {
   "title": "一个秘密",
   "lines": [
    [
     "A",
     "小丽知道明天是她的生日聚会吗？",
     "Xiǎolì zhīdào míngtiān shì tā de shēngrì jùhuì ma? — Does Xiaoli know that her birthday party is tomorrow?"
    ],
    [
     "B",
     "她什么都不知道。",
     "tā shénme dōu bù zhīdào — She knows nothing."
    ],
    [
     "A",
     "太好了。这是一个秘密，对谁都别说哟。",
     "tài hǎo le. zhè shì yí gè mìmì, duì shéi dōu bié shuō yo — Great. It's a secret; don't tell anyone."
    ],
    [
     "B",
     "你放心，我谁都没告诉。",
     "nǐ fàngxīn, wǒ shéi dōu méi gàosu — Don't worry, I haven't told anyone."
    ],
    [
     "A",
     "她昨天问你什么了？",
     "tā zuótiān wèn nǐ shénme le? — What did she ask you yesterday?"
    ],
    [
     "B",
     "她问我们有什么计划。我说我什么也不知道。",
     "tā wèn wǒmen yǒu shénme jìhuà. wǒ shuō wǒ shénme yě bù zhīdào — She asked what plans we had. I said I knew nothing."
    ],
    [
     "A",
     "她相信你吗？",
     "tā xiāngxìn nǐ ma? — Does she believe you?"
    ],
    [
     "B",
     "我觉得她不相信。其实她什么都知道！",
     "wǒ juéde tā bù xiāngxìn. qíshí tā shénme dōu zhīdào! — I don't think so. Actually, she knows everything!"
    ]
   ],
   "qs": [
    {
     "q": "What is the secret?",
     "a": [
      "Xiaoli's birthday party",
      "a birthday party",
      "the party",
      "her birthday party"
     ]
    },
    {
     "q": "What does B say at the end about Xiaoli?",
     "a": [
      "she knows everything",
      "she actually knows everything"
     ]
    }
   ]
  },
  "text": {
   "title": "我的眼镜",
   "kind": "Story",
   "paras": [
    [
     "今天早上，我找不到我的眼镜了。我没带眼镜就什么都看不到，所以我在哪儿都找不到它。",
     "jīntiān zǎoshang, wǒ zhǎobudào wǒ de yǎnjìng le. wǒ méi dài yǎnjìng jiù shénme dōu kànbudào, suǒyǐ wǒ zài nǎr dōu zhǎobudào tā — This morning I couldn't find my glasses. Without my glasses I can't see anything, so I couldn't find them anywhere."
    ],
    [
     "我问妈妈，她说她什么都不知道。我问弟弟，他说：“我发誓我什么也没做！”可是我不相信他，因为他看到什么就玩什么。",
     "wǒ wèn māma, tā shuō tā shénme dōu bù zhīdào. wǒ wèn dìdi, tā shuō: “wǒ fāshì wǒ shénme yě méi zuò!” kěshì wǒ bù xiāngxìn tā, yīnwèi tā kàndào shénme jiù wán shénme — I asked my mum, and she said she knew nothing. I asked my little brother, and he said, “I swear I didn't do anything!” But I didn't believe him, because he plays with whatever he sees."
    ],
    [
     "最后，奶奶看着我笑了。她说：“眼镜在你的头上！”我对奶奶说：“这是我们的秘密，对谁都别说。”可是到了晚上，家里谁都知道了。",
     "zuìhòu, nǎinai kàn zhe wǒ xiào le. tā shuō: “yǎnjìng zài nǐ de tóu shàng!” wǒ duì nǎinai shuō: “zhè shì wǒmen de mìmì, duì shéi dōu bié shuō.” kěshì dào le wǎnshang, jiā lǐ shéi dōu zhīdào le — In the end Grandma looked at me and laughed. She said, “Your glasses are on your head!” I said to Grandma, “This is our secret, don't tell anyone.” But by the evening everyone at home knew."
    ]
   ],
   "qs": [
    {
     "q": "Where were the glasses?",
     "a": [
      "on the writer's head",
      "on his head",
      "on her head",
      "on the head"
     ]
    },
    {
     "q": "Who knew the secret by the evening?",
     "a": [
      "everyone at home",
      "everybody",
      "the whole family",
      "everyone"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "无论, 不管, 不论: no matter what",
  "goal": "Say that a result stays the same whatever the circumstances, with 无论, 不管 or 不论 and 都.",
  "can": [
   "Build “no matter what / how / who” with 无论 + question word + 都",
   "Build “whether or not” with 无论…是否…",
   "Choose 不管 in speech and 无论 in writing"
  ],
  "words": [
   [
    "无论",
    "no matter; regardless of",
    "conj",
    "wúlùn"
   ],
   [
    "不管",
    "no matter (spoken)",
    "conj",
    "bùguǎn"
   ],
   [
    "不论",
    "no matter",
    "conj",
    "bùlùn"
   ],
   [
    "是否",
    "whether or not",
    "adv",
    "shìfǒu"
   ],
   [
    "发生",
    "to happen",
    "v",
    "fāshēng"
   ],
   [
    "改主意",
    "to change one's mind",
    "v",
    "gǎi zhǔyi"
   ],
   [
    "始终",
    "from beginning to end, always",
    "adv",
    "shǐzhōng"
   ],
   [
    "重要的作用",
    "an important role",
    "phrase",
    "zhòngyào de zuòyòng"
   ],
   [
    "棘手",
    "thorny, tricky",
    "adj",
    "jíshǒu"
   ],
   [
    "尝试",
    "to try, to attempt",
    "v",
    "chángshì"
   ],
   [
    "失败",
    "to fail; failure",
    "n",
    "shībài"
   ],
   [
    "告终",
    "to end up (in), to come to an end",
    "v",
    "gàozhōng"
   ],
   [
    "结果",
    "result",
    "n",
    "jiéguǒ"
   ],
   [
    "支持",
    "to support",
    "v",
    "zhīchí"
   ]
  ],
  "grammar": {
   "title": "无论…都: no matter what",
   "summary": "无论 + a question form, then 都 + the constant result: 无论发生什么我都不会改主意的。 No matter what happens, I won't change my mind.",
   "body": [
    "After **无论** comes an open question, not a statement. The question word stays in its normal place: **无论**发生**什么**我**都**不会改主意的。 **都** then marks the result that never changes.",
    "The open part can also be a choice. **是否** gives “whether or not”: **无论**我们**是否**喜欢电脑，它在我们的生活中始终起着重要的作用。 In this formal sentence 始终 (“always”) does the work of 都.",
    "**多少次** gives the number of times: **无论**我尝试**多少次**，结果**都**会以失败告终。",
    "**不论** works like 无论: **不论**我做什么，她**都**说我能做得更好。 **不管** is the everyday spoken choice: **不管**你说什么他**都**会被无罪释放。"
   ],
   "ex": [
    [
     "无论发生什么我都不会改主意的。",
     "wúlùn fāshēng shénme wǒ dōu bú huì gǎi zhǔyi de — No matter what happens, I won't change my mind."
    ],
    [
     "不论我做什么，她都说我能做得更好。",
     "búlùn wǒ zuò shénme, tā dōu shuō wǒ néng zuò de gèng hǎo — No matter what I do, she says I can do better."
    ],
    [
     "无论我们是否喜欢电脑，它在我们的生活中始终起着重要的作用。",
     "wúlùn wǒmen shìfǒu xǐhuan diànnǎo, tā zài wǒmen de shēnghuó zhōng shǐzhōng qǐ zhe zhòngyào de zuòyòng — Whether we like computers or not, they always play an important role in our lives."
    ],
    [
     "对于这个棘手的问题，无论我尝试多少次，结果都会以失败告终。",
     "duìyú zhège jíshǒu de wèntí, wúlùn wǒ chángshì duōshao cì, jiéguǒ dōu huì yǐ shībài gàozhōng — However many times I try to solve this thorny problem, it always ends in failure."
    ],
    [
     "因为他有忧郁症，所以不管你说什么他都会被无罪释放。",
     "yīnwèi tā yǒu yōuyùzhèng, suǒyǐ bùguǎn nǐ shuō shénme tā dōu huì bèi wúzuì shìfàng — Because he suffers from depression, he'll be acquitted no matter what you say."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: No matter what happens, I won't change my mind. (use 无论; end with 的)",
     [
      "无论发生什么我都不会改主意的。"
     ]
    ],
    [
     "Say in Mandarin Chinese: No matter what I do, she says I can do better. (use 不论)",
     [
      "不论我做什么，她都说我能做得更好。"
     ]
    ],
    [
     "Join with 无论 and 是否: Do we like computers? Either way, they always play an important role in our lives. (它 … 始终起着 …)",
     [
      "无论我们是否喜欢电脑，它在我们的生活中始终起着重要的作用。"
     ]
    ],
    [
     "Fill the gaps with 无论 and 都 and write the whole sentence: 对于这个棘手的问题，___我尝试多少次，结果___会以失败告终。",
     [
      "对于这个棘手的问题，无论我尝试多少次，结果都会以失败告终。"
     ]
    ],
    [
     "To a friend: Whatever you decide, I'll support you. (use 无论你做什么决定)",
     [
      "无论你做什么决定，我都支持你。"
     ]
    ]
   ],
   "mistake": [
    "无论天气很冷，我都去跑步。",
    "无论天气多冷，我都去跑步。",
    "无论 needs an open form such as 多冷, 是否 or a question word, never a plain statement."
   ]
  },
  "dialogue": {
   "title": "我不会改主意的",
   "lines": [
    [
     "A",
     "听说你要离开公司？",
     "tīngshuō nǐ yào líkāi gōngsī? — I hear you're leaving the company?"
    ],
    [
     "B",
     "对，无论发生什么我都不会改主意的。",
     "duì, wúlùn fāshēng shénme wǒ dōu bú huì gǎi zhǔyi de — Yes. No matter what happens, I won't change my mind."
    ],
    [
     "A",
     "为什么？你不喜欢这个工作吗？",
     "wèi shénme? nǐ bù xǐhuan zhège gōngzuò ma? — Why? Don't you like the job?"
    ],
    [
     "B",
     "不论我做什么，经理都说我能做得更好。",
     "búlùn wǒ zuò shénme, jīnglǐ dōu shuō wǒ néng zuò de gèng hǎo — No matter what I do, the manager says I can do better."
    ],
    [
     "A",
     "可是现在找工作是个棘手的问题。",
     "kěshì xiànzài zhǎo gōngzuò shì gè jíshǒu de wèntí — But finding a job is a tricky problem at the moment."
    ],
    [
     "B",
     "不管多难，我都想尝试一下。",
     "bùguǎn duō nán, wǒ dōu xiǎng chángshì yíxià — However hard it is, I want to give it a try."
    ],
    [
     "A",
     "好，无论你做什么决定，我都支持你。",
     "hǎo, wúlùn nǐ zuò shénme juédìng, wǒ dōu zhīchí nǐ — OK. Whatever you decide, I'll support you."
    ]
   ],
   "qs": [
    {
     "q": "What does the manager always tell B?",
     "a": [
      "that B can do better",
      "you can do better",
      "B can do better"
     ]
    },
    {
     "q": "What worries A about B's plan?",
     "a": [
      "finding a job is hard",
      "it's difficult to find a job",
      "finding a new job is tricky"
     ]
    }
   ]
  },
  "text": {
   "title": "爷爷的电脑",
   "kind": "Opinion",
   "paras": [
    [
     "无论我们是否喜欢电脑，它在我们的生活中始终起着重要的作用。不管是买票、看书还是跟朋友联系，我们都离不开它。",
     "wúlùn wǒmen shìfǒu xǐhuan diànnǎo, tā zài wǒmen de shēnghuó zhōng shǐzhōng qǐ zhe zhòngyào de zuòyòng. bùguǎn shì mǎi piào, kàn shū háishi gēn péngyou liánxì, wǒmen dōu líbukāi tā — Whether we like computers or not, they always play an important role in our lives. Whether we are buying tickets, reading or keeping in touch with friends, we can't do without them."
    ],
    [
     "我爷爷却不这么认为。他说，不论电脑多么聪明，它都不会关心人。我教过他怎么上网，可是无论我尝试多少次，结果都以失败告终。",
     "wǒ yéye què bú zhème rènwéi. tā shuō, búlùn diànnǎo duōme cōngming, tā dōu bú huì guānxīn rén. wǒ jiāo guo tā zěnme shàngwǎng, kěshì wúlùn wǒ chángshì duōshao cì, jiéguǒ dōu yǐ shībài gàozhōng — My grandfather doesn't see it that way. He says that however clever a computer is, it won't care about people. I tried to teach him how to go online, but however many times I tried, it ended in failure."
    ],
    [
     "后来我去国外工作了。现在每个星期天，爷爷都坐在电脑前等我，无论多晚都不睡觉。我终于明白了：重要的不是电脑，而是电脑那边的人。",
     "hòulái wǒ qù guówài gōngzuò le. xiànzài měi gè xīngqītiān, yéye dōu zuò zài diànnǎo qián děng wǒ, wúlùn duō wǎn dōu bú shuìjiào. wǒ zhōngyú míngbai le: zhòngyào de bú shì diànnǎo, ér shì diànnǎo nàbian de rén — Later I went abroad to work. Now every Sunday my grandfather sits in front of the computer waiting for me, and however late it is, he doesn't go to bed. I finally understand: what matters is not the computer but the person on the other side of it."
    ]
   ],
   "qs": [
    {
     "q": "What is the grandfather's objection to computers?",
     "a": [
      "they don't care about people",
      "a computer won't care about people",
      "they cannot care about people"
     ]
    },
    {
     "q": "What changed his behaviour?",
     "a": [
      "the writer went abroad",
      "his grandchild moved abroad",
      "the writer went to work abroad"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "既然, 否则, 除非: what follows, and what happens if not",
  "goal": "Draw a conclusion from a known fact and warn of the consequence if something isn't done.",
  "can": [
   "Argue from an accepted fact with 既然…就…",
   "Warn with 不然, 要不然 or 否则",
   "Set the only exception with 除非…不然…"
  ],
  "words": [
   [
    "既然",
    "since, now that",
    "conj",
    "jìrán"
   ],
   [
    "不然",
    "otherwise, or else",
    "conj",
    "bùrán"
   ],
   [
    "要不然",
    "otherwise, or else (spoken)",
    "conj",
    "yàobùrán"
   ],
   [
    "否则",
    "otherwise (formal)",
    "conj",
    "fǒuzé"
   ],
   [
    "除非",
    "unless",
    "conj",
    "chúfēi"
   ],
   [
    "任务",
    "task",
    "n",
    "rènwu"
   ],
   [
    "按时",
    "on time",
    "adv",
    "ànshí"
   ],
   [
    "阶段",
    "stage, phase",
    "n",
    "jiēduàn"
   ],
   [
    "家具",
    "furniture",
    "n",
    "jiājù"
   ],
   [
    "丢掉",
    "to throw away",
    "v",
    "diūdiào"
   ],
   [
    "过度",
    "excessive, excessively",
    "adv",
    "guòdù"
   ],
   [
    "量力而行",
    "to act within one's limits",
    "phrase",
    "liànglì'érxíng"
   ],
   [
    "负面影响",
    "negative effect",
    "n",
    "fùmiàn yǐngxiǎng"
   ],
   [
    "可靠",
    "reliable",
    "adj",
    "kěkào"
   ],
   [
    "证据",
    "evidence",
    "n",
    "zhèngjù"
   ]
  ],
  "grammar": {
   "title": "既然, 否则 and 除非",
   "summary": "不然 names the consequence of not listening: 小心点驾驶，不然你就麻烦了。 Drive carefully, or you'll run into trouble.",
   "body": [
    "**既然** introduces a fact that both speakers accept and then draws a conclusion from it: **既然**所有的任务都按时完成了，我们已经准备好开始下一阶段的开发了。 因为 would explain a cause; 既然 says “given that, let's go on”.",
    "**不然** gives the consequence of not doing what was just said: 小心点驾驶，**不然**你就麻烦了。 **要不然** is the same and sounds conversational: 您多穿衣服吧，**要不然**会感冒的。",
    "**否则** is the more formal equivalent: 不能过度运动，要量力而行，**否则**反而对身体造成负面影响。",
    "**除非** allows one exception. The general rule follows after 不然: **除非**有可靠的证据，**不然**我们不应该相信任何事。"
   ],
   "ex": [
    [
     "既然所有的任务都按时完成了，我们已经准备好开始下一阶段的开发了。",
     "jìrán suǒyǒu de rènwu dōu ànshí wánchéng le, wǒmen yǐjīng zhǔnbèi hǎo kāishǐ xià yì jiēduàn de kāifā le — Since all the tasks have been completed on time, we are ready to start the next phase of development."
    ],
    [
     "小心点驾驶，不然你就麻烦了。",
     "xiǎoxīn diǎn jiàshǐ, bùrán nǐ jiù máfan le — Drive carefully, or you'll run into trouble."
    ],
    [
     "今天天气很冷，您多穿衣服吧，要不然会感冒的。",
     "jīntiān tiānqì hěn lěng, nín duō chuān yīfu ba, yàobùrán huì gǎnmào de — It's really cold today. You should put on more clothes, or you'll catch a cold."
    ],
    [
     "不能过度运动，要量力而行，否则反而对身体造成负面影响。",
     "bù néng guòdù yùndòng, yào liànglì'érxíng, fǒuzé fǎn'ér duì shēntǐ zàochéng fùmiàn yǐngxiǎng — Don't exercise excessively; stay within your limits, otherwise it will have a negative effect on your body instead."
    ],
    [
     "除非有可靠的证据，不然我们不应该相信任何事。",
     "chúfēi yǒu kěkào de zhèngjù, bùrán wǒmen bù yīnggāi xiāngxìn rènhé shì — Unless there is reliable evidence, we should not believe anything."
    ]
   ],
   "drills": [
    [
     "To a friend: Drive carefully, or you'll run into trouble. (use 小心点 and 不然)",
     [
      "小心点驾驶，不然你就麻烦了。"
     ]
    ],
    [
     "To an older person: It's really cold today. Put on more clothes, or you'll catch a cold. (use 吧 and 要不然)",
     [
      "今天天气很冷，您多穿衣服吧，要不然会感冒的。"
     ]
    ],
    [
     "Fill the gaps with 除非 and 不然 and write the whole sentence: ___有可靠的证据，___我们不应该相信任何事。",
     [
      "除非有可靠的证据，不然我们不应该相信任何事。"
     ]
    ],
    [
     "Join with the formal “otherwise”: 不能过度运动，要量力而行 + 反而对身体造成负面影响",
     [
      "不能过度运动，要量力而行，否则反而对身体造成负面影响。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Since all the tasks have been completed on time, we are ready to start the next phase of development. (我们已经准备好 … 开发了)",
     [
      "既然所有的任务都按时完成了，我们已经准备好开始下一阶段的开发了。"
     ]
    ]
   ],
   "mistake": [
    "除非有可靠的证据，我们应该相信任何事。",
    "除非有可靠的证据，不然我们不应该相信任何事。",
    "除非 names the one exception; after 不然 comes what holds in every other case, here a negative."
   ]
  },
  "dialogue": {
   "title": "新家具",
   "lines": [
    [
     "A",
     "新家具终于来了！",
     "xīn jiājù zhōngyú lái le! — The new furniture is finally here!"
    ],
    [
     "B",
     "既然房间里新家具都买好了，这点破家具都可以丢掉了！",
     "jìrán fángjiān lǐ xīn jiājù dōu mǎi hǎo le, zhè diǎn pò jiājù dōu kěyǐ diūdiào le! — Now that we've bought all the new furniture for the room, we can throw away this worn-out stuff!"
    ],
    [
     "A",
     "别丢掉这把椅子，这是奶奶给我的。",
     "bié diūdiào zhè bǎ yǐzi, zhè shì nǎinai gěi wǒ de — Don't throw away this chair; Grandma gave it to me."
    ],
    [
     "B",
     "既然是奶奶给你的，那就留下吧。桌子呢？",
     "jìrán shì nǎinai gěi nǐ de, nà jiù liú xià ba. zhuōzi ne? — Since Grandma gave it to you, let's keep it then. And the table?"
    ],
    [
     "A",
     "桌子坏了。除非你能修好它，不然只能丢掉。",
     "zhuōzi huài le. chúfēi nǐ néng xiūhǎo tā, bùrán zhǐ néng diūdiào — The table is broken. Unless you can repair it, we can only throw it away."
    ],
    [
     "B",
     "我可以试试。你帮我搬一下吧。",
     "wǒ kěyǐ shìshi. nǐ bāng wǒ bān yíxià ba — I can try. Help me move it."
    ],
    [
     "A",
     "小心点，不然会受伤的。",
     "xiǎoxīn diǎn, bùrán huì shòushāng de — Careful, or you'll get hurt."
    ]
   ],
   "qs": [
    {
     "q": "Why do they keep the chair?",
     "a": [
      "Grandma gave it to A",
      "it was a gift from Grandma",
      "it's from Grandma"
     ]
    },
    {
     "q": "On what condition will the table be saved?",
     "a": [
      "if B can repair it",
      "B repairs it",
      "if it can be repaired"
     ]
    }
   ]
  },
  "text": {
   "title": "开始跑步以前",
   "kind": "Article",
   "paras": [
    [
     "既然你决定开始跑步，就应该先了解自己的身体。不能过度运动，要量力而行，否则反而对身体造成负面影响。",
     "jìrán nǐ juédìng kāishǐ pǎobù, jiù yīnggāi xiān liǎojiě zìjǐ de shēntǐ. bù néng guòdù yùndòng, yào liànglì'érxíng, fǒuzé fǎn'ér duì shēntǐ zàochéng fùmiàn yǐngxiǎng — Since you've decided to start running, you should get to know your own body first. Don't exercise excessively; stay within your limits, otherwise it will have a negative effect on your body instead."
    ],
    [
     "在第一个阶段，慢慢跑就可以了，不必跟别人比。天气冷的时候要多穿衣服，要不然会感冒的。有的人说，不吃早餐跑得更快。除非有可靠的证据，不然不应该相信这样的话。",
     "zài dì-yī gè jiēduàn, mànmàn pǎo jiù kěyǐ le, búbì gēn biérén bǐ. tiānqì lěng de shíhou yào duō chuān yīfu, yàobùrán huì gǎnmào de. yǒu de rén shuō, bù chī zǎocān pǎo de gèng kuài. chúfēi yǒu kěkào de zhèngjù, bùrán bù yīnggāi xiāngxìn zhèyàng de huà — In the first stage, running slowly is enough; there is no need to compare yourself with others. When the weather is cold, put on more clothes, or you'll catch a cold. Some people say that you run faster without breakfast. Unless there is reliable evidence, you shouldn't believe claims like that."
    ],
    [
     "如果你跑步的时候觉得不舒服，就应该马上停下来，不然可能会受伤。休息几天没关系。既然已经开始了，就给自己一点儿时间。",
     "rúguǒ nǐ pǎobù de shíhou juéde bù shūfu, jiù yīnggāi mǎshàng tíng xiàlái, bùrán kěnéng huì shòushāng. xiūxi jǐ tiān méi guānxi. jìrán yǐjīng kāishǐ le, jiù gěi zìjǐ yìdiǎnr shíjiān — If you feel unwell while running, you should stop at once, or you might get hurt. Resting for a few days is fine. Now that you've started, give yourself a little time."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer want before believing the claim about breakfast?",
     "a": [
      "reliable evidence",
      "evidence"
     ]
    },
    {
     "q": "What should you do if you feel unwell while running?",
     "a": [
      "stop at once",
      "stop",
      "stop immediately"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "肯定, 大概, 说不定, 恐怕: how sure are you?",
  "goal": "Draw conclusions from evidence and grade how sure you are.",
  "can": [
   "Conclude firmly with 肯定是 and 一定是",
   "Guess with 大概 and 说不定",
   "Give unwelcome news gently with 恐怕"
  ],
  "words": [
   [
    "肯定",
    "definitely; must be",
    "adv",
    "kěndìng"
   ],
   [
    "一定",
    "surely; must be",
    "adv",
    "yīdìng"
   ],
   [
    "大概",
    "probably; roughly",
    "adv",
    "dàgài"
   ],
   [
    "说不定",
    "perhaps, for all we know",
    "adv",
    "shuōbudìng"
   ],
   [
    "恐怕",
    "I'm afraid (that)",
    "adv",
    "kǒngpà"
   ],
   [
    "不一定",
    "not necessarily",
    "adv",
    "bùyīdìng"
   ],
   [
    "回国",
    "to return to one's country",
    "v",
    "huíguó"
   ],
   [
    "过头",
    "to overdo it, too much",
    "adj",
    "guòtóu"
   ],
   [
    "突然",
    "suddenly",
    "adv",
    "tūrán"
   ],
   [
    "老年人",
    "elderly person",
    "n",
    "lǎoniánrén"
   ],
   [
    "中风",
    "to have a stroke",
    "v",
    "zhòngfēng"
   ],
   [
    "厌倦",
    "to be tired of",
    "v",
    "yànjuàn"
   ],
   [
    "纠正",
    "to correct",
    "v",
    "jiūzhèng"
   ],
   [
    "错误",
    "mistake",
    "n",
    "cuòwù"
   ],
   [
    "试卷",
    "exam paper",
    "n",
    "shìjuàn"
   ]
  ],
  "grammar": {
   "title": "Deduction: 肯定, 一定, 大概, 说不定, 恐怕",
   "summary": "一定是 draws a firm conclusion from what you see: 你看起来很累。你一定是工作过头了。 You look tired. You must have been working too hard.",
   "body": [
    "**一定是** and **肯定是** state a conclusion the speaker is sure of. The evidence often comes first: 你看起来很累。你**一定是**工作过头了。 这**肯定是**我的书。",
    "**大概** is a reasonable guess, “probably”: 我家里有个老年人突然倒在地上，**大概**是中风了。",
    "**说不定** is weaker, “for all we know”. It offers one possible explanation: 我一个月没见到小王了，他**说不定**已经回国了。",
    "**恐怕** gives a guess or an answer that is not welcome: **恐怕**不行。 It is a polite way to disappoint someone: 我**恐怕**您必须亲自去。",
    "Place 不 with care. **不一定** means “not necessarily”: 被爱**不一定**是幸福，去爱才真的幸福。"
   ],
   "ex": [
    [
     "你看起来很累。你一定是工作过头了。",
     "nǐ kàn qǐlái hěn lèi. nǐ yídìng shì gōngzuò guòtóu le — You look tired. You must have been working too hard."
    ],
    [
     "我一个月没见到小王了，他说不定已经回国了。",
     "wǒ yí gè yuè méi jiàndào Xiǎo Wáng le, tā shuōbudìng yǐjīng huíguó le — I haven't seen Xiao Wang for a month; perhaps he's already gone back to his own country."
    ],
    [
     "我家里有个老年人突然倒在地上，大概是中风了。",
     "wǒ jiā lǐ yǒu gè lǎoniánrén tūrán dǎo zài dì shàng, dàgài shì zhòngfēng le — An elderly person in my family suddenly fell to the ground; it was probably a stroke."
    ],
    [
     "恐怕不行。",
     "kǒngpà bù xíng — I'm afraid not."
    ],
    [
     "被爱不一定是幸福，去爱才真的幸福。",
     "bèi ài bù yídìng shì xìngfú, qù ài cái zhēn de xìngfú — Being loved is not necessarily happiness; to love is true happiness."
    ],
    [
     "老师肯定厌倦了一遍又一遍地纠正学生试卷中同样的错误。",
     "lǎoshī kěndìng yànjuàn le yí biàn yòu yí biàn de jiūzhèng xuésheng shìjuàn zhōng tóngyàng de cuòwù — Teachers must be tired of correcting the same mistakes in their students' papers over and over again."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: This must be my book. (use 肯定)",
     [
      "这肯定是我的书。"
     ]
    ],
    [
     "Refuse gently in four characters: I'm afraid not. (use 行)",
     [
      "恐怕不行。"
     ]
    ],
    [
     "To a friend: You look tired. You must have been working too hard. (use 一定 and 过头)",
     [
      "你看起来很累。你一定是工作过头了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I haven't seen Xiao Wang for a month; perhaps he's already gone back to his own country. (use 见到 and 说不定)",
     [
      "我一个月没见到小王了，他说不定已经回国了。"
     ]
    ],
    [
     "To a customer: I'm afraid you must go in person. (我恐怕 … 亲自去)",
     [
      "我恐怕您必须亲自去。"
     ]
    ],
    [
     "Say in Mandarin Chinese: She may be a nurse. I'm not too sure. (use 可能 and 肯定)",
     [
      "她可能是护士。我不太肯定。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "小王在哪儿？",
   "lines": [
    [
     "A",
     "小王今天怎么没来？",
     "Xiǎo Wáng jīntiān zěnme méi lái? — Why hasn't Xiao Wang come today?"
    ],
    [
     "B",
     "我一个月没见到小王了，他说不定已经回国了。",
     "wǒ yí gè yuè méi jiàndào Xiǎo Wáng le, tā shuōbudìng yǐjīng huíguó le — I haven't seen Xiao Wang for a month; perhaps he's already gone back to his own country."
    ],
    [
     "A",
     "不一定。你看，他的书还在桌子上。",
     "bù yídìng. nǐ kàn, tā de shū hái zài zhuōzi shàng — Not necessarily. Look, his book is still on the desk."
    ],
    [
     "B",
     "这肯定是他的书吗？",
     "zhè kěndìng shì tā de shū ma? — Is this definitely his book?"
    ],
    [
     "A",
     "肯定是，上面有他的名字。",
     "kěndìng shì, shàngmiàn yǒu tā de míngzi — Definitely, it has his name on it."
    ],
    [
     "B",
     "那他大概是生病了。",
     "nà tā dàgài shì shēngbìng le — Then he's probably ill."
    ],
    [
     "A",
     "恐怕是。他上个月看起来很累。",
     "kǒngpà shì. tā shàng gè yuè kàn qǐlái hěn lèi — I'm afraid so. He looked tired last month."
    ],
    [
     "B",
     "他一定是工作过头了。我们给他打电话吧。",
     "tā yídìng shì gōngzuò guòtóu le. wǒmen gěi tā dǎ diànhuà ba — He must have been working too hard. Let's phone him."
    ]
   ],
   "qs": [
    {
     "q": "What shows that Xiao Wang may not have left the country?",
     "a": [
      "his book is still on the desk",
      "his book",
      "the book on the desk"
     ]
    },
    {
     "q": "Which explanation do they settle on?",
     "a": [
      "he is ill from overwork",
      "he's ill",
      "he is probably ill",
      "he worked too hard and is ill"
     ]
    }
   ]
  },
  "text": {
   "title": "楼上的灯",
   "kind": "Story",
   "paras": [
    [
     "我一个星期没见到楼上的王老师了。每天晚上，他房间的灯都开着，可是我们去找他的时候，没有人开门。",
     "wǒ yí gè xīngqī méi jiàndào lóushàng de Wáng lǎoshī le. měi tiān wǎnshang, tā fángjiān de dēng dōu kāi zhe, kěshì wǒmen qù zhǎo tā de shíhou, méiyǒu rén kāi mén — I hadn't seen Mr Wang, the teacher upstairs, for a week. Every night the light in his room was on, but when we went to find him, nobody opened the door."
    ],
    [
     "爸爸说：“他大概去旅行了，忘了关灯。”妈妈说：“不一定。他说不定生病了。”我有点儿害怕，因为老年人一个人住，恐怕不太安全。",
     "bàba shuō: “tā dàgài qù lǚxíng le, wàng le guān dēng.” māma shuō: “bù yídìng. tā shuōbudìng shēngbìng le.” wǒ yǒudiǎnr hàipà, yīnwèi lǎoniánrén yí gè rén zhù, kǒngpà bú tài ānquán — Dad said, “He's probably gone travelling and forgotten to turn off the light.” Mum said, “Not necessarily. Perhaps he's ill.” I was a little scared, because I'm afraid it isn't very safe for an elderly person to live alone."
    ],
    [
     "我们正要打电话的时候，门突然打开了。王老师看起来很累，手里拿着学生的试卷。原来他每天都在纠正错误，什么都没听到。他一定是工作过头了！",
     "wǒmen zhèng yào dǎ diànhuà de shíhou, mén tūrán dǎkāi le. Wáng lǎoshī kàn qǐlái hěn lèi, shǒu lǐ ná zhe xuésheng de shìjuàn. yuánlái tā měi tiān dōu zài jiūzhèng cuòwù, shénme dōu méi tīngdào. tā yídìng shì gōngzuò guòtóu le! — Just as we were about to phone, the door suddenly opened. Mr Wang looked tired and was holding his students' exam papers. It turned out that he had been correcting mistakes every day and hadn't heard a thing. He must have been working too hard!"
    ]
   ],
   "qs": [
    {
     "q": "What did Dad guess?",
     "a": [
      "he had gone travelling and forgotten the light",
      "he was travelling",
      "Mr Wang went on a trip"
     ]
    },
    {
     "q": "What had Mr Wang really been doing?",
     "a": [
      "correcting exam papers",
      "marking papers",
      "correcting students' mistakes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "通过, 根据, 按照, 经过: by what means, on what basis",
  "goal": "Describe how something is done, on what basis, and after what process.",
  "can": [
   "Name the means with 通过",
   "Name the basis or standard with 根据 and 按照",
   "Name the process that came before a result with 经过"
  ],
  "words": [
   [
    "通过",
    "by means of, through",
    "prep",
    "tōngguò"
   ],
   [
    "根据",
    "according to, on the basis of",
    "prep",
    "gēnjù"
   ],
   [
    "按照",
    "in accordance with, at (a rate)",
    "prep",
    "ànzhào"
   ],
   [
    "经过",
    "after, through (a process)",
    "prep",
    "jīngguò"
   ],
   [
    "速度",
    "speed, rate",
    "n",
    "sùdù"
   ],
   [
    "结束",
    "to end",
    "v",
    "jiéshù"
   ],
   [
    "拼写",
    "spelling; to spell",
    "n",
    "pīnxiě"
   ],
   [
    "发音",
    "to pronounce; pronunciation",
    "v",
    "fāyīn"
   ],
   [
    "刻苦",
    "hard-working, strenuous",
    "adj",
    "kèkǔ"
   ],
   [
    "训练",
    "training; to train",
    "n",
    "xùnliàn"
   ],
   [
    "冠军",
    "champion; championship title",
    "n",
    "guànjūn"
   ],
   [
    "秩序",
    "order",
    "n",
    "zhìxù"
   ],
   [
    "恢复",
    "to restore, to recover",
    "v",
    "huīfù"
   ],
   [
    "变化",
    "change; to change",
    "n",
    "biànhuà"
   ],
   [
    "化学物质",
    "chemical substance",
    "n",
    "huàxué wùzhì"
   ]
  ],
  "grammar": {
   "title": "Means and basis: 通过, 根据, 按照, 经过",
   "summary": "The phrase comes before the verb: 按照这个速度，我们不会在这周结束前完成。 At this rate, we won't finish before the end of the week.",
   "body": [
    "**通过** names the means or channel: 他很高兴能**通过**各种方法在人生中取得成功。",
    "**根据** names the information or condition that something depends on: 卷心菜汁的颜色将**根据**化学物质的酸碱性发生变化。 Different basis, different result.",
    "**按照** names a standard, rate or instruction that is followed as it is: **按照**这个速度，我们不会在这周结束前完成。",
    "**经过** names the process that had to come first. The result follows in the main clause: **经过**多年的刻苦训练，她终于破茧成蝶，赢得了冠军。",
    "In all these sentences the phrase stands before the main verb: 许多词是**根据拼写**来发音的，不过有些不是。"
   ],
   "ex": [
    [
     "他很高兴能通过各种方法在人生中取得成功。",
     "tā hěn gāoxìng néng tōngguò gè zhǒng fāngfǎ zài rénshēng zhōng qǔdé chénggōng — He was glad to be able to succeed in life by various means."
    ],
    [
     "许多词是根据拼写来发音的，不过有些不是。",
     "xǔduō cí shì gēnjù pīnxiě lái fāyīn de, búguò yǒuxiē bú shì — Many words are pronounced according to their spelling, but some are not."
    ],
    [
     "按照这个速度，我们不会在这周结束前完成。",
     "ànzhào zhège sùdù, wǒmen bú huì zài zhè zhōu jiéshù qián wánchéng — At this rate, we won't finish before the end of the week."
    ],
    [
     "经过几十年的内战，秩序恢复了。",
     "jīngguò jǐ shí nián de nèizhàn, zhìxù huīfù le — After decades of civil war, order was restored."
    ],
    [
     "经过多年的刻苦训练，她终于破茧成蝶，赢得了冠军。",
     "jīngguò duō nián de kèkǔ xùnliàn, tā zhōngyú pòjiǎn-chéngdié, yíngdé le guànjūn — After many years of strenuous training, she finally made a breakthrough and won the championship."
    ],
    [
     "卷心菜汁的颜色将根据化学物质的酸碱性发生变化。",
     "juǎnxīncài zhī de yánsè jiāng gēnjù huàxué wùzhì de suānjiǎnxìng fāshēng biànhuà — The colour of the cabbage juice changes depending on how acidic or basic the chemical is."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: At this rate, we won't finish before the end of the week. (use 这周结束前)",
     [
      "按照这个速度，我们不会在这周结束前完成。"
     ]
    ],
    [
     "Say in Mandarin Chinese: After decades of civil war, order was restored. (use 内战)",
     [
      "经过几十年的内战，秩序恢复了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Many words are pronounced according to their spelling, but some are not. (use 是…来…的 and 不过有些)",
     [
      "许多词是根据拼写来发音的，不过有些不是。"
     ]
    ],
    [
     "Fill the gap with 通过, 根据, 按照 or 经过 and write the whole sentence: ___多年的刻苦训练，她终于破茧成蝶，赢得了冠军。",
     [
      "经过多年的刻苦训练，她终于破茧成蝶，赢得了冠军。"
     ]
    ],
    [
     "Fill the gap with 通过, 按照 or 经过 and write the whole sentence: 他很高兴能___各种方法在人生中取得成功。",
     [
      "他很高兴能通过各种方法在人生中取得成功。"
     ]
    ]
   ],
   "mistake": [
    "我们不会在这周结束前完成按照这个速度。",
    "按照这个速度，我们不会在这周结束前完成。",
    "The phrase with 按照 comes before the main verb, not at the end as in English."
   ]
  },
  "dialogue": {
   "title": "这周能完成吗？",
   "lines": [
    [
     "A",
     "按照这个速度，我们不会在这周结束前完成。",
     "ànzhào zhège sùdù, wǒmen bú huì zài zhè zhōu jiéshù qián wánchéng — At this rate, we won't finish before the end of the week."
    ],
    [
     "B",
     "那怎么办？经理说必须按时完成。",
     "nà zěnme bàn? jīnglǐ shuō bìxū ànshí wánchéng — What shall we do then? The manager says it has to be finished on time."
    ],
    [
     "A",
     "我们可以根据每个人的能力重新安排工作。",
     "wǒmen kěyǐ gēnjù měi gè rén de nénglì chóngxīn ānpái gōngzuò — We can reorganise the work according to each person's abilities."
    ],
    [
     "B",
     "好办法。我也可以通过朋友找两个人来帮忙。",
     "hǎo bànfǎ. wǒ yě kěyǐ tōngguò péngyou zhǎo liǎng gè rén lái bāngmáng — Good idea. I can also find two people to help through a friend."
    ],
    [
     "A",
     "他们会用这些电脑吗？",
     "tāmen huì yòng zhèxiē diànnǎo ma? — Can they use these computers?"
    ],
    [
     "B",
     "经过几天的训练，他们应该没有问题。",
     "jīngguò jǐ tiān de xùnliàn, tāmen yīnggāi méiyǒu wèntí — After a few days of training, they should have no problems."
    ],
    [
     "A",
     "太好了。按照新的计划，我们下个星期五就能完成。",
     "tài hǎo le. ànzhào xīn de jìhuà, wǒmen xià gè xīngqīwǔ jiù néng wánchéng — Great. According to the new plan, we can be finished by next Friday."
    ]
   ],
   "qs": [
    {
     "q": "How will B find extra people?",
     "a": [
      "through a friend",
      "via a friend",
      "through friends"
     ]
    },
    {
     "q": "When will they finish under the new plan?",
     "a": [
      "next Friday",
      "by next Friday",
      "Friday next week"
     ]
    }
   ]
  },
  "text": {
   "title": "厨房里的化学",
   "kind": "Article",
   "paras": [
    [
     "通过一个简单的办法，你在厨房里就可以了解化学。先把红甘蓝放进热水里。经过一段时间，水的颜色就会发生变化。",
     "tōngguò yí gè jiǎndān de bànfǎ, nǐ zài chúfáng lǐ jiù kěyǐ liǎojiě huàxué. xiān bǎ hóng gānlán fàng jìn rè shuǐ lǐ. jīngguò yí duàn shíjiān, shuǐ de yánsè jiù huì fāshēng biànhuà — By a simple method you can get to know chemistry in your own kitchen. First put red cabbage into hot water. After some time, the colour of the water changes."
    ],
    [
     "你可以使用红甘蓝汁制作指示剂。把汁倒进几个杯子里，然后按照自己的想法，在每个杯子里放一种东西，例如醋或者牛奶。",
     "nǐ kěyǐ shǐyòng hóng gānlán zhī zhìzuò zhǐshìjì. bǎ zhī dào jìn jǐ gè bēizi lǐ, ránhòu ànzhào zìjǐ de xiǎngfǎ, zài měi gè bēizi lǐ fàng yì zhǒng dōngxi, lìrú cù huòzhě niúnǎi — You can make an indicator using red cabbage juice. Pour the juice into several cups and then, following your own ideas, put one thing into each cup, for example vinegar or milk."
    ],
    [
     "卷心菜汁的颜色将根据化学物质的酸碱性发生变化。通过比较这些颜色，你就能知道哪一杯的酸性更强。",
     "juǎnxīncài zhī de yánsè jiāng gēnjù huàxué wùzhì de suānjiǎnxìng fāshēng biànhuà. tōngguò bǐjiào zhèxiē yánsè, nǐ jiù néng zhīdào nǎ yì bēi de suānxìng gèng qiáng — The colour of the cabbage juice changes depending on how acidic or basic the chemical is. By comparing the colours, you can tell which cup is more acidic."
    ]
   ],
   "qs": [
    {
     "q": "What is made from the red cabbage juice?",
     "a": [
      "an indicator",
      "indicator",
      "a chemical indicator"
     ]
    },
    {
     "q": "What does the colour depend on?",
     "a": [
      "how acidic or basic the chemical is",
      "acidity",
      "the pH of the substance",
      "whether it is acidic or basic"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "为了, 以便, 以免: so that, and so as not to",
  "goal": "State purposes in speech and in notices, including what you want to prevent.",
  "can": [
   "Put the purpose first with 为了 or last with 是为了 and 为的是",
   "Write “so that … can” with 以便",
   "Write “so as not to” with 以免"
  ],
  "words": [
   [
    "为了",
    "in order to, for the sake of",
    "prep",
    "wèile"
   ],
   [
    "为的是",
    "the aim being to",
    "phrase",
    "wèi de shì"
   ],
   [
    "以便",
    "so that (something becomes possible)",
    "conj",
    "yǐbiàn"
   ],
   [
    "以免",
    "so as not to, lest",
    "conj",
    "yǐmiǎn"
   ],
   [
    "匆匆忙忙",
    "in a great hurry",
    "adj",
    "cōngcōngmángmáng"
   ],
   [
    "赶上",
    "to catch, to be in time for",
    "v",
    "gǎnshàng"
   ],
   [
    "按期",
    "on schedule",
    "adv",
    "ànqī"
   ],
   [
    "暂时",
    "temporarily, for the time being",
    "adv",
    "zànshí"
   ],
   [
    "推迟",
    "to postpone",
    "v",
    "tuīchí"
   ],
   [
    "留意",
    "to keep an eye on, to take note of",
    "v",
    "liúyì"
   ],
   [
    "换乘",
    "to change (trains, buses)",
    "v",
    "huànchéng"
   ],
   [
    "耽误",
    "to delay, to hold up",
    "v",
    "dānwu"
   ],
   [
    "出行",
    "to travel, to go out",
    "v",
    "chūxíng"
   ],
   [
    "避开",
    "to avoid, to keep clear of",
    "v",
    "bìkāi"
   ],
   [
    "野生动物",
    "wild animal",
    "n",
    "yěshēng dòngwù"
   ]
  ],
  "grammar": {
   "title": "Purpose: 为了, 为的是, 以便, 以免",
   "summary": "为的是 puts the purpose last: 我匆匆忙忙，为的是能赶上第一班火车。 I hurried in order to catch the first train.",
   "body": [
    "**为了** + purpose opens the sentence, and the action follows: **为了**按期完成开发，我们请求暂时推迟其他不相关的任务。",
    "To put the action first, use **是为了** or **为的是**: 很多人学日语**是为了**看漫画。 我匆匆忙忙，**为的是**能赶上第一班火车。",
    "**以便** belongs to written style. It stands between the action and what the action makes possible: 该州将修建特制的桥梁**以便**考拉和其他野生动物可以在避开汽车和卡车的情况下过马路。",
    "**以免** also stands in the middle, but names what must not happen: 请留意您需要换乘线路的首末班时间，**以免**耽误您的出行。 It already contains the negative, so no 不 follows."
   ],
   "ex": [
    [
     "很多人学日语是为了看漫画。",
     "hěn duō rén xué Rìyǔ shì wèile kàn mànhuà — Many people study Japanese so that they can read manga."
    ],
    [
     "我匆匆忙忙，为的是能赶上第一班火车。",
     "wǒ cōngcōngmángmáng, wèi de shì néng gǎnshàng dì-yī bān huǒchē — I hurried in order to catch the first train."
    ],
    [
     "为了按期完成开发，我们请求暂时推迟其他不相关的任务。",
     "wèile ànqī wánchéng kāifā, wǒmen qǐngqiú zànshí tuīchí qítā bù xiāngguān de rènwu — In order to complete the development on schedule, we request that other unrelated tasks be postponed for the moment."
    ],
    [
     "该州将修建特制的桥梁以便考拉和其他野生动物可以在避开汽车和卡车的情况下过马路。",
     "gāi zhōu jiāng xiūjiàn tèzhì de qiáoliáng yǐbiàn kǎolā hé qítā yěshēng dòngwù kěyǐ zài bìkāi qìchē hé kǎchē de qíngkuàng xià guò mǎlù — The state will build special bridges so that koalas and other wild animals can cross roads while avoiding cars and trucks."
    ],
    [
     "友情提示：请留意您需要换乘线路的首末班时间，以免耽误您的出行。",
     "yǒuqíng tíshì: qǐng liúyì nín xūyào huànchéng xiànlù de shǒu-mò bān shíjiān, yǐmiǎn dānwu nín de chūxíng — Friendly reminder: please note the first and last departure times of the line you need to change to, so as not to delay your journey."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: Many people study Japanese so that they can read manga. (use 是为了)",
     [
      "很多人学日语是为了看漫画。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I hurried in order to catch the first train. (use 匆匆忙忙, 为的是, 能)",
     [
      "我匆匆忙忙，为的是能赶上第一班火车。"
     ]
    ],
    [
     "Say in Mandarin Chinese: We eat in order to live. (use 活着)",
     [
      "我们吃是为了活着。"
     ]
    ],
    [
     "Join with “so as not to”: 请留意您需要换乘线路的首末班时间 + 耽误您的出行",
     [
      "请留意您需要换乘线路的首末班时间，以免耽误您的出行。"
     ]
    ],
    [
     "Say in a formal message: In order to complete the development on schedule, we request that other unrelated tasks be postponed for the moment. (我们请求 … 其他不相关的任务)",
     [
      "为了按期完成开发，我们请求暂时推迟其他不相关的任务。"
     ]
    ]
   ],
   "mistake": [
    "请留意首末班时间，以免不耽误您的出行。",
    "请留意首末班时间，以免耽误您的出行。",
    "以免 already means “so as not to”; adding 不 reverses the meaning."
   ]
  },
  "dialogue": {
   "title": "第一班火车",
   "lines": [
    [
     "A",
     "你怎么匆匆忙忙的？",
     "nǐ zěnme cōngcōngmángmáng de? — Why are you in such a hurry?"
    ],
    [
     "B",
     "为的是能赶上第一班火车。",
     "wèi de shì néng gǎnshàng dì-yī bān huǒchē — So that I can catch the first train."
    ],
    [
     "A",
     "你今天为什么不开车？",
     "nǐ jīntiān wèi shénme bù kāichē? — Why aren't you driving today?"
    ],
    [
     "B",
     "为了避开交通拥堵。",
     "wèile bìkāi jiāotōng yōngdǔ — To avoid the traffic jams."
    ],
    [
     "A",
     "别忘了留意最后一班火车的时间，以免晚上回不了家。",
     "bié wàng le liúyì zuìhòu yì bān huǒchē de shíjiān, yǐmiǎn wǎnshang huíbuliǎo jiā — Don't forget to note the time of the last train, so that you don't end up unable to get home tonight."
    ],
    [
     "B",
     "我已经把时间写下来了。",
     "wǒ yǐjīng bǎ shíjiān xiě xiàlái le — I've already written the time down."
    ],
    [
     "A",
     "好，你到了就打我电话，我去接你。",
     "hǎo, nǐ dào le jiù dǎ wǒ diànhuà, wǒ qù jiē nǐ — Good. Call me as soon as you arrive, and I'll pick you up."
    ]
   ],
   "qs": [
    {
     "q": "Why is B taking the train?",
     "a": [
      "to avoid traffic jams",
      "to avoid the traffic",
      "because of traffic jams"
     ]
    },
    {
     "q": "What will A do when B calls?",
     "a": [
      "pick B up",
      "collect B",
      "go and meet B"
     ]
    }
   ]
  },
  "text": {
   "title": "给大家的通知",
   "kind": "Letter",
   "paras": [
    [
     "各位邻居，你们好！为了改进大家的生活条件，市政府将从下个星期一开始修建新的道路。这个工程大概需要三个星期。",
     "gè wèi línjū, nǐmen hǎo! wèile gǎijìn dàjiā de shēnghuó tiáojiàn, shìzhèngfǔ jiāng cóng xià gè xīngqīyī kāishǐ xiūjiàn xīn de dàolù. zhège gōngchéng dàgài xūyào sān gè xīngqī — Dear neighbours! To improve everyone's living conditions, the city government will start building a new road from next Monday. The work will take about three weeks."
    ],
    [
     "在这段时间里，公共汽车站将暂时搬到学校对面。请留意您需要换乘线路的首末班时间，以免耽误您的出行。晚上出门的时候请小心，以免受伤。",
     "zài zhè duàn shíjiān lǐ, gōnggòng qìchē zhàn jiāng zànshí bān dào xuéxiào duìmiàn. qǐng liúyì nín xūyào huànchéng xiànlù de shǒu-mò bān shíjiān, yǐmiǎn dānwu nín de chūxíng. wǎnshang chūmén de shíhou qǐng xiǎoxīn, yǐmiǎn shòushāng — During this time the bus stop will be moved temporarily to the place opposite the school. Please note the first and last departure times of the line you need to change to, so as not to delay your journey. Please be careful when you go out at night, so as not to get hurt."
    ],
    [
     "为了按期完成这个工程，工人有时候需要在周末工作。如果您有问题，请留下您的姓名和电话号码，以便我们尽快联系您。谢谢大家的支持！",
     "wèile ànqī wánchéng zhège gōngchéng, gōngrén yǒu shíhou xūyào zài zhōumò gōngzuò. rúguǒ nín yǒu wèntí, qǐng liú xià nín de xìngmíng hé diànhuà hàomǎ, yǐbiàn wǒmen jǐnkuài liánxì nín. xièxie dàjiā de zhīchí! — To complete the work on schedule, the workers will sometimes need to work at weekends. If you have any questions, please leave your name and phone number so that we can contact you as soon as possible. Thank you all for your support!"
    ]
   ],
   "qs": [
    {
     "q": "Where will the bus stop be during the work?",
     "a": [
      "opposite the school",
      "across from the school"
     ]
    },
    {
     "q": "Why should people leave their name and number?",
     "a": [
      "so they can be contacted quickly",
      "so they can be contacted",
      "to be contacted as soon as possible"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You organise a weekend trip for your company. Write a notice to your colleagues about a change of plan (80 to 150 characters): say what changes, why, and what everyone should do.",
   "sub": "States the reason with 为了, gives at least one instruction with 以便 and one warning with 以免, and keeps a polite, formal tone throughout.",
   "use": [
    "为了",
    "以便",
    "以免",
    "推迟"
   ],
   "model": [
    "各位同事，你们好！很抱歉，我们不得不改变这个周末的计划。为了避开交通拥堵，我们决定推迟到星期天去旅行。我们将在早上九点从公司出发，请注意时间，以免耽误您的出行。星期天可能会下雨，请不要忘记带雨伞。如果您不能参加，请在明天下午以前告诉我，以便我们重新安排。如果您有问题，可以给我打电话。谢谢您的帮助！",
    "The reason comes first with 为了; 以免 says what the request prevents and 以便 what it makes possible, so every reader knows what each one is for."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Reporting figures: 占, 达, 百分之 and 百分点",
  "goal": "Report totals, shares and changes precisely, and say what the figures do not show.",
  "can": [
   "State a total and a share with 达… and 占…的百分之…",
   "Keep “fell by” (下降了), percentages and percentage points (百分点) apart",
   "Date a figure with 截至 and compare with 同期 and 与…相比"
  ],
  "words": [
   [
    "截至",
    "as of, up to (a date)",
    "prep",
    "jiézhì"
   ],
   [
    "同期",
    "the same period",
    "n",
    "tóngqī"
   ],
   [
    "网民",
    "internet user",
    "n",
    "wǎngmín"
   ],
   [
    "城镇",
    "cities and towns",
    "n",
    "chéngzhèn"
   ],
   [
    "农村",
    "countryside, rural area",
    "n",
    "nóngcūn"
   ],
   [
    "总人口",
    "total population",
    "n",
    "zǒngrénkǒu"
   ],
   [
    "百分之",
    "… per cent (before the number)",
    "phrase",
    "bǎifēnzhī"
   ],
   [
    "百分点",
    "percentage point",
    "n",
    "bǎifēndiǎn"
   ],
   [
    "相比",
    "to compare (与…相比)",
    "v",
    "xiāngbǐ"
   ],
   [
    "下降",
    "to fall, to decline",
    "v",
    "xiàjiàng"
   ],
   [
    "下跌",
    "to drop (prices, indices)",
    "v",
    "xiàdiē"
   ],
   [
    "一度",
    "at one point; for a time",
    "adv",
    "yídù"
   ],
   [
    "来自",
    "to come from",
    "v",
    "láizì"
   ],
   [
    "访问量",
    "number of visits, traffic",
    "n",
    "fǎngwènliàng"
   ],
   [
    "搜索引擎",
    "search engine",
    "n",
    "sōusuǒ yǐnqíng"
   ],
   [
    "基础设施",
    "infrastructure",
    "n",
    "jīchǔ shèshī"
   ],
   [
    "推进",
    "to push forward; advance",
    "v",
    "tuījìn"
   ]
  ],
  "grammar": {
   "title": "Totals, shares and changes in written reports",
   "summary": "百分之 comes before the number: 这所学校的老师只有百分之十六是女性。 Only sixteen per cent of the teachers at this school are women.",
   "body": [
    "Reports pack a date, a total and a share into one sentence. **截至** fixes the date, **达** gives the total reached, and **占** gives the share of a larger whole: **截至**二零零七年六月底，中国农村网民人数**达**三千七百四十一万人，**占**农村总人口约**百分之**五点一。",
    "**同期** saves repeating the date and sets up a comparison: **同期**中国城镇网民人数达一亿两千五百万人，占城镇总人口的百分之二十一点六。",
    "**与…相比** names the reference point, and **下降了** + figure gives the size of the fall, not the level that is left (that would be 下降到): 由于服务器故障，昨天的总PV**与正常相比下降了**30%。 Seventy per cent remained.",
    "**百分点** measures the distance between two percentages or the movement of an index: 主要的股票价格指数在星期一**一度下跌了3个百分点**。 **一度** adds that this was the level at one point, not necessarily the final one.",
    "Verbs of origin keep the claim exact: 专家说只有百分之十五左右的快乐**来自**收入、资产等财政的因素。 专家说 attributes the figure, and 左右 marks it as approximate."
   ],
   "ex": [
    [
     "截至二零零七年六月底，中国农村网民人数达三千七百四十一万人，占农村总人口约百分之五点一。",
     "jiézhì èr líng líng qī nián liù yuè dǐ, Zhōngguó nóngcūn wǎngmín rénshù dá sān qiān qī bǎi sì shí yī wàn rén, zhàn nóngcūn zǒngrénkǒu yuē bǎifēnzhī wǔ diǎn yī — As of the end of June 2007, the number of rural internet users in China had reached 37.41 million, about 5.1 per cent of the total rural population."
    ],
    [
     "同期中国城镇网民人数达一亿两千五百万人，占城镇总人口的百分之二十一点六。",
     "tóngqī Zhōngguó chéngzhèn wǎngmín rénshù dá yí yì liǎng qiān wǔ bǎi wàn rén, zhàn chéngzhèn zǒngrénkǒu de bǎifēnzhī èr shí yī diǎn liù — In the same period, the number of urban internet users in China reached 125 million, making up 21.6 per cent of the total urban population."
    ],
    [
     "这所学校的老师只有百分之十六是女性。",
     "zhè suǒ xuéxiào de lǎoshī zhǐ yǒu bǎifēnzhī shí liù shì nǚxìng — Only sixteen per cent of the teachers at this school are women."
    ],
    [
     "一个网页超过百分之九十的访问量是来自于搜索引擎的。",
     "yí gè wǎngyè chāoguò bǎifēnzhī jiǔ shí de fǎngwènliàng shì láizì yú sōusuǒ yǐnqíng de — More than ninety per cent of visits to a web page come from search engines."
    ],
    [
     "专家说只有百分之十五左右的快乐来自收入、资产等财政的因素。",
     "zhuānjiā shuō zhǐ yǒu bǎifēnzhī shí wǔ zuǒyòu de kuàilè láizì shōurù, zīchǎn děng cáizhèng de yīnsù — Experts say only about fifteen per cent of happiness comes from income, assets and other financial factors."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: Only sixteen per cent of the teachers at this school are women. (use 这所学校 and 女性)",
     [
      "这所学校的老师只有百分之十六是女性。"
     ]
    ],
    [
     "Write as a report: In the same period, the number of urban internet users in China reached 125 million, making up 21.6 per cent of the total urban population. (numbers in characters)",
     [
      "同期中国城镇网民人数达一亿两千五百万人，占城镇总人口的百分之二十一点六。"
     ]
    ],
    [
     "Write the attributed claim: Experts say only about fifteen per cent of happiness comes from income, assets and other financial factors. (… 收入、资产等财政的因素)",
     [
      "专家说只有百分之十五左右的快乐来自收入、资产等财政的因素。"
     ]
    ],
    [
     "Fill the gaps with 达, 占 and 截至 and write the whole sentence: ___二零零七年六月底，中国农村网民人数___三千七百四十一万人，___农村总人口约百分之五点一。",
     [
      "截至二零零七年六月底，中国农村网民人数达三千七百四十一万人，占农村总人口约百分之五点一。"
     ]
    ],
    [
     "Say in Mandarin Chinese: More than ninety per cent of visits to a web page come from search engines. (一个网页 … 是来自于 … 的)",
     [
      "一个网页超过百分之九十的访问量是来自于搜索引擎的。"
     ]
    ]
   ],
   "mistake": [
    "这所学校的老师只有十六百分之是女性。",
    "这所学校的老师只有百分之十六是女性。",
    "百分之 comes before the number, the reverse of English “sixteen per cent”."
   ]
  },
  "dialogue": {
   "title": "百分之三十还是三十个百分点？",
   "lines": [
    [
     "A",
     "昨天网站的访问量怎么下降了这么多？",
     "zuótiān wǎngzhàn de fǎngwènliàng zěnme xiàjiàng le zhème duō? — How come traffic to the website fell so much yesterday?"
    ],
    [
     "B",
     "由于服务器故障，昨天的总访问量与正常相比下降了百分之三十。",
     "yóuyú fúwùqì gùzhàng, zuótiān de zǒng fǎngwènliàng yǔ zhèngcháng xiāngbǐ xiàjiàng le bǎifēnzhī sān shí — Because of a server failure, yesterday's total traffic was down thirty per cent compared with normal."
    ],
    [
     "A",
     "也就是说，我们还有正常访问量的百分之七十？",
     "yě jiùshì shuō, wǒmen hái yǒu zhèngcháng fǎngwènliàng de bǎifēnzhī qī shí? — In other words, we still had seventy per cent of normal traffic?"
    ],
    [
     "B",
     "对。来自搜索引擎的访问减少得最多。",
     "duì. láizì sōusuǒ yǐnqíng de fǎngwèn jiǎnshǎo de zuì duō — Right. Visits from search engines fell the most."
    ],
    [
     "A",
     "报告里说“这一部分所占的比例由百分之九十下降到百分之六十”，这是下降了百分之三十吗？",
     "bàogào lǐ shuō “zhè yí bùfen suǒ zhàn de bǐlì yóu bǎifēnzhī jiǔ shí xiàjiàng dào bǎifēnzhī liù shí”, zhè shì xiàjiàng le bǎifēnzhī sān shí ma? — The report says “the share of this part fell from ninety per cent to sixty per cent”. Is that a fall of thirty per cent?"
    ],
    [
     "B",
     "不是，是下降了三十个百分点。如果说百分比，是下降了三分之一。",
     "bú shì, shì xiàjiàng le sān shí gè bǎifēndiǎn. rúguǒ shuō bǎifēnbǐ, shì xiàjiàng le sān fēnzhī yī — No, it's a fall of thirty percentage points. In relative terms, it fell by a third."
    ],
    [
     "A",
     "这个区别很重要，请你在报告里写清楚。",
     "zhège qūbié hěn zhòngyào, qǐng nǐ zài bàogào lǐ xiě qīngchu — That difference matters. Please make it clear in the report."
    ]
   ],
   "qs": [
    {
     "q": "What share of normal traffic was left?",
     "a": [
      "seventy per cent",
      "70%",
      "70 per cent",
      "seventy percent"
     ]
    },
    {
     "q": "How many percentage points did the search-engine share fall?",
     "a": [
      "thirty",
      "30",
      "30 percentage points",
      "thirty percentage points"
     ]
    }
   ]
  },
  "text": {
   "title": "数字说明了什么？",
   "kind": "Article",
   "paras": [
    [
     "截至二零零七年六月底，中国农村网民人数达三千七百四十一万人，占农村总人口约百分之五点一。同期中国城镇网民人数达一亿两千五百万人，占城镇总人口的百分之二十一点六。",
     "jiézhì èr líng líng qī nián liù yuè dǐ, Zhōngguó nóngcūn wǎngmín rénshù dá sān qiān qī bǎi sì shí yī wàn rén, zhàn nóngcūn zǒngrénkǒu yuē bǎifēnzhī wǔ diǎn yī. tóngqī Zhōngguó chéngzhèn wǎngmín rénshù dá yí yì liǎng qiān wǔ bǎi wàn rén, zhàn chéngzhèn zǒngrénkǒu de bǎifēnzhī èr shí yī diǎn liù — As of the end of June 2007, the number of rural internet users in China had reached 37.41 million, about 5.1 per cent of the total rural population. In the same period, the number of urban internet users in China reached 125 million, making up 21.6 per cent of the total urban population."
    ],
    [
     "从总数来看，全国网民超过一亿六千万人，其中四分之三以上生活在城镇。从比例来看，差异同样明显：城镇网民所占的比例是农村的四倍多，两者相差十六个百分点以上。",
     "cóng zǒngshù lái kàn, quánguó wǎngmín chāoguò yí yì liù qiān wàn rén, qízhōng sì fēnzhī sān yǐshàng shēnghuó zài chéngzhèn. cóng bǐlì lái kàn, chāyì tóngyàng míngxiǎn: chéngzhèn wǎngmín suǒ zhàn de bǐlì shì nóngcūn de sì bèi duō, liǎngzhě xiāngchà shí liù gè bǎifēndiǎn yǐshàng — In absolute terms, the country had more than 160 million internet users, over three quarters of whom lived in cities and towns. In relative terms the difference is just as clear: the urban share was more than four times the rural one, a gap of over sixteen percentage points."
    ],
    [
     "国家发展和改革委员会的报告说，农村电信基础设施的快速推进是网民人数增长的主要原因。然而，这些数字只能说明有多少人上网，并不能说明城镇和农村之间的差异是在增加还是在减少。要回答这个问题，只有一个时期的数字是不够的。",
     "Guójiā Fāzhǎn hé Gǎigé Wěiyuánhuì de bàogào shuō, nóngcūn diànxìn jīchǔ shèshī de kuàisù tuījìn shì wǎngmín rénshù zēngzhǎng de zhǔyào yuányīn. rán'ér, zhèxiē shùzì zhǐ néng shuōmíng yǒu duōshao rén shàngwǎng, bìng bù néng shuōmíng chéngzhèn hé nóngcūn zhījiān de chāyì shì zài zēngjiā háishi zài jiǎnshǎo. yào huídá zhège wèntí, zhǐ yǒu yí gè shíqī de shùzì shì bú gòu de — The report of the National Development and Reform Commission says that the rapid advance of rural telecommunications infrastructure is the main reason for the growth in internet users. These figures, however, can only show how many people were online; they cannot show whether the difference between town and country was increasing or decreasing. Figures from a single period are not enough to answer that question."
    ]
   ],
   "qs": [
    {
     "q": "What reason does the report give for the growth in internet users?",
     "a": [
      "the rapid advance of rural telecommunications infrastructure",
      "rural telecom infrastructure",
      "better rural telecommunications infrastructure"
     ]
    },
    {
     "q": "Why can't the figures show whether the gap is closing?",
     "a": [
      "they cover only one period",
      "they come from a single period",
      "only one point in time",
      "there is only one period of data"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Conceding and correcting: 不可否认, 并非, 未必",
  "goal": "Grant part of an opposing view, limit it precisely and disagree without sounding blunt.",
  "can": [
   "Concede with 不可否认 or 您说的很有道理 before objecting",
   "Limit a generalisation with 并非所有…都… and 未必",
   "Resume your own line with 尽管如此 and 并不是…只是…"
  ],
  "words": [
   [
    "不可否认",
    "admittedly, it can't be denied",
    "phrase",
    "bùkě fǒurèn"
   ],
   [
    "并非",
    "is by no means (written)",
    "adv",
    "bìngfēi"
   ],
   [
    "并不",
    "not at all, not actually",
    "adv",
    "bìngbù"
   ],
   [
    "未必",
    "not necessarily (written)",
    "adv",
    "wèibì"
   ],
   [
    "尽管如此",
    "even so, nevertheless",
    "conj",
    "jǐnguǎn rúcǐ"
   ],
   [
    "然而",
    "however",
    "conj",
    "rán'ér"
   ],
   [
    "有道理",
    "to make sense, to have a point",
    "phrase",
    "yǒu dàolǐ"
   ],
   [
    "为难",
    "in a difficult position",
    "adj",
    "wéinán"
   ],
   [
    "依照",
    "in accordance with (formal)",
    "prep",
    "yīzhào"
   ],
   [
    "对我而言",
    "as far as I am concerned",
    "phrase",
    "duì wǒ ér yán"
   ],
   [
    "看上去",
    "to look, to appear",
    "v",
    "kàn shàngqù"
   ],
   [
    "观众",
    "audience",
    "n",
    "guānzhòng"
   ],
   [
    "让步",
    "concession; to give way",
    "n",
    "ràngbù"
   ],
   [
    "最大限度",
    "the greatest possible extent",
    "n",
    "zuìdà xiàndù"
   ],
   [
    "利用",
    "to make use of",
    "v",
    "lìyòng"
   ]
  ],
  "grammar": {
   "title": "Partial agreement and the scope of negation",
   "summary": "Place 并非 before 所有 to deny only the generalisation: 所有的马都是动物，但并非所有的动物都是马。 All horses are animals, but not all animals are horses.",
   "body": [
    "The position of the negative decides how much you deny. **并非所有**的动物都是马 denies only “all”: some are horses. 所有的动物都不是马 would claim that no animal is a horse, which is false.",
    "**并** before a negative corrects what the listener may be assuming: 不可否认，那**并不**是我吃过最好的一顿饭。 **不可否认** (“admittedly”) marks the concession openly. The written **并非如此** rejects a whole impression: 我看上去像是很有力气的人，可实际上**并非如此**。",
    "**未必** is the written counterpart of 不一定. It leaves the opposite possible instead of asserting it. A famous biblical line begins: 快跑的**未必**能赢. The swift may still win; it just isn't guaranteed.",
    "**尽管如此** looks back at what was just granted and holds the objection open: **尽管如此**，观众中仍有些人不满意这个结果。",
    "To refuse without attacking, separate the person from the issue. **并不是**…，**只是**… denies the offensive reading first: **并不是**我不喜欢你的英语，**只是**对我而言，利用每一个可能的机会来练习俄语很重要。 In negotiation, praise precedes difficulty: 我觉得您说的**很有道理**，但是依照您出的条件处理的话，我们也很**为难**。 很为难 (“in a difficult position”) is a refusal that never says no."
   ],
   "ex": [
    [
     "所有的马都是动物，但并非所有的动物都是马。",
     "suǒyǒu de mǎ dōu shì dòngwù, dàn bìngfēi suǒyǒu de dòngwù dōu shì mǎ — All horses are animals, but not all animals are horses."
    ],
    [
     "不可否认，那并不是我吃过最好的一顿饭。",
     "bùkě fǒurèn, nà bìng bú shì wǒ chī guo zuì hǎo de yí dùn fàn — Admittedly, it wasn't the best meal I've ever eaten."
    ],
    [
     "尽管如此，观众中仍有些人不满意这个结果。",
     "jǐnguǎn rúcǐ, guānzhòng zhōng réng yǒuxiē rén bù mǎnyì zhège jiéguǒ — Even so, some people in the audience were still not satisfied with the result."
    ],
    [
     "我看上去像是很有力气的人，可实际上并非如此。",
     "wǒ kàn shàngqù xiàng shì hěn yǒu lìqi de rén, kě shíjìshang bìngfēi rúcǐ — I may look like a strong person, but actually I'm not."
    ],
    [
     "并不是我不喜欢你的英语，只是对我而言，利用每一个可能的机会来练习俄语很重要。",
     "bìng bú shì wǒ bù xǐhuan nǐ de Yīngyǔ, zhǐshì duì wǒ ér yán, lìyòng měi yí gè kěnéng de jīhuì lái liànxí Éyǔ hěn zhòngyào — It's not that I don't like your English; it's just that for me it's important to use every possible opportunity to practise Russian."
    ],
    [
     "我觉得您说的很有道理，但是依照您出的条件处理的话，我们也很为难。",
     "wǒ juéde nín shuō de hěn yǒu dàolǐ, dànshì yīzhào nín chū de tiáojiàn chǔlǐ dehuà, wǒmen yě hěn wéinán — I think what you say makes sense, but handling it on your terms would put us in a difficult position."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: All horses are animals, but not all animals are horses. (use 但 and 并非)",
     [
      "所有的马都是动物，但并非所有的动物都是马。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I may look like a strong person, but actually I'm not. (我看上去像是很有力气的人，可 …; use 实际上)",
     [
      "我看上去像是很有力气的人，可实际上并非如此。"
     ]
    ],
    [
     "Concede: Admittedly, it wasn't the best meal I've ever eaten. (那 … 我吃过 … 一顿饭)",
     [
      "不可否认，那并不是我吃过最好的一顿饭。"
     ]
    ],
    [
     "Continue a report: Even so, some people in the audience were still not satisfied with the result. (观众中仍有些人 …)",
     [
      "尽管如此，观众中仍有些人不满意这个结果。"
     ]
    ],
    [
     "In a negotiation, without saying no: I think what you say makes sense, but handling it on your terms would put us in a difficult position. (我觉得 …; 依照您出的条件处理的话)",
     [
      "我觉得您说的很有道理，但是依照您出的条件处理的话，我们也很为难。"
     ]
    ],
    [
     "State the limit of your side: For us, this is already the greatest possible concession. (对于我们来说，这已经是做出了 …)",
     [
      "对于我们来说，这已经是做出了最大限度的让步了。"
     ]
    ]
   ],
   "mistake": [
    "所有的马都是动物，但所有的动物都不是马。",
    "所有的马都是动物，但并非所有的动物都是马。",
    "都不 denies every case; to deny only the generalisation, place 并非 before 所有."
   ]
  },
  "dialogue": {
   "title": "我们也很为难",
   "lines": [
    [
     "A",
     "按照合同，这批产品应该在这个月底以前完成。",
     "ànzhào hétóng, zhè pī chǎnpǐn yīnggāi zài zhège yuè dǐ yǐqián wánchéng — Under the contract, this batch of products should be finished before the end of this month."
    ],
    [
     "B",
     "我觉得您说的很有道理，但是依照您出的条件处理的话，我们也很为难。",
     "wǒ juéde nín shuō de hěn yǒu dàolǐ, dànshì yīzhào nín chū de tiáojiàn chǔlǐ dehuà, wǒmen yě hěn wéinán — I think what you say makes sense, but handling it on your terms would put us in a difficult position."
    ],
    [
     "A",
     "不可否认，时间并不多。尽管如此，我们已经等了两个月了。",
     "bùkě fǒurèn, shíjiān bìng bù duō. jǐnguǎn rúcǐ, wǒmen yǐjīng děng le liǎng gè yuè le — Admittedly, there isn't much time. Even so, we have already been waiting for two months."
    ],
    [
     "B",
     "我们并不是不愿意工作，只是更快未必更好。",
     "wǒmen bìng bú shì bú yuànyì gōngzuò, zhǐshì gèng kuài wèibì gèng hǎo — It's not that we're unwilling to work; it's just that faster is not necessarily better."
    ],
    [
     "A",
     "这一点我同意。那么您的建议是什么？",
     "zhè yì diǎn wǒ tóngyì. nàme nín de jiànyì shì shénme? — I agree on that point. What do you suggest, then?"
    ],
    [
     "B",
     "这个月先完成一半。对于我们来说，这已经是做出了最大限度的让步了。",
     "zhège yuè xiān wánchéng yí bàn. duìyú wǒmen lái shuō, zhè yǐjīng shì zuòchū le zuìdà xiàndù de ràngbù le — We finish half this month first. For us, this is already the greatest possible concession."
    ],
    [
     "A",
     "经理未必会满意，然而这总比没有结果好。我去跟他谈谈。",
     "jīnglǐ wèibì huì mǎnyì, rán'ér zhè zǒng bǐ méiyǒu jiéguǒ hǎo. wǒ qù gēn tā tántan — The manager won't necessarily be satisfied, but it's better than no result at all. I'll go and talk to him."
    ]
   ],
   "qs": [
    {
     "q": "What does B offer to finish this month?",
     "a": [
      "half",
      "half of the products",
      "half the batch"
     ]
    },
    {
     "q": "Does B ever say no directly?",
     "a": [
      "no",
      "no, B says it is difficult",
      "never"
     ]
    }
   ]
  },
  "text": {
   "title": "读得越多越好吗？",
   "kind": "Opinion",
   "paras": [
    [
     "常常有人说，书读得越多越好。不可否认，开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。然而，读得多的人未必想得多。",
     "chángcháng yǒu rén shuō, shū dú de yuè duō yuè hǎo. bùkě fǒurèn, kāixīn shí, shū kěyǐ gěi nǐ zēngjiā kuàilè; yōushāng shí, shū kěyǐ gěi nǐ jiǎnshǎo āichóu. rán'ér, dú de duō de rén wèibì xiǎng de duō — People often say that the more books you read, the better. Admittedly, when you are cheerful, books can add to your happiness; when you are sad, books can lessen your sorrow. But those who read a lot do not necessarily think a lot."
    ],
    [
     "有人会反驳：不读书就没有知识，没有知识又怎么能思考呢？这个看法很有道理。尽管如此，并非所有的知识都来自书。工作、旅行和跟别人的交谈同样可以改变我们对世界的看法。",
     "yǒu rén huì fǎnbó: bù dú shū jiù méiyǒu zhīshi, méiyǒu zhīshi yòu zěnme néng sīkǎo ne? zhège kànfǎ hěn yǒu dàolǐ. jǐnguǎn rúcǐ, bìngfēi suǒyǒu de zhīshi dōu láizì shū. gōngzuò, lǚxíng hé gēn biérén de jiāotán tóngyàng kěyǐ gǎibiàn wǒmen duì shìjiè de kànfǎ — Some will object: without reading there is no knowledge, and without knowledge how can one think? The point is a good one. Even so, not all knowledge comes from books. Work, travel and conversation with others can change our view of the world just as well."
    ],
    [
     "我并不是反对读书，只是对我而言，重要的是你怎么读，而不是你读什么，更不是你读了多少。一本读过三遍的书，未必不如三本只读过一遍的书。",
     "wǒ bìng bú shì fǎnduì dú shū, zhǐshì duì wǒ ér yán, zhòngyào de shì nǐ zěnme dú, ér bú shì nǐ dú shénme, gèng bú shì nǐ dú le duōshao. yì běn dú guo sān biàn de shū, wèibì bùrú sān běn zhǐ dú guo yí biàn de shū — I am not against reading; it is just that for me what matters is how you read, not what you read, and still less how much you have read. One book read three times is not necessarily worth less than three books read only once."
    ]
   ],
   "qs": [
    {
     "q": "Which objection does the writer grant?",
     "a": [
      "without reading there is no knowledge to think with",
      "no reading means no knowledge",
      "you need knowledge from books to think"
     ]
    },
    {
     "q": "What matters most to the writer?",
     "a": [
      "how you read",
      "how one reads",
      "the way you read"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal correspondence: 表示抱歉, 深表歉意",
  "goal": "Write and answer a formal complaint with the set phrases of business correspondence.",
  "can": [
   "Apologise in writing with 对…表示抱歉 and 对此我们深表歉意",
   "Open with thanks: 谢谢您在百忙之中…",
   "Set out a problem, its consequence and a request without emotion"
  ],
  "words": [
   [
    "表示",
    "to express",
    "v",
    "biǎoshì"
   ],
   [
    "抱歉",
    "sorry, apologetic",
    "adj",
    "bàoqiàn"
   ],
   [
    "遗憾",
    "regret; regrettable",
    "n",
    "yíhàn"
   ],
   [
    "歉意",
    "apology (formal noun)",
    "n",
    "qiànyì"
   ],
   [
    "不便",
    "inconvenience",
    "n",
    "bùbiàn"
   ],
   [
    "延迟",
    "to delay; delay",
    "n",
    "yánchí"
   ],
   [
    "百忙之中",
    "in the midst of a busy schedule",
    "phrase",
    "bǎi máng zhī zhōng"
   ],
   [
    "抽出时间",
    "to make time",
    "phrase",
    "chōuchū shíjiān"
   ],
   [
    "信件",
    "letter, correspondence",
    "n",
    "xìnjiàn"
   ],
   [
    "回复",
    "to reply; reply",
    "v",
    "huífù"
   ],
   [
    "工作人员",
    "staff member",
    "n",
    "gōngzuò rényuán"
   ],
   [
    "工作日",
    "working day",
    "n",
    "gōngzuòrì"
   ],
   [
    "发货",
    "to dispatch goods",
    "v",
    "fāhuò"
   ],
   [
    "产品",
    "product",
    "n",
    "chǎnpǐn"
   ],
   [
    "感激",
    "to be grateful",
    "v",
    "gǎnjī"
   ],
   [
    "目前",
    "at present",
    "adv",
    "mùqián"
   ]
  ],
  "grammar": {
   "title": "对…表示 + feeling: the language of official letters",
   "summary": "Official apologies turn the feeling into an object of 表示: 我们对这次的延迟表示抱歉。 We apologise for this delay.",
   "body": [
    "A personal apology says 对不起. An organisation uses **对** + cause + **表示** + feeling: 我们**对**这次的延迟**表示抱歉**，并**对**可能造成的不便**表示遗憾**。 **可能** limits the admission: the inconvenience “may have been” caused.",
    "**深** raises the register further. The four-syllable **深表歉意** sums up the facts just stated with 对此: 为您带来了不便，**对此我们深表歉意**。 歉意 is a noun, so it follows 表 and does not describe a person.",
    "Thanks come first, and they present the reader as busy and important: 谢谢您**在百忙之中抽出时间**回复我的信件。 A request can be framed as a favour: 如果您同意回答下面几个问题，我就**非常感激您的帮助**。",
    "The facts of a complaint stay neutral. Say what was agreed, then what happened: 我们按时预定了产品。**然而**，要到下个月后才能发货。",
    "Commitments name who will act and by when: 我们的**工作人员**会在三个**工作日**内联系您。"
   ],
   "ex": [
    [
     "我们对这次的延迟表示抱歉，并对可能造成的不便表示遗憾。",
     "wǒmen duì zhè cì de yánchí biǎoshì bàoqiàn, bìng duì kěnéng zàochéng de búbiàn biǎoshì yíhàn — We apologise for this delay and regret any inconvenience it may have caused."
    ],
    [
     "谢谢您在百忙之中抽出时间回复我的信件。",
     "xièxie nín zài bǎi máng zhī zhōng chōuchū shíjiān huífù wǒ de xìnjiàn — Thank you for taking time out of your busy schedule to reply to my letter."
    ],
    [
     "我们的工作人员会在三个工作日内联系您。",
     "wǒmen de gōngzuò rényuán huì zài sān gè gōngzuòrì nèi liánxì nín — Our staff will contact you within three working days."
    ],
    [
     "我们按时预定了产品。然而，要到下个月后才能发货。",
     "wǒmen ànshí yùdìng le chǎnpǐn. rán'ér, yào dào xià gè yuè hòu cái néng fāhuò — We ordered the products on time. However, they won't be dispatched until after next month."
    ],
    [
     "如果您同意回答下面几个问题，我就非常感激您的帮助。",
     "rúguǒ nín tóngyì huídá xiàmiàn jǐ gè wèntí, wǒ jiù fēicháng gǎnjī nín de bāngzhù — If you would agree to answer the few questions below, I would be very grateful for your help."
    ]
   ],
   "drills": [
    [
     "Write for a company: We apologise for this delay and regret any inconvenience it may have caused. (对这次的延迟 …，并对 …)",
     [
      "我们对这次的延迟表示抱歉，并对可能造成的不便表示遗憾。"
     ]
    ],
    [
     "Open a formal reply: Thank you for taking time out of your busy schedule to reply to my letter. (谢谢您 …)",
     [
      "谢谢您在百忙之中抽出时间回复我的信件。"
     ]
    ],
    [
     "Commit in writing: Our staff will contact you within three working days. (use 会 and 内)",
     [
      "我们的工作人员会在三个工作日内联系您。"
     ]
    ],
    [
     "State the facts of a complaint: We ordered the products on time. However, they won't be dispatched until after next month. (use 预定, 然而, 才能)",
     [
      "我们按时预定了产品。然而，要到下个月后才能发货。"
     ]
    ],
    [
     "Ask a favour in writing: If you would agree to answer the few questions below, I would be very grateful for your help. (如果您同意 … 下面几个问题，我就 …)",
     [
      "如果您同意回答下面几个问题，我就非常感激您的帮助。"
     ]
    ]
   ],
   "mistake": [
    "我们对这次的延迟表示对不起。",
    "我们对这次的延迟表示抱歉。",
    "对不起 is something you say to a person; after 表示 use 抱歉, 遗憾 or 歉意."
   ]
  },
  "dialogue": {
   "title": "产品还没发货",
   "lines": [
    [
     "A",
     "您好，我上个月按时预定了产品，然而到现在还没有收到。",
     "nín hǎo, wǒ shàng gè yuè ànshí yùdìng le chǎnpǐn, rán'ér dào xiànzài hái méiyǒu shōudào — Hello. I ordered the products on time last month, but I still haven't received them."
    ],
    [
     "B",
     "非常抱歉。我能问一下您的姓名和住址吗？",
     "fēicháng bàoqiàn. wǒ néng wèn yíxià nín de xìngmíng hé zhùzhǐ ma? — I'm very sorry. May I ask you for your name and address?"
    ],
    [
     "A",
     "我给你们写过两封信，上面都有我的姓名和住址，可是没有人回复。",
     "wǒ gěi nǐmen xiě guo liǎng fēng xìn, shàngmiàn dōu yǒu wǒ de xìngmíng hé zhùzhǐ, kěshì méiyǒu rén huífù — I've written you two letters, both with my name and address, but nobody replied."
    ],
    [
     "B",
     "为您带来了不便，对此我们深表歉意。目前我们的系统有问题，发货延迟了。",
     "wèi nín dàilái le búbiàn, duì cǐ wǒmen shēn biǎo qiànyì. mùqián wǒmen de xìtǒng yǒu wèntí, fāhuò yánchí le — We sincerely apologise for the inconvenience. At present there is a problem with our system, and dispatch has been delayed."
    ],
    [
     "A",
     "这个我可以理解，可是你们应该提前告诉我。",
     "zhège wǒ kěyǐ lǐjiě, kěshì nǐmen yīnggāi tíqián gàosu wǒ — I can understand that, but you should have told me in advance."
    ],
    [
     "B",
     "您说的很有道理。我们的工作人员会在三个工作日内联系您。",
     "nín shuō de hěn yǒu dàolǐ. wǒmen de gōngzuò rényuán huì zài sān gè gōngzuòrì nèi liánxì nín — You're quite right. Our staff will contact you within three working days."
    ],
    [
     "A",
     "好，希望这次你们能按时回复。",
     "hǎo, xīwàng zhè cì nǐmen néng ànshí huífù — All right. I hope you'll reply on time this time."
    ]
   ],
   "qs": [
    {
     "q": "What does A say the company should have done?",
     "a": [
      "told A in advance",
      "informed A in advance",
      "warned A earlier"
     ]
    },
    {
     "q": "What reason does B give for the delay?",
     "a": [
      "a problem with the system",
      "a system problem",
      "the system has a problem"
     ]
    }
   ]
  },
  "text": {
   "title": "给王女士的回复",
   "kind": "Letter",
   "paras": [
    [
     "王女士，您好！谢谢您在百忙之中抽出时间给我们写信。您在信中提到，您上个月预定的产品到目前还没有收到，之前的两封信件也没有得到回复。",
     "Wáng nǚshì, nín hǎo! xièxie nín zài bǎi máng zhī zhōng chōuchū shíjiān gěi wǒmen xiě xìn. nín zài xìn zhōng tídào, nín shàng gè yuè yùdìng de chǎnpǐn dào mùqián hái méiyǒu shōudào, zhīqián de liǎng fēng xìnjiàn yě méiyǒu dédào huífù — Dear Ms Wang, Thank you for taking time out of your busy schedule to write to us. In your letter you mention that you have not yet received the products you ordered last month, and that your two earlier letters received no reply."
    ],
    [
     "经过调查，我们发现延迟是由于系统故障造成的。我们对这次的延迟表示抱歉，并对可能造成的不便表示遗憾。不过，没有及时回复您的信件是我们自己的错误，对此我们深表歉意。",
     "jīngguò diàochá, wǒmen fāxiàn yánchí shì yóuyú xìtǒng gùzhàng zàochéng de. wǒmen duì zhè cì de yánchí biǎoshì bàoqiàn, bìng duì kěnéng zàochéng de búbiàn biǎoshì yíhàn. búguò, méiyǒu jíshí huífù nín de xìnjiàn shì wǒmen zìjǐ de cuòwù, duì cǐ wǒmen shēn biǎo qiànyì — After an investigation we have found that the delay was caused by a system failure. We apologise for this delay and regret any inconvenience it may have caused. Not replying to your letters promptly, however, was our own mistake, and for this we sincerely apologise."
    ],
    [
     "您的产品将在明天发货。如果您不愿意继续等待，我们也可以把钱还给您。请您告诉我们您的决定，我们的工作人员会在三个工作日内联系您。感谢您的理解。",
     "nín de chǎnpǐn jiāng zài míngtiān fāhuò. rúguǒ nín bú yuànyì jìxù děngdài, wǒmen yě kěyǐ bǎ qián huán gěi nín. qǐng nín gàosu wǒmen nín de juédìng, wǒmen de gōngzuò rényuán huì zài sān gè gōngzuòrì nèi liánxì nín. gǎnxiè nín de lǐjiě — Your products will be dispatched tomorrow. If you do not wish to wait any longer, we can also return your money. Please let us know your decision, and our staff will contact you within three working days. Thank you for your understanding."
    ]
   ],
   "qs": [
    {
     "q": "For which failure does the company take full blame?",
     "a": [
      "not replying to her letters promptly",
      "not answering her letters",
      "failing to reply to the letters"
     ]
    },
    {
     "q": "What alternative to waiting is offered?",
     "a": [
      "her money back",
      "a refund",
      "returning the money"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You ordered products for your company, but they have not arrived and nobody has answered your letter. Write a formal complaint (120 to 180 characters): the facts, the consequence, your request and a deadline.",
   "sub": "Keeps 您 or 你们 and a neutral tone throughout; separates facts from consequences with 然而 or 因此; makes one clear request with a time limit; closes politely.",
   "use": [
    "产品",
    "发货",
    "回复",
    "工作日"
   ],
   "model": [
    "您好！我们公司上个月预订了你们的产品，而且我们已经付钱了。按照合同，你们应该在两个星期内发货。然而，到目前为止，我们还没有收到产品。我上个星期给你们写过信，也没有得到回复。这次延迟给我们的工作带来了很大的不便，因此我们不得不推迟其他任务。请你们在三个工作日内回复这封信，并告诉我们什么时候可以发货。如果你们不能尽快发货，我们希望你们把钱还给我们。谢谢您的帮助！",
    "Facts, consequence, request and deadline follow in that order; 然而 and 因此 carry the argument, so no angry words are needed."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Chains of cause: 导致, 造成, 引起, 以致于",
  "goal": "Explain how one event leads to another and assign responsibility precisely.",
  "can": [
   "Choose between 导致, 造成 and 引起 by the kind of result",
   "Trace a result back to its causes with 是…造成的 and 由于…而导致",
   "Show an extreme consequence with 以致于 and a reasoned one with 因此"
  ],
  "words": [
   [
    "导致",
    "to lead to, to result in",
    "v",
    "dǎozhì"
   ],
   [
    "造成",
    "to cause, to bring about (something bad)",
    "v",
    "zàochéng"
   ],
   [
    "引起",
    "to arouse, to give rise to",
    "v",
    "yǐnqǐ"
   ],
   [
    "以致于",
    "to such an extent that",
    "conj",
    "yǐzhì yú"
   ],
   [
    "因此",
    "therefore, as a consequence",
    "conj",
    "yīncǐ"
   ],
   [
    "物价上涨",
    "rising prices",
    "n",
    "wùjià shàngzhǎng"
   ],
   [
    "多方因素",
    "a range of factors",
    "n",
    "duōfāng yīnsù"
   ],
   [
    "光滑",
    "smooth, slippery",
    "adj",
    "guānghuá"
   ],
   [
    "车祸",
    "car accident",
    "n",
    "chēhuò"
   ],
   [
    "火山",
    "volcano",
    "n",
    "huǒshān"
   ],
   [
    "喷发",
    "to erupt",
    "v",
    "pēnfā"
   ],
   [
    "二氧化碳",
    "carbon dioxide",
    "n",
    "èryǎnghuàtàn"
   ],
   [
    "全球变暖",
    "global warming",
    "n",
    "quánqiú biànnuǎn"
   ],
   [
    "沉浸",
    "to be immersed",
    "v",
    "chénjìn"
   ],
   [
    "重大",
    "major, significant",
    "adj",
    "zhòngdà"
   ],
   [
    "审查",
    "to review, to examine",
    "v",
    "shěnchá"
   ]
  ],
  "grammar": {
   "title": "Verbs and connectors of causation",
   "summary": "是…造成的 looks back from a result to its causes: 物价上涨是多方因素造成的。 The rise in prices was caused by a range of factors.",
   "body": [
    "**导致** links two events and looks forward to the outcome, usually an unwelcome one: 在光滑的路上开车会**导致**车祸。 With **由于…而导致** the first cause is named too: 这个词指的是**由于**大气层里二氧化碳含量增多**而导致**全球变暖。",
    "**造成** takes the damage itself as its object: 火山突然喷发，**造成**了多人死亡。 In the frame **是…造成的** the result becomes the topic and the cause the news: 物价上涨**是**多方因素**造成的**。 Here the writer avoids blaming a single cause.",
    "**引起** names what sets something off, typically a reaction such as interest, attention or doubt: 咖啡不能**引起**我的兴趣。 As this example shows, the reaction need not be a bad one.",
    "**以致于** reports a consequence so strong that it surprises: 我的表兄弟太过沉浸于学业，**以致于**他的朋友们唤他作书虫。 It follows from the degree, here 太过.",
    "**因此** introduces a decision or conclusion that the writer stands behind: 测试延迟了两天，**因此**，我们需要重新安排发布日期。 Use 以致于 for what happened and 因此 for what follows logically."
   ],
   "ex": [
    [
     "物价上涨是多方因素造成的。",
     "wùjià shàngzhǎng shì duōfāng yīnsù zàochéng de — The rise in prices was caused by a range of factors."
    ],
    [
     "在光滑的路上开车会导致车祸。",
     "zài guānghuá de lùshang kāichē huì dǎozhì chēhuò — Driving on a slippery road can lead to a car accident."
    ],
    [
     "火山突然喷发，造成了多人死亡。",
     "huǒshān tūrán pēnfā, zàochéng le duō rén sǐwáng — The volcano erupted suddenly, killing many people."
    ],
    [
     "这个词指的是由于大气层里二氧化碳含量增多而导致全球变暖。",
     "zhège cí zhǐ de shì yóuyú dàqìcéng lǐ èryǎnghuàtàn hánliàng zēngduō ér dǎozhì quánqiú biànnuǎn — The term refers to global warming caused by the increasing amount of carbon dioxide in the atmosphere."
    ],
    [
     "我的表兄弟太过沉浸于学业，以致于他的朋友们唤他作书虫。",
     "wǒ de biǎoxiōngdì tài guò chénjìn yú xuéyè, yǐzhì yú tā de péngyoumen huàn tā zuò shūchóng — My cousin is so immersed in his studies that his friends call him a bookworm."
    ],
    [
     "测试延迟了两天，因此，我们需要重新安排发布日期。",
     "cèshì yánchí le liǎng tiān, yīncǐ, wǒmen xūyào chóngxīn ānpái fābù rìqī — Testing has been delayed by two days. As a consequence, we need to reschedule the release date."
    ]
   ],
   "drills": [
    [
     "Avoid blaming one cause: The rise in prices was caused by a range of factors. (use 是…造成的)",
     [
      "物价上涨是多方因素造成的。"
     ]
    ],
    [
     "Fill the gap with 导致 or 引起 and write the whole sentence: 在光滑的路上开车会___车祸。",
     [
      "在光滑的路上开车会导致车祸。"
     ]
    ],
    [
     "Fill the gap with 造成 or 引起 and write the whole sentence: 咖啡不能___我的兴趣。",
     [
      "咖啡不能引起我的兴趣。"
     ]
    ],
    [
     "Say in Mandarin Chinese: The volcano erupted suddenly, killing many people. (… 多人死亡)",
     [
      "火山突然喷发，造成了多人死亡。"
     ]
    ],
    [
     "Join with the connector for a surprising consequence: 我的表兄弟太过沉浸于学业 + 他的朋友们唤他作书虫",
     [
      "我的表兄弟太过沉浸于学业，以致于他的朋友们唤他作书虫。"
     ]
    ],
    [
     "State the logical consequence: Testing has been delayed by two days. As a consequence, we need to reschedule the release date. (… 重新安排发布日期)",
     [
      "测试延迟了两天，因此，我们需要重新安排发布日期。"
     ]
    ]
   ],
   "mistake": [
    "物价上涨造成的是多方因素。",
    "物价上涨是多方因素造成的。",
    "In this frame the cause stands between 是 and 造成的; the wrong order makes the factors the result."
   ]
  },
  "dialogue": {
   "title": "故障的原因",
   "lines": [
    [
     "A",
     "这次的故障究竟是什么引起的？",
     "zhè cì de gùzhàng jiūjìng shì shénme yǐnqǐ de? — What exactly caused this failure?"
    ],
    [
     "B",
     "我们发现，它是多方因素造成的。",
     "wǒmen fāxiàn, tā shì duōfāng yīnsù zàochéng de — We've found that it was caused by a range of factors."
    ],
    [
     "A",
     "请具体说一下。",
     "qǐng jùtǐ shuō yíxià — Please be specific."
    ],
    [
     "B",
     "首先，测试的时间不够，导致一个重大错误没有被发现。其次，系统太复杂，以致于我们花了五个小时才找到原因。",
     "shǒuxiān, cèshì de shíjiān bú gòu, dǎozhì yí gè zhòngdà cuòwù méiyǒu bèi fāxiàn. qícì, xìtǒng tài fùzá, yǐzhì yú wǒmen huā le wǔ gè xiǎoshí cái zhǎodào yuányīn — First, there wasn't enough time for testing, so that a major error went undetected. Second, the system is so complex that it took us five hours to find the cause."
    ],
    [
     "A",
     "对用户造成了什么影响？",
     "duì yònghù zàochéng le shénme yǐngxiǎng? — What effect did it have on users?"
    ],
    [
     "B",
     "很多人不能上网购买产品，这也引起了不少人的怀疑。",
     "hěn duō rén bù néng shàngwǎng gòumǎi chǎnpǐn, zhè yě yǐnqǐ le bù shǎo rén de huáiyí — Many people couldn't buy products online, and that also aroused doubts in quite a few of them."
    ],
    [
     "A",
     "那么，只纠正这个错误是不够的。",
     "nàme, zhǐ jiūzhèng zhège cuòwù shì bú gòu de — Then just correcting this error is not enough."
    ],
    [
     "B",
     "我同意，因此，建议重新审查所有工作。",
     "wǒ tóngyì, yīncǐ, jiànyì chóngxīn shěnchá suǒyǒu gōngzuò — I agree. I therefore recommend that all the work be reviewed again."
    ]
   ],
   "qs": [
    {
     "q": "Why did the major error go undetected?",
     "a": [
      "there wasn't enough testing time",
      "testing time was too short",
      "not enough time for testing"
     ]
    },
    {
     "q": "What does B recommend?",
     "a": [
      "reviewing all the work again",
      "that all work be reviewed",
      "a review of all the work"
     ]
    }
   ]
  },
  "text": {
   "title": "一次小事故",
   "kind": "Article",
   "paras": [
    [
     "星期一早上，一辆卡车在光滑的路上失去了控制，撞上了路边的红绿灯。没有人受伤，然而这次小事故却引起了一系列问题。",
     "xīngqīyī zǎoshang, yí liàng kǎchē zài guānghuá de lùshang shīqù le kòngzhì, zhuàngshàng le lùbiān de hónglǜdēng. méiyǒu rén shòushāng, rán'ér zhè cì xiǎo shìgù què yǐnqǐ le yí xìliè wèntí — On Monday morning a lorry lost control on a slippery road and crashed into the traffic lights at the roadside. Nobody was hurt, yet this small accident gave rise to a whole series of problems."
    ],
    [
     "红绿灯坏了，造成了严重的交通拥堵。很多护士和医生不能按时到医院，导致一些手术不得不推迟。与此同时，网络上的消息越来越夸张，以致于有人以为全城的道路都关闭了。",
     "hónglǜdēng huài le, zàochéng le yánzhòng de jiāotōng yōngdǔ. hěn duō hùshi hé yīshēng bù néng ànshí dào yīyuàn, dǎozhì yìxiē shǒushù bùdébù tuīchí. yǔ cǐ tóngshí, wǎngluò shàng de xiāoxi yuèláiyuè kuāzhāng, yǐzhì yú yǒu rén yǐwéi quán chéng de dàolù dōu guānbì le — The broken traffic lights caused serious traffic jams. Many nurses and doctors could not get to the hospital on time, so that some operations had to be postponed. Meanwhile the news online grew more and more exaggerated, to the point that some people thought every road in the city was closed."
    ],
    [
     "那么，这究竟是谁的错？司机说，是因为路太光滑；警察说，是因为卡车的速度太快。其实，这样的事故往往是多方因素造成的。如果我们只责备一个人，就不能从错误中学习。因此，专家建议重新审查整个交通系统，而不是只寻找一个有罪的人。",
     "nàme, zhè jiūjìng shì shéi de cuò? sījī shuō, shì yīnwèi lù tài guānghuá; jǐngchá shuō, shì yīnwèi kǎchē de sùdù tài kuài. qíshí, zhèyàng de shìgù wǎngwǎng shì duōfāng yīnsù zàochéng de. rúguǒ wǒmen zhǐ zébèi yí gè rén, jiù bù néng cóng cuòwù zhōng xuéxí. yīncǐ, zhuānjiā jiànyì chóngxīn shěnchá zhěnggè jiāotōng xìtǒng, ér bú shì zhǐ xúnzhǎo yí gè yǒuzuì de rén — So whose fault was it? The driver says the road was too slippery; the police say the lorry was going too fast. In fact, accidents like this are often caused by a range of factors. If we blame only one person, we cannot learn from the mistakes. Experts therefore recommend reviewing the whole traffic system again rather than just looking for one guilty person."
    ]
   ],
   "qs": [
    {
     "q": "Why were some operations postponed?",
     "a": [
      "nurses and doctors couldn't get to the hospital on time",
      "staff were stuck in traffic",
      "doctors and nurses were late because of traffic jams"
     ]
    },
    {
     "q": "What does the writer warn against?",
     "a": [
      "blaming only one person",
      "looking for one guilty person",
      "blaming a single person"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Defining and summing up: 所谓, 指的是, 意味着, 总之",
  "goal": "Define a disputed term, draw out what it implies and sum up an argument fairly.",
  "can": [
   "Define with 指的是 and question a label with 所谓",
   "Draw out an implication with 意味着",
   "Rephrase with 也就是说 and sum up with 总之"
  ],
  "words": [
   [
    "所谓",
    "what is called; so-called",
    "adj",
    "suǒwèi"
   ],
   [
    "指的是",
    "to refer to",
    "phrase",
    "zhǐ de shì"
   ],
   [
    "意味着",
    "to mean, to imply",
    "v",
    "yìwèizhe"
   ],
   [
    "总之",
    "in short, in conclusion",
    "conj",
    "zǒngzhī"
   ],
   [
    "也就是说",
    "that is to say, in other words",
    "phrase",
    "yě jiùshì shuō"
   ],
   [
    "仅仅",
    "only, merely",
    "adv",
    "jǐnjǐn"
   ],
   [
    "情感",
    "emotion, feeling",
    "n",
    "qínggǎn"
   ],
   [
    "艺术",
    "art",
    "n",
    "yìshù"
   ],
   [
    "理念",
    "idea, concept",
    "n",
    "lǐniàn"
   ],
   [
    "下定义",
    "to define, to give a definition",
    "v",
    "xià dìngyì"
   ],
   [
    "渠道",
    "channel",
    "n",
    "qúdào"
   ],
   [
    "诊断",
    "to diagnose; diagnosis",
    "v",
    "zhěnduàn"
   ],
   [
    "患有",
    "to suffer from",
    "v",
    "huànyǒu"
   ],
   [
    "具体",
    "concrete, specific",
    "adj",
    "jùtǐ"
   ],
   [
    "口音",
    "accent",
    "n",
    "kǒuyīn"
   ],
   [
    "基础",
    "basis, foundation (以…为基础: based on …)",
    "n",
    "jīchǔ"
   ],
   [
    "此外",
    "in addition",
    "conj",
    "cǐwài"
   ]
  ],
  "grammar": {
   "title": "Definition, implication and summary",
   "summary": "所谓 takes up a term in order to examine it: 所谓爱，并不仅仅是一种情感，也是一种艺术。 What we call love is not merely an emotion, but also an art.",
   "body": [
    "**所谓** picks up a word that people use and announces that you will say what it really amounts to: **所谓**爱，并**不仅仅**是一种情感，也是一种艺术。 With 的 before a noun, **所谓的**先进国家 (“the so-called advanced countries”), the writer keeps a distance from the label.",
    "**指的是** gives a neutral definition: 这个词**指的是**由于大气层里二氧化碳含量增多而导致全球变暖。 It answers the question 你指的是哪个？",
    "**意味着** goes one step further. It states what follows if the word or idea is accepted: “网络成瘾症”这个理念将**意味着**“网络”是一种可以下定义的活动。 A critic can then attack that consequence.",
    "A definition can be slipped into the middle of a sentence with **也就是**: 中文的标准语，**也就是**人们常说的普通话，**以**北京口音**为基础**。 **也就是说** rephrases a whole statement.",
    "**总之** closes the discussion and reduces it to one point: **总之**，下一步是要决定我们下一步应该做什么。 A fair summary adds no new argument."
   ],
   "ex": [
    [
     "所谓爱，并不仅仅是一种情感，也是一种艺术。",
     "suǒwèi ài, bìng bù jǐnjǐn shì yì zhǒng qínggǎn, yě shì yì zhǒng yìshù — What we call love is not merely an emotion, but also an art."
    ],
    [
     "“网络成瘾症”这个理念将意味着“网络”是一种可以下定义的活动。",
     "“wǎngluò chéngyǐnzhèng” zhège lǐniàn jiāng yìwèizhe “wǎngluò” shì yì zhǒng kěyǐ xià dìngyì de huódòng — The concept of “internet addiction” would imply that “the internet” is an activity that can be defined."
    ],
    [
     "网络是一个沟通的渠道，而不是物质或具体的活动。",
     "wǎngluò shì yí gè gōutōng de qúdào, ér bú shì wùzhì huò jùtǐ de huódòng — The internet is a channel of communication, not a substance or a specific activity."
    ],
    [
     "中文的标准语，也就是人们常说的普通话，以北京口音为基础。",
     "Zhōngwén de biāozhǔnyǔ, yě jiùshì rénmen cháng shuō de Pǔtōnghuà, yǐ Běijīng kǒuyīn wéi jīchǔ — Standard Chinese, commonly referred to as Putonghua, is based on the Beijing accent."
    ],
    [
     "被诊断患有“网络成瘾症”的人差不多总是也有其他的困难。",
     "bèi zhěnduàn huàn yǒu “wǎngluò chéngyǐnzhèng” de rén chàbuduō zǒngshì yě yǒu qítā de kùnnan — People diagnosed with “internet addiction” nearly always have other difficulties as well."
    ],
    [
     "总之，下一步是要决定我们下一步应该做什么。",
     "zǒngzhī, xià yí bù shì yào juédìng wǒmen xià yí bù yīnggāi zuò shénme — In conclusion, the next step is to decide what our next step should be."
    ]
   ],
   "drills": [
    [
     "Examine a term: What we call love is not merely an emotion, but also an art. (use 所谓, 并不仅仅, 也)",
     [
      "所谓爱，并不仅仅是一种情感，也是一种艺术。"
     ]
    ],
    [
     "Ask a friend: Which one are you referring to?",
     [
      "你指的是哪个？"
     ]
    ],
    [
     "Draw out an implication, to a friend: Does that mean you won't come? (这是不是 …; end with 了)",
     [
      "这是不是意味着你不会来了？"
     ]
    ],
    [
     "Contrast two definitions: The internet is a channel of communication, not a substance or a specific activity. (use 沟通的 and 而不是)",
     [
      "网络是一个沟通的渠道，而不是物质或具体的活动。"
     ]
    ],
    [
     "Define inside a sentence: Standard Chinese, commonly referred to as Putonghua, is based on the Beijing accent. (中文的标准语，…)",
     [
      "中文的标准语，也就是人们常说的普通话，以北京口音为基础。"
     ]
    ],
    [
     "Sum up: In conclusion, the next step is to decide what our next step should be. (下一步是要决定 …)",
     [
      "总之，下一步是要决定我们下一步应该做什么。"
     ]
    ]
   ],
   "mistake": [
    "中文的标准语以北京口音基础。",
    "中文的标准语以北京口音为基础。",
    "以…为… needs both parts: 以 before the thing used, 为 before what it serves as."
   ]
  },
  "dialogue": {
   "title": "你指的是哪个？",
   "lines": [
    [
     "A",
     "我觉得“网络成瘾症”这个理念有问题。",
     "wǒ juéde “wǎngluò chéngyǐnzhèng” zhège lǐniàn yǒu wèntí — I think there's a problem with the concept of “internet addiction”."
    ],
    [
     "B",
     "你指的是诊断的方法，还是这个词？",
     "nǐ zhǐ de shì zhěnduàn de fāngfǎ, háishi zhège cí? — Do you mean the way it's diagnosed, or the term?"
    ],
    [
     "A",
     "这个词。网络是一个沟通的渠道，而不是物质或具体的活动。",
     "zhège cí. wǎngluò shì yí gè gōutōng de qúdào, ér bú shì wùzhì huò jùtǐ de huódòng — The term. The internet is a channel of communication, not a substance or a specific activity."
    ],
    [
     "B",
     "这是不是意味着你认为没有人会上网过度？",
     "zhè shì bu shì yìwèizhe nǐ rènwéi méiyǒu rén huì shàngwǎng guòdù? — Does that mean you think nobody goes online excessively?"
    ],
    [
     "A",
     "并非如此。有人每天上网十几个小时，这是事实。",
     "bìngfēi rúcǐ. yǒu rén měi tiān shàngwǎng shí jǐ gè xiǎoshí, zhè shì shìshí — Not at all. Some people are online for more than ten hours a day; that's a fact."
    ],
    [
     "B",
     "也就是说，你不否认问题，只是不同意它的名字？",
     "yě jiùshì shuō, nǐ bù fǒurèn wèntí, zhǐshì bù tóngyì tā de míngzi? — In other words, you don't deny the problem, you just don't agree with its name?"
    ],
    [
     "A",
     "对。一个人玩游戏和一个人写信，并不是同样的活动。",
     "duì. yí gè rén wán yóuxì hé yí gè rén xiě xìn, bìng bú shì tóngyàng de huódòng — Right. One person playing games and another writing letters are not doing the same activity."
    ],
    [
     "B",
     "总之，我们应该先下定义，然后再讨论。",
     "zǒngzhī, wǒmen yīnggāi xiān xià dìngyì, ránhòu zài tǎolùn — In short, we should define it first and then discuss it."
    ]
   ],
   "qs": [
    {
     "q": "What does A object to: the problem or its name?",
     "a": [
      "its name",
      "the name",
      "the term"
     ]
    },
    {
     "q": "What should come before the discussion, according to B?",
     "a": [
      "a definition",
      "defining it",
      "defining the term"
     ]
    }
   ]
  },
  "text": {
   "title": "所谓“网络成瘾症”",
   "kind": "Article",
   "paras": [
    [
     "所谓“网络成瘾症”，一般指的是一个人不能控制自己上网的时间。这个理念看上去很清楚，可实际上并非如此。",
     "suǒwèi “wǎngluò chéngyǐnzhèng”, yìbān zhǐ de shì yí gè rén bù néng kòngzhì zìjǐ shàngwǎng de shíjiān. zhège lǐniàn kàn shàngqù hěn qīngchu, kě shíjìshang bìngfēi rúcǐ — What is called “internet addiction” generally refers to a person being unable to control the time they spend online. The concept looks clear, but actually it is not."
    ],
    [
     "首先，“网络成瘾症”这个理念将意味着“网络”是一种可以下定义的活动。然而，网络是一个沟通的渠道，而不是物质或具体的活动。有人在网上工作，有人在网上学习，也有人在网上跟家人联系。也就是说，同一个词指的是完全不同的活动。",
     "shǒuxiān, “wǎngluò chéngyǐnzhèng” zhège lǐniàn jiāng yìwèizhe “wǎngluò” shì yì zhǒng kěyǐ xià dìngyì de huódòng. rán'ér, wǎngluò shì yí gè gōutōng de qúdào, ér bú shì wùzhì huò jùtǐ de huódòng. yǒu rén zài wǎngshàng gōngzuò, yǒu rén zài wǎngshàng xuéxí, yě yǒu rén zài wǎngshàng gēn jiārén liánxì. yě jiùshì shuō, tóng yí gè cí zhǐ de shì wánquán bùtóng de huódòng — First, the concept of “internet addiction” would imply that “the internet” is an activity that can be defined. However, the internet is a channel of communication, not a substance or a specific activity. Some people work online, some study online, and others keep in touch with their families online. That is to say, one and the same term refers to completely different activities."
    ],
    [
     "此外，被诊断患有“网络成瘾症”的人差不多总是也有其他的困难。这意味着，上网过度有时可能是结果，而不是原因。总之，批评这个理念的人并不否认问题的存在，他们怀疑的仅仅是这个名字是否可靠。",
     "cǐwài, bèi zhěnduàn huàn yǒu “wǎngluò chéngyǐnzhèng” de rén chàbuduō zǒngshì yě yǒu qítā de kùnnan. zhè yìwèizhe, shàngwǎng guòdù yǒushí kěnéng shì jiéguǒ, ér bú shì yuányīn. zǒngzhī, pīpíng zhège lǐniàn de rén bìng bù fǒurèn wèntí de cúnzài, tāmen huáiyí de jǐnjǐn shì zhège míngzi shìfǒu kěkào — In addition, people diagnosed with “internet addiction” nearly always have other difficulties as well. This means that excessive internet use may sometimes be a result rather than a cause. In short, those who criticise the concept do not deny that the problem exists; what they doubt is only whether the name is reliable."
    ]
   ],
   "qs": [
    {
     "q": "Why does the term cover too much, according to the text?",
     "a": [
      "it refers to completely different activities",
      "people do different things online",
      "the internet is a channel, not an activity"
     ]
    },
    {
     "q": "What might excessive internet use be, instead of a cause?",
     "a": [
      "a result",
      "a result of other difficulties",
      "an effect"
     ]
    }
   ]
  }
 }
]);
