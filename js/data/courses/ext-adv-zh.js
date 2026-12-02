import { advBlock } from './_adv.js';

// Mandarin Chinese B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ZH = advBlock('zh', 32, [
 {
  "level": "B1",
  "title": "Reporting beliefs and speech",
  "goal": "Report another person’s words and distinguish a belief from a fact.",
  "can": [
   "Use 说 followed by a complete reported statement.",
   "Use 以为 and 认为 to attribute beliefs.",
   "Follow the scope of 不觉得 in a report."
  ],
  "words": [
   [
    "以为",
    "to have thought; to be under the impression",
    "v",
    "yǐwéi"
   ],
   [
    "赢",
    "to win",
    "v",
    "yíng"
   ],
   [
    "觉得",
    "to feel; to think",
    "v",
    "juéde"
   ],
   [
    "认为",
    "to consider; to believe",
    "v",
    "rènwéi"
   ],
   [
    "想象",
    "to imagine",
    "v",
    "xiǎngxiàng"
   ],
   [
    "学车",
    "to learn to drive",
    "phrase",
    "xué chē"
   ],
   [
    "有机",
    "organic",
    "adj",
    "yǒujī"
   ],
   [
    "食物",
    "food",
    "n",
    "shíwù"
   ],
   [
    "健康",
    "health",
    "n",
    "jiànkāng"
   ],
   [
    "污染",
    "pollution",
    "n",
    "wūrǎn"
   ],
   [
    "损害",
    "harm; damage",
    "n",
    "sǔnhài"
   ]
  ],
  "grammar": {
   "title": "Reporting beliefs and speech",
   "summary": "他说他赢了。 means “He says he has won.” and illustrates how to report another person’s words and distinguish a belief from a fact.",
   "body": [
    "In **他说他赢了。**, the words after **说** form the reported statement: he has won. There is no extra word corresponding to English “that.” Keep track of who each pronoun refers to; the sentence by itself does not identify the man by name.",
    "Compare **湯姆說他會等。** with **我以为你知道。** The first reports what Tom said; the second presents the speaker’s previous impression. In this example **以为** leaves room for that impression to have been wrong. Neither reporting verb changes its form to match an English past tense; WALS documents no person marking on Mandarin verbs and no past tense.",
    "A report can contain another judgment. In **汤姆和玛丽说他们不觉得约翰会害怕做那件事。**, the speakers report their own lack of belief that John will be afraid. **不觉得** belongs inside their reported view; it does not say that Tom and Mary said nothing.",
    "In **一些人只买有机的食物，他们认为这样可以使他们的健康不受污染的损害。**, **认为** attributes the health claim to the buyers. Reporting a claim is different from endorsing it. **我从来没有想象到汤姆和玛丽对学车有兴趣。** similarly identifies whose expectation is being described."
   ],
   "ex": [
    [
     "他说他赢了。",
     "Tā shuō tā yíng le. — He says he has won."
    ],
    [
     "湯姆說他會等。",
     "Tāngmǔ shuō tā huì děng. — Tom said he would wait."
    ],
    [
     "我以为你知道。",
     "Wǒ yǐwéi nǐ zhīdào. — I thought you knew."
    ],
    [
     "汤姆和玛丽说他们不觉得约翰会害怕做那件事。",
     "Tāngmǔ hé Mǎlì shuō tāmen bù juéde Yuēhàn huì hàipà zuò nà jiàn shì. — Tom and Mary said they did not think John would be afraid to do that."
    ],
    [
     "一些人只买有机的食物，他们认为这样可以使他们的健康不受污染的损害。",
     "Yìxiē rén zhǐ mǎi yǒujī de shíwù, tāmen rènwéi zhèyàng kěyǐ shǐ tāmen de jiànkāng bú shòu wūrǎn de sǔnhài. — Some people buy only organic food; they think this can protect their health from harm caused by pollution."
    ],
    [
     "我从来没有想象到汤姆和玛丽对学车有兴趣。",
     "Wǒ cónglái méiyǒu xiǎngxiàng dào Tāngmǔ hé Mǎlì duì xué chē yǒu xìngqù. — I never imagined that Tom and Mary were interested in learning to drive."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: He says he has won.",
     [
      "他说他赢了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Tom said he would wait.",
     [
      "湯姆說他會等。"
     ]
    ],
    [
     "Say in Mandarin Chinese: I thought you knew.",
     [
      "我以为你知道。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Tom and Mary said they did not think John would be afraid to do that.",
     [
      "汤姆和玛丽说他们不觉得约翰会害怕做那件事。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Some people buy only organic food; they think this can protect their health from harm caused by pollution.",
     [
      "一些人只买有机的食物，他们认为这样可以使他们的健康不受污染的损害。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reporting beliefs and speech: a conversation",
   "lines": [
    [
     "A",
     "汤姆和玛丽对学车有兴趣。",
     "Tāngmǔ hé Mǎlì duì xué chē yǒu xìngqù. — Tom and Mary are interested in learning to drive."
    ],
    [
     "B",
     "我从来没有想象到汤姆和玛丽对学车有兴趣。",
     "Wǒ cónglái méiyǒu xiǎngxiàng dào Tāngmǔ hé Mǎlì duì xué chē yǒu xìngqù. — I never imagined that Tom and Mary were interested in learning to drive."
    ],
    [
     "A",
     "我以为你知道。",
     "Wǒ yǐwéi nǐ zhīdào. — I thought you knew."
    ],
    [
     "B",
     "他们说他们会学车。",
     "Tāmen shuō tāmen huì xué chē. — They said they would learn to drive."
    ],
    [
     "A",
     "约翰会害怕做那件事吗？",
     "Yuēhàn huì hàipà zuò nà jiàn shì ma? — Will John be afraid to do that?"
    ],
    [
     "B",
     "汤姆和玛丽说他们不觉得约翰会害怕做那件事。",
     "Tāngmǔ hé Mǎlì shuō tāmen bù juéde Yuēhàn huì hàipà zuò nà jiàn shì. — Tom and Mary said they did not think John would be afraid to do that."
    ]
   ],
   "qs": [
    {
     "q": "Whose possible fear is discussed?",
     "a": [
      "John’s."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word account of a conversation about learning to drive and buying food. Separate what people said from what you previously believed. Use the supplied vocabulary; the model is a shorter structural guide.",
   "sub": "Include a speech report, a previous impression, and an attributed opinion. Make the people referred to by pronouns clear.",
   "use": [
    "以为",
    "认为"
   ],
   "model": [
    "我从来没有想象到汤姆和玛丽对学车有兴趣。我以为你知道。汤姆和玛丽说他们不觉得约翰会害怕做那件事。一些人只买有机的食物，他们认为这样可以使他们的健康不受污染的损害。",
    "The model distinguishes the narrator’s expectation, a mistaken impression, and other people’s stated beliefs."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Identifying people and things",
  "goal": "Identify a person, object, or place through a clause placed before its noun.",
  "can": [
   "Use clause + 的 + noun to identify a referent.",
   "Interpret relative clauses with an expressed subject.",
   "Locate the head noun after a long modifier."
  ],
  "words": [
   [
    "面包房",
    "bakery",
    "n",
    "miànbāofáng"
   ],
   [
    "姑娘",
    "young woman",
    "n",
    "gūniang"
   ],
   [
    "可爱",
    "cute; lovable",
    "adj",
    "kě’ài"
   ],
   [
    "收到",
    "to receive",
    "v",
    "shōudào"
   ],
   [
    "寄给",
    "to send to",
    "v",
    "jì gěi"
   ],
   [
    "包裹",
    "parcel",
    "n",
    "bāoguǒ"
   ],
   [
    "喂",
    "to feed",
    "v",
    "wèi"
   ],
   [
    "仔細",
    "carefully",
    "adv",
    "zǐxì"
   ],
   [
    "搜尋",
    "to search",
    "v",
    "sōuxún"
   ],
   [
    "藏身",
    "to hide oneself",
    "v",
    "cángshēn"
   ],
   [
    "灌木叢",
    "bushes; thicket",
    "n",
    "guànmùcóng"
   ]
  ],
  "grammar": {
   "title": "Identifying people and things",
   "summary": "这是昨天来的那个女孩。 means “This is the girl who came yesterday.” and illustrates how to identify a person, object, or place through a clause placed before its noun.",
   "body": [
    "Start at the noun and read back to its identifying clause. In **这是昨天来的那个女孩。**, **昨天来的** identifies which girl. The clause comes before the noun, as the WALS Relative clause–Noun feature states.",
    "The person described may be the understood subject of the identifying action. In **在面包房工作的姑娘很可爱。**, the girl works at the bakery. In **她是喂我們的狗的人。**, the person feeds our dog. The second sentence contains two instances of **的**: one links “our” to “dog,” and the other closes the clause describing the person.",
    "A relative clause can include its own subject. In **汤姆收到我们寄给他的包裹吗？**, **我们** are the senders and **他** is the recipient. **包裹** is the object being identified. Do not mistake the nearest pronoun for the head noun.",
    "Long modifiers still precede the noun. In **仔細搜尋敵人可能藏身的灌木叢。**, the hiding clause identifies the bushes. In **自己可以做的事情，他不喜欢去麻烦别人。**, the whole noun phrase is placed first as the topic; the following clause comments on it."
   ],
   "ex": [
    [
     "这是昨天来的那个女孩。",
     "Zhè shì zuótiān lái de nà ge nǚhái. — This is the girl who came yesterday."
    ],
    [
     "在面包房工作的姑娘很可爱。",
     "Zài miànbāofáng gōngzuò de gūniang hěn kě’ài. — The girl who works at the bakery is cute."
    ],
    [
     "汤姆收到我们寄给他的包裹吗？",
     "Tāngmǔ shōudào wǒmen jì gěi tā de bāoguǒ ma? — Did Tom receive the package we sent him?"
    ],
    [
     "她是喂我們的狗的人。",
     "Tā shì wèi wǒmen de gǒu de rén. — She is the person who feeds our dog."
    ],
    [
     "自己可以做的事情，他不喜欢去麻烦别人。",
     "Zìjǐ kěyǐ zuò de shìqing, tā bù xǐhuan qù máfan biérén. — For things he can do himself, he does not like to bother other people."
    ],
    [
     "仔細搜尋敵人可能藏身的灌木叢。",
     "Zǐxì sōuxún dírén kěnéng cángshēn de guànmùcóng. — Search carefully through the bushes where the enemy may be hiding."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: This is the girl who came yesterday.",
     [
      "这是昨天来的那个女孩。"
     ]
    ],
    [
     "Say in Mandarin Chinese: The girl who works at the bakery is cute.",
     [
      "在面包房工作的姑娘很可爱。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Did Tom receive the package we sent him?",
     [
      "汤姆收到我们寄给他的包裹吗？"
     ]
    ],
    [
     "Say in Mandarin Chinese: She is the person who feeds our dog.",
     [
      "她是喂我們的狗的人。"
     ]
    ],
    [
     "Say in Mandarin Chinese: For things he can do himself, he does not like to bother other people.",
     [
      "自己可以做的事情，他不喜欢去麻烦别人。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Identifying people and things: a conversation",
   "lines": [
    [
     "A",
     "这是昨天来的那个女孩。",
     "Zhè shì zuótiān lái de nà ge nǚhái. — This is the girl who came yesterday."
    ],
    [
     "B",
     "在面包房工作的姑娘？",
     "Zài miànbāofáng gōngzuò de gūniang? — The girl who works at the bakery?"
    ],
    [
     "A",
     "她是喂我们的狗的人。",
     "Tā shì wèi wǒmen de gǒu de rén. — She is the person who feeds our dog."
    ],
    [
     "B",
     "汤姆收到我们寄给他的包裹吗？",
     "Tāngmǔ shōudào wǒmen jì gěi tā de bāoguǒ ma? — Did Tom receive the package we sent him?"
    ],
    [
     "A",
     "汤姆说他收到了。",
     "Tāngmǔ shuō tā shōudào le. — Tom says he received it."
    ],
    [
     "B",
     "我以为你知道。",
     "Wǒ yǐwéi nǐ zhīdào. — I thought you knew."
    ]
   ],
   "qs": [
    {
     "q": "How is the girl identified besides her bakery work?",
     "a": [
      "She feeds their dog."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Wishes and unreal alternatives",
  "goal": "Express an unreal wish and reason about an alternative to what happened.",
  "can": [
   "Use 但願 to state a wish.",
   "Use 要是…就好了 for an unreal desired situation.",
   "Interpret 早已 in an alternative past scenario."
  ],
  "words": [
   [
    "但願",
    "if only; I wish",
    "adv",
    "dànyuàn"
   ],
   [
    "要是",
    "if; supposing",
    "conj",
    "yàoshi"
   ],
   [
    "就好了",
    "then it would be good",
    "phrase",
    "jiù hǎo le"
   ],
   [
    "该多好",
    "how good it would be",
    "phrase",
    "gāi duō hǎo"
   ],
   [
    "打嗝",
    "to hiccup",
    "v",
    "dǎgé"
   ],
   [
    "抱怨",
    "to complain",
    "v",
    "bàoyuàn"
   ],
   [
    "练习",
    "to practice",
    "v",
    "liànxí"
   ],
   [
    "早已",
    "already; long since",
    "adv",
    "zǎoyǐ"
   ],
   [
    "不必",
    "need not",
    "phrase",
    "bú bì"
   ],
   [
    "拉丁文",
    "Latin",
    "n",
    "Lādīngwén"
   ],
   [
    "罗马人",
    "Romans",
    "n",
    "Luómǎrén"
   ],
   [
    "征服",
    "to conquer",
    "v",
    "zhēngfú"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal alternatives",
   "summary": "但願我可以幫助你。 means “I wish I could help you.” and illustrates how to express an unreal wish and reason about an alternative to what happened.",
   "body": [
    "**但願我可以幫助你。** presents helping as a wish, not a promise. **但願** introduces the desired situation. Likewise, **我希望我能停止打嗝。** expresses a desired ability without claiming that the hiccups have stopped.",
    "In **我要是會說英語就好了。**, the speaker imagines a desirable ability they do not present as real. The enclosing pattern **要是…就好了** makes this an “if only” wish. **要是雨停了该多好！** uses **该多好** to evaluate a desired change.",
    "The basketball example, **如果你把你抱怨的时间用在练习篮球上，你或许早已不必抱怨。**, imagines a different use of time and a different result by now. **早已** supplies the “already by now” perspective, while **或许** makes the result tentative. The sentence does not use an English-style past-perfect verb ending.",
    "In **如果他们必须先学拉丁文的话，是没有时间让罗马人征服世界的对吧。**, the Latin requirement is an imagined obstacle in a historical scenario. Its unreal reading comes from the situation and the consequence, not from a special conjugation. This fits WALS’s documentation of no past tense and no person marking on verbs."
   ],
   "ex": [
    [
     "但願我可以幫助你。",
     "Dànyuàn wǒ kěyǐ bāngzhù nǐ. — I wish I could help you."
    ],
    [
     "我要是會說英語就好了。",
     "Wǒ yàoshi huì shuō Yīngyǔ jiù hǎo le. — If only I could speak English!"
    ],
    [
     "要是雨停了该多好！",
     "Yàoshi yǔ tíng le gāi duō hǎo! — If only the rain would stop!"
    ],
    [
     "我希望我能停止打嗝。",
     "Wǒ xīwàng wǒ néng tíngzhǐ dǎgé. — I wish I could stop hiccuping."
    ],
    [
     "如果你把你抱怨的时间用在练习篮球上，你或许早已不必抱怨。",
     "Rúguǒ nǐ bǎ nǐ bàoyuàn de shíjiān yòng zài liànxí lánqiú shàng, nǐ huòxǔ zǎoyǐ bú bì bàoyuàn. — If you had used your complaining time to practice basketball, perhaps you would already have no need to complain."
    ],
    [
     "如果他们必须先学拉丁文的话，是没有时间让罗马人征服世界的对吧。",
     "Rúguǒ tāmen bìxū xiān xué Lādīngwén de huà, shì méiyǒu shíjiān ràng Luómǎrén zhēngfú shìjiè de duì ba. — If they had had to learn Latin first, the Romans would not have had time to conquer the world, right?"
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: I wish I could help you.",
     [
      "但願我可以幫助你。"
     ]
    ],
    [
     "Say in Mandarin Chinese: If only I could speak English!",
     [
      "我要是會說英語就好了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: If only the rain would stop!",
     [
      "要是雨停了该多好！"
     ]
    ],
    [
     "Say in Mandarin Chinese: I wish I could stop hiccuping.",
     [
      "我希望我能停止打嗝。"
     ]
    ],
    [
     "Say in Mandarin Chinese: If you had used your complaining time to practice basketball, perhaps you would already have no need to complain.",
     [
      "如果你把你抱怨的时间用在练习篮球上，你或许早已不必抱怨。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wishes and unreal alternatives: a conversation",
   "lines": [
    [
     "A",
     "我想练习篮球。",
     "Wǒ xiǎng liànxí lánqiú. — I want to practice basketball."
    ],
    [
     "B",
     "要是雨停了该多好！",
     "Yàoshi yǔ tíng le gāi duō hǎo! — If only the rain would stop!"
    ],
    [
     "A",
     "但願我可以幫助你。",
     "Dànyuàn wǒ kěyǐ bāngzhù nǐ. — I wish I could help you."
    ],
    [
     "B",
     "我希望我能停止打嗝。",
     "Wǒ xīwàng wǒ néng tíngzhǐ dǎgé. — I wish I could stop hiccuping."
    ],
    [
     "A",
     "你想抱怨嗎？",
     "Nǐ xiǎng bàoyuàn ma? — Do you want to complain?"
    ],
    [
     "B",
     "我不想抱怨。我想练习。",
     "Wǒ bù xiǎng bàoyuàn. Wǒ xiǎng liànxí. — I do not want to complain. I want to practice."
    ]
   ],
   "qs": [
    {
     "q": "What two obstacles does B wish would end?",
     "a": [
      "The rain and the hiccups."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words about frustrated plans for sports or language practice. State two wishes, explain what you could have done differently, and imagine the resulting improvement. The model provides a shorter example.",
   "sub": "Distinguish a wish from a prediction and make the imagined alternative clear.",
   "use": [
    "抱怨",
    "练习"
   ],
   "model": [
    "要是雨停了该多好！我希望我能停止打嗝。但願你可以跟我們一起來。我想练习篮球，不想抱怨。如果你把你抱怨的时间用在练习篮球上，你或许早已不必抱怨。我希望我能用抱怨的时间练习篮球。",
    "The model moves from wishes to an imagined alternative and keeps its consequence tentative."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Turning processes into topics",
  "goal": "Discuss processes as abstract topics and unpack dense noun phrases.",
  "can": [
   "Use 改变 as the topic of a statement.",
   "Interpret process nouns in 农业的发展 and 人口的增长.",
   "Unpack 化学品的排放 into an event and its substance."
  ],
  "words": [
   [
    "改变",
    "change",
    "n",
    "gǎibiàn"
   ],
   [
    "蕴含",
    "to contain implicitly",
    "v",
    "yùnhán"
   ],
   [
    "新生",
    "new life",
    "n",
    "xīnshēng"
   ],
   [
    "毁灭",
    "destruction",
    "n",
    "huǐmiè"
   ],
   [
    "融化",
    "to melt",
    "v",
    "rónghuà"
   ],
   [
    "极地冰盖",
    "polar ice caps",
    "n",
    "jídì bīnggài"
   ],
   [
    "海平面",
    "sea level",
    "n",
    "hǎipíngmiàn"
   ],
   [
    "上涨",
    "to rise",
    "v",
    "shàngzhǎng"
   ],
   [
    "灭绝",
    "extinction",
    "n",
    "mièjué"
   ],
   [
    "产量",
    "output; production volume",
    "n",
    "chǎnliàng"
   ],
   [
    "增长",
    "growth",
    "n",
    "zēngzhǎng"
   ],
   [
    "排放",
    "emissions; discharge",
    "n",
    "páifàng"
   ]
  ],
  "grammar": {
   "title": "Turning processes into topics",
   "summary": "改变同时蕴含着新生与毁灭。 means “Change contains both new life and destruction.” and illustrates how to discuss processes as abstract topics and unpack dense noun phrases.",
   "body": [
    "An action or process can be treated as the thing being discussed. In **改变同时蕴含着新生与毁灭。**, **改变** occupies the subject position, while **新生** and **毁灭** are the two abstract outcomes it contains. Learn these attested uses without assuming that every verb automatically works as a noun.",
    "In **由于农业的发展，食品全球产量能够跟上人口的增长，但只是牺牲了将来。**, **农业的发展** packages agricultural development as one unit, and **人口的增长** packages population growth as another. The process word comes after the domain it concerns; the sentence then relates food output to growth.",
    "In **由于一些工厂使用矿物燃料，化学品的排放已经产生严重的环境问题。**, **化学品的排放** is the subject of the main claim. This wording foregrounds emissions. The earlier clause separately identifies some factories; the noun phrase alone does not name who releases the chemicals.",
    "Dense phrases can contain smaller event descriptions. In **融化中的极地冰盖也可以使海平面上涨的势态更加严重。**, identify the ice caps first, then unpack their melting state. **海平面上涨的势态** in turn treats rising sea levels as a situation that can become more serious. These are claims in a supplied example, not measurements of a particular current event."
   ],
   "ex": [
    [
     "改变同时蕴含着新生与毁灭。",
     "Gǎibiàn tóngshí yùnhán zhe xīnshēng yǔ huǐmiè. — Change contains both new life and destruction."
    ],
    [
     "融化中的极地冰盖也可以使海平面上涨的势态更加严重。",
     "Rónghuà zhōng de jídì bīnggài yě kěyǐ shǐ hǎipíngmiàn shàngzhǎng de shìtài gèngjiā yánzhòng. — Melting polar ice caps can also make the rise in sea levels more serious."
    ],
    [
     "许多自然环境保护主义者担心持续屠杀鲸鱼正推动这些动物走向灭绝。",
     "Xǔduō zìrán huánjìng bǎohù zhǔyì zhě dānxīn chíxù túshā jīngyú zhèng tuīdòng zhèxiē dòngwù zǒuxiàng mièjué. — Many conservationists worry that the continuing slaughter of whales is driving these animals toward extinction."
    ],
    [
     "由于农业的发展，食品全球产量能够跟上人口的增长，但只是牺牲了将来。",
     "Yóuyú nóngyè de fāzhǎn, shípǐn quánqiú chǎnliàng nénggòu gēnshàng rénkǒu de zēngzhǎng, dàn zhǐ shì xīshēng le jiānglái. — Agricultural development has allowed global food production to keep pace with population growth, but at the cost of the future."
    ],
    [
     "我们如同无限般的使用地球的能源资源。",
     "Wǒmen rútóng wúxiàn bān de shǐyòng dìqiú de néngyuán zīyuán. — We use the earth’s energy resources as though they were unlimited."
    ],
    [
     "由于一些工厂使用矿物燃料，化学品的排放已经产生严重的环境问题。",
     "Yóuyú yìxiē gōngchǎng shǐyòng kuàngwù ránliào, huàxuépǐn de páifàng yǐjīng chǎnshēng yánzhòng de huánjìng wèntí. — Because some factories use fossil fuels, chemical emissions have already caused serious environmental problems."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: Change contains both new life and destruction.",
     [
      "改变同时蕴含着新生与毁灭。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Melting polar ice caps can also make the rise in sea levels more serious.",
     [
      "融化中的极地冰盖也可以使海平面上涨的势态更加严重。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Many conservationists worry that the continuing slaughter of whales is driving these animals toward extinction.",
     [
      "许多自然环境保护主义者担心持续屠杀鲸鱼正推动这些动物走向灭绝。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Agricultural development has allowed global food production to keep pace with population growth, but at the cost of the future.",
     [
      "由于农业的发展，食品全球产量能够跟上人口的增长，但只是牺牲了将来。"
     ]
    ],
    [
     "Say in Mandarin Chinese: We use the earth’s energy resources as though they were unlimited.",
     [
      "我们如同无限般的使用地球的能源资源。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Turning processes into topics: a conversation",
   "lines": [
    [
     "A",
     "改变同时蕴含着新生与毁灭。",
     "Gǎibiàn tóngshí yùnhán zhe xīnshēng yǔ huǐmiè. — Change contains both new life and destruction."
    ],
    [
     "B",
     "你不这么认为吗？",
     "Nǐ bù zhème rènwéi ma? — Don’t you think so?"
    ],
    [
     "A",
     "我认为海平面上涨的势态更加严重。",
     "Wǒ rènwéi hǎipíngmiàn shàngzhǎng de shìtài gèngjiā yánzhòng. — I think the rise in sea levels is becoming more serious."
    ],
    [
     "B",
     "融化中的极地冰盖也可以使海平面上涨的势态更加严重。",
     "Rónghuà zhōng de jídì bīnggài yě kěyǐ shǐ hǎipíngmiàn shàngzhǎng de shìtài gèngjiā yánzhòng. — Melting polar ice caps can also make the rise in sea levels more serious."
    ],
    [
     "A",
     "由于一些工厂使用矿物燃料，化学品的排放已经产生严重的环境问题。",
     "Yóuyú yìxiē gōngchǎng shǐyòng kuàngwù ránliào, huàxuépǐn de páifàng yǐjīng chǎnshēng yánzhòng de huánjìng wèntí. — Because some factories use fossil fuels, chemical emissions have already caused serious environmental problems."
    ],
    [
     "B",
     "我们需要开发新的能源。",
     "Wǒmen xūyào kāifā xīn de néngyuán. — We need to develop new energy sources."
    ]
   ],
   "qs": [
    {
     "q": "Which two environmental problems are discussed?",
     "a": [
      "Rising sea levels and problems caused by chemical emissions."
     ]
    }
   ]
  },
  "text": {
   "title": "Processes and their costs",
   "kind": "Opinion",
   "paras": [
    [
     "改变同时蕴含着新生与毁灭。我们如同无限般的使用地球的能源资源。",
     "Gǎibiàn tóngshí yùnhán zhe xīnshēng yǔ huǐmiè. Wǒmen rútóng wúxiàn bān de shǐyòng dìqiú de néngyuán zīyuán. — Change contains both new life and destruction. We use the earth’s energy resources as though they were unlimited."
    ],
    [
     "由于农业的发展，食品全球产量能够跟上人口的增长，但只是牺牲了将来。由于一些工厂使用矿物燃料，化学品的排放已经产生严重的环境问题。",
     "Yóuyú nóngyè de fāzhǎn, shípǐn quánqiú chǎnliàng nénggòu gēnshàng rénkǒu de zēngzhǎng, dàn zhǐ shì xīshēng le jiānglái. Yóuyú yìxiē gōngchǎng shǐyòng kuàngwù ránliào, huàxuépǐn de páifàng yǐjīng chǎnshēng yánzhòng de huánjìng wèntí. — Agricultural development has allowed global food production to keep pace with population growth, but at the cost of the future. Because some factories use fossil fuels, chemical emissions have already caused serious environmental problems."
    ],
    [
     "融化中的极地冰盖也可以使海平面上涨的势态更加严重。许多自然环境保护主义者担心持续屠杀鲸鱼正推动这些动物走向灭绝。",
     "Rónghuà zhōng de jídì bīnggài yě kěyǐ shǐ hǎipíngmiàn shàngzhǎng de shìtài gèngjiā yánzhòng. Xǔduō zìrán huánjìng bǎohù zhǔyì zhě dānxīn chíxù túshā jīngyú zhèng tuīdòng zhèxiē dòngwù zǒuxiàng mièjué. — Melting polar ice caps can also make the rise in sea levels more serious. Many conservationists worry that the continuing slaughter of whales is driving these animals toward extinction."
    ]
   ],
   "qs": [
    {
     "q": "What cost does the writer associate with increased food production?",
     "a": [
      "Sacrificing the future."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Calibrating a claim",
  "goal": "Choose wording that makes a claim’s viewpoint and degree of commitment clear.",
  "can": [
   "Use 看来 to frame an inference.",
   "Use 在我看來 to mark a personal assessment.",
   "Distinguish 也許 from the stronger stance marker 显然."
  ],
  "words": [
   [
    "看来",
    "it appears",
    "adv",
    "kànlái"
   ],
   [
    "在我看來",
    "in my view",
    "phrase",
    "zài wǒ kànlái"
   ],
   [
    "搞错",
    "to get wrong",
    "v",
    "gǎocuò"
   ],
   [
    "誇張",
    "exaggeration; exaggerated",
    "adj",
    "kuāzhāng"
   ],
   [
    "傾向",
    "tendency",
    "n",
    "qīngxiàng"
   ],
   [
    "不怎麼",
    "not particularly",
    "adv",
    "bù zěnme"
   ],
   [
    "显然",
    "apparently; clearly",
    "adv",
    "xiǎnrán"
   ],
   [
    "唯一",
    "only; sole",
    "adj",
    "wéiyī"
   ],
   [
    "能力",
    "ability",
    "n",
    "nénglì"
   ],
   [
    "也許",
    "perhaps",
    "adv",
    "yěxǔ"
   ],
   [
    "廣泛",
    "widespread",
    "adj",
    "guǎngfàn"
   ],
   [
    "媒介",
    "medium",
    "n",
    "méijiè"
   ]
  ],
  "grammar": {
   "title": "Calibrating a claim",
   "summary": "看来他搞错了。 means “It appears that he is mistaken.” and illustrates how to choose wording that makes a claim’s viewpoint and degree of commitment clear.",
   "body": [
    "**看来他搞错了。** frames the conclusion as how things appear to the speaker. **看来** therefore leaves the basis of the judgment open to examination. It is not evidence by itself: ask what observations would support the claim.",
    "**在我看來，她有一種誇張的傾向。** locates an assessment in the speaker’s viewpoint. The combination **有一種…傾向** describes a tendency rather than claiming that every statement she makes is exaggerated. This makes the scope of the criticism narrower.",
    "In **這應該不怎麼難。**, **應該** expresses an expectation about difficulty, and **不怎麼** limits the degree. The speaker does not guarantee that the task is easy. Compare **看来我是这里唯一有能力做这件事的人。**: an inferential opening can still introduce a very strong claim, here the word **唯一**.",
    "The contrast is commitment, not a numerical probability scale. **显然，今天什么事都有可能发生。** presents the broad assessment as apparent, while the example about English as a medium of international communication inserts **也許** into its comparison. Neither marker proves the underlying claim; preserve this difference when reporting someone else’s assessment."
   ],
   "ex": [
    [
     "看来他搞错了。",
     "Kànlái tā gǎocuò le. — It appears that he is mistaken."
    ],
    [
     "在我看來，她有一種誇張的傾向。",
     "Zài wǒ kànlái, tā yǒu yì zhǒng kuāzhāng de qīngxiàng. — In my view, she has a tendency to exaggerate."
    ],
    [
     "這應該不怎麼難。",
     "Zhè yīnggāi bù zěnme nán. — This should not be particularly difficult."
    ],
    [
     "显然，今天什么事都有可能发生。",
     "Xiǎnrán, jīntiān shénme shì dōu yǒu kěnéng fāshēng. — Apparently, anything could happen today."
    ],
    [
     "看来我是这里唯一有能力做这件事的人。",
     "Kànlái wǒ shì zhèlǐ wéiyī yǒu nénglì zuò zhè jiàn shì de rén. — It seems I am the only person here capable of doing this."
    ],
    [
     "甚至在這些國家以外，英語也許比其他任何語言更廣泛地被使用來當作國際交流的媒介。",
     "Shènzhì zài zhèxiē guójiā yǐwài, Yīngyǔ yěxǔ bǐ qítā rènhé yǔyán gèng guǎngfàn de bèi shǐyòng lái dàngzuò guójì jiāoliú de méijiè. — Even outside these countries, English is perhaps used more widely than any other language as a medium of international communication."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: It appears that he is mistaken.",
     [
      "看来他搞错了。"
     ]
    ],
    [
     "Say in Mandarin Chinese: In my view, she has a tendency to exaggerate.",
     [
      "在我看來，她有一種誇張的傾向。"
     ]
    ],
    [
     "Say in Mandarin Chinese: This should not be particularly difficult.",
     [
      "這應該不怎麼難。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Apparently, anything could happen today.",
     [
      "显然，今天什么事都有可能发生。"
     ]
    ],
    [
     "Say in Mandarin Chinese: It seems I am the only person here capable of doing this.",
     [
      "看来我是这里唯一有能力做这件事的人。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Calibrating a claim: a conversation",
   "lines": [
    [
     "A",
     "看来他搞错了。",
     "Kànlái tā gǎocuò le. — It appears that he is mistaken."
    ],
    [
     "B",
     "他怎么了？",
     "Tā zěnme le? — What happened to him?"
    ],
    [
     "A",
     "他說這應該不怎麼難。",
     "Tā shuō zhè yīnggāi bù zěnme nán. — He said this should not be particularly difficult."
    ],
    [
     "B",
     "在我看來，他有一種誇張的傾向。",
     "Zài wǒ kànlái, tā yǒu yì zhǒng kuāzhāng de qīngxiàng. — In my view, he has a tendency to exaggerate."
    ],
    [
     "A",
     "看来我是这里唯一有能力做这件事的人。",
     "Kànlái wǒ shì zhèlǐ wéiyī yǒu nénglì zuò zhè jiàn shì de rén. — It seems I am the only person here capable of doing this."
    ],
    [
     "B",
     "你可以帮助他。",
     "Nǐ kěyǐ bāngzhù tā. — You can help him."
    ]
   ],
   "qs": [
    {
     "q": "What did the man claim about the task?",
     "a": [
      "That it should not be particularly difficult."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word assessment of a difficult shared task. Attribute one claim to another person, state your own view, and distinguish an inference from something you can establish. The shorter model shows the stance choices.",
   "sub": "Include an inferential opening, a limited assessment, and a clear indication of whose judgment is expressed.",
   "use": [
    "看来",
    "能力"
   ],
   "model": [
    "汤姆和玛丽说他们不觉得约翰会害怕做那件事。看来他搞错了。他說這應該不怎麼難。在我看來，他有一種誇張的傾向。看来我是这里唯一有能力做这件事的人。我可以帮助他，但我不知道我能不能做。",
    "The model separates an attributed expectation from the writer’s inference and practical response."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Keeping a paragraph connected",
  "goal": "Track references and connect a new point to what a reader already knows.",
  "can": [
   "Resolve 它的 against an earlier topic.",
   "Use 这个能力 to resume a full noun phrase.",
   "Use 另一方面 and 正如我之前提到的 to orient a reader."
  ],
  "words": [
   [
    "自由职业",
    "freelancing",
    "n",
    "zìyóu zhíyè"
   ],
   [
    "优点",
    "advantage",
    "n",
    "yōudiǎn"
   ],
   [
    "缺点",
    "disadvantage",
    "n",
    "quēdiǎn"
   ],
   [
    "分配",
    "to allocate",
    "v",
    "fēnpèi"
   ],
   [
    "实际上",
    "in fact",
    "adv",
    "shíjìshàng"
   ],
   [
    "不间断",
    "uninterrupted",
    "adj",
    "bù jiànduàn"
   ],
   [
    "弥补性",
    "compensatory character",
    "n",
    "míbǔ xìng"
   ],
   [
    "察觉",
    "to perceive",
    "v",
    "chájué"
   ],
   [
    "失学率",
    "school dropout rate",
    "n",
    "shīxué lǜ"
   ],
   [
    "另一方面",
    "on the other hand",
    "phrase",
    "lìng yì fāngmiàn"
   ],
   [
    "预算",
    "budget",
    "n",
    "yùsuàn"
   ],
   [
    "提到",
    "to mention",
    "v",
    "tídào"
   ]
  ],
  "grammar": {
   "title": "Keeping a paragraph connected",
   "summary": "自由职业的优点是，人们可以自由的分配他们的工作时间。 means “The advantage of freelancing is that people can allocate their working time freely.” and illustrates how to track references and connect a new point to what a reader already knows.",
   "body": [
    "A pronoun needs a recoverable topic. Read **自由职业的优点是，人们可以自由的分配他们的工作时间。** together with **它的缺点是，人们实际上必须24小时不间断的工作。** Here **它的** resumes freelancing, not people or working hours. The parallel advantage/disadvantage openings make the reference easier to follow.",
    "Repeating a short noun phrase can be clearer than replacing everything with a pronoun. In **某些失明者会产生一个弥补性的能力，这个能力让他们察觉到他们与离他们很近的物体的距离。**, **这个能力** explicitly resumes the newly introduced ability, while **他们** continues to refer to the people.",
    "**如我们所见，我们这边地区的学校失学率很高。** frames an observation as shared. **另一方面，我想补充说一点，今年学校预算减少了。** then introduces another consideration. The marker **另一方面** signals a shift in angle; by itself it does not establish that the budget reduction caused the dropout rate.",
    "**正如我之前提到的，经过严格的调查后，我们发现公司的管理层没有任何问题。** reaches back to an earlier statement. The opening **正如我之前提到的** tells readers that a point is being resumed. Use such a reference only when an earlier mention actually exists; it cannot replace the missing evidence."
   ],
   "ex": [
    [
     "自由职业的优点是，人们可以自由的分配他们的工作时间。",
     "Zìyóu zhíyè de yōudiǎn shì, rénmen kěyǐ zìyóu de fēnpèi tāmen de gōngzuò shíjiān. — The advantage of freelancing is that people can allocate their working time freely."
    ],
    [
     "它的缺点是，人们实际上必须24小时不间断的工作。",
     "Tā de quēdiǎn shì, rénmen shíjìshàng bìxū èrshísì xiǎoshí bù jiànduàn de gōngzuò. — Its disadvantage is that people actually have to work twenty-four hours without interruption."
    ],
    [
     "某些失明者会产生一个弥补性的能力，这个能力让他们察觉到他们与离他们很近的物体的距离。",
     "Mǒuxiē shīmíng zhě huì chǎnshēng yí ge míbǔ xìng de nénglì, zhè ge nénglì ràng tāmen chájué dào tāmen yǔ lí tāmen hěn jìn de wùtǐ de jùlí. — Some blind people develop a compensatory ability that lets them sense the distance between themselves and nearby objects."
    ],
    [
     "如我们所见，我们这边地区的学校失学率很高。",
     "Rú wǒmen suǒ jiàn, wǒmen zhè biān dìqū de xuéxiào shīxué lǜ hěn gāo. — As we can see, the school dropout rate in our area is high."
    ],
    [
     "另一方面，我想补充说一点，今年学校预算减少了。",
     "Lìng yì fāngmiàn, wǒ xiǎng bǔchōng shuō yì diǎn, jīnnián xuéxiào yùsuàn jiǎnshǎo le. — On the other hand, I would like to add that the school budget was reduced this year."
    ],
    [
     "正如我之前提到的，经过严格的调查后，我们发现公司的管理层没有任何问题。",
     "Zhèngrú wǒ zhīqián tídào de, jīngguò yángé de diàochá hòu, wǒmen fāxiàn gōngsī de guǎnlǐcéng méiyǒu rènhé wèntí. — As I mentioned earlier, after a rigorous investigation we found no problems with the company’s management."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: The advantage of freelancing is that people can allocate their working time freely.",
     [
      "自由职业的优点是，人们可以自由的分配他们的工作时间。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Its disadvantage is that people actually have to work twenty-four hours without interruption.",
     [
      "它的缺点是，人们实际上必须24小时不间断的工作。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Some blind people develop a compensatory ability that lets them sense the distance between themselves and nearby objects.",
     [
      "某些失明者会产生一个弥补性的能力，这个能力让他们察觉到他们与离他们很近的物体的距离。"
     ]
    ],
    [
     "Say in Mandarin Chinese: As we can see, the school dropout rate in our area is high.",
     [
      "如我们所见，我们这边地区的学校失学率很高。"
     ]
    ],
    [
     "Say in Mandarin Chinese: On the other hand, I would like to add that the school budget was reduced this year.",
     [
      "另一方面，我想补充说一点，今年学校预算减少了。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Keeping a paragraph connected: a conversation",
   "lines": [
    [
     "A",
     "自由职业的优点是，人们可以自由的分配他们的工作时间。",
     "Zìyóu zhíyè de yōudiǎn shì, rénmen kěyǐ zìyóu de fēnpèi tāmen de gōngzuò shíjiān. — The advantage of freelancing is that people can allocate their working time freely."
    ],
    [
     "B",
     "它的缺点是什么？",
     "Tā de quēdiǎn shì shénme? — What is its disadvantage?"
    ],
    [
     "A",
     "它的缺点是，人们实际上必须24小时不间断的工作。",
     "Tā de quēdiǎn shì, rénmen shíjìshàng bìxū èrshísì xiǎoshí bù jiànduàn de gōngzuò. — Its disadvantage is that people actually have to work twenty-four hours without interruption."
    ],
    [
     "B",
     "24小时？",
     "Èrshísì xiǎoshí? — Twenty-four hours?"
    ],
    [
     "A",
     "人们实际上没有时间休息。",
     "Rénmen shíjìshàng méiyǒu shíjiān xiūxi. — People actually have no time to rest."
    ],
    [
     "B",
     "我休息一会没问题吧？",
     "Wǒ xiūxi yíhuì méi wèntí ba? — Is it okay if I rest for a while?"
    ]
   ],
   "qs": [
    {
     "q": "What does “its” refer to in the question about a disadvantage?",
     "a": [
      "Freelancing."
     ]
    }
   ]
  },
  "text": {
   "title": "Freedom and working hours",
   "kind": "Opinion",
   "paras": [
    [
     "自由职业的优点是，人们可以自由的分配他们的工作时间。人们可以分配他们的工作时间。",
     "Zìyóu zhíyè de yōudiǎn shì, rénmen kěyǐ zìyóu de fēnpèi tāmen de gōngzuò shíjiān. Rénmen kěyǐ fēnpèi tāmen de gōngzuò shíjiān. — The advantage of freelancing is that people can allocate their working time freely. People can allocate their working time."
    ],
    [
     "它的缺点是，人们实际上必须24小时不间断的工作。另一方面，人们需要休息。",
     "Tā de quēdiǎn shì, rénmen shíjìshàng bìxū èrshísì xiǎoshí bù jiànduàn de gōngzuò. Lìng yì fāngmiàn, rénmen xūyào xiūxi. — Its disadvantage is that people actually have to work twenty-four hours without interruption. On the other hand, people need rest."
    ],
    [
     "我认为工作时间很重要。自由职业的优点和缺点都很重要。",
     "Wǒ rènwéi gōngzuò shíjiān hěn zhòngyào. Zìyóu zhíyè de yōudiǎn hé quēdiǎn dōu hěn zhòngyào. — I think working hours matter. Both the advantages and disadvantages of freelancing matter."
    ]
   ],
   "qs": [
    {
     "q": "Which subject is resumed by “its disadvantage” in paragraph two?",
     "a": [
      "Freelancing, introduced in paragraph one."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Rhythm and imagery in literary prose",
  "goal": "Explain how parallel wording and figurative agency shape a literary passage.",
  "can": [
   "Trace the repeated 每天 opening across three clauses.",
   "Read 书…送来 as personification in context.",
   "Explain the metaphor 热爱的囚徒 without taking it literally."
  ],
  "words": [
   [
    "忧伤",
    "sorrowful",
    "adj",
    "yōushāng"
   ],
   [
    "哀愁",
    "sorrow",
    "n",
    "āichóu"
   ],
   [
    "弃我们不顾",
    "to abandon us",
    "phrase",
    "qì wǒmen bú gù"
   ],
   [
    "友谊",
    "friendship",
    "n",
    "yǒuyì"
   ],
   [
    "同情",
    "sympathy",
    "n",
    "tóngqíng"
   ],
   [
    "鼓励",
    "encouragement",
    "n",
    "gǔlì"
   ],
   [
    "消逝",
    "to vanish",
    "v",
    "xiāoshì"
   ],
   [
    "流逝",
    "to flow away",
    "v",
    "liúshì"
   ],
   [
    "游荡",
    "to wander",
    "v",
    "yóudàng"
   ],
   [
    "细节",
    "detail",
    "n",
    "xìjié"
   ],
   [
    "热爱",
    "deep love",
    "n",
    "rè’ài"
   ],
   [
    "囚徒",
    "prisoner",
    "n",
    "qiútú"
   ]
  ],
  "grammar": {
   "title": "Rhythm and imagery in literary prose",
   "summary": "开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。 means “When you are happy, books can increase your joy; when you are sad, books can lessen your sorrow.” and illustrates how to explain how parallel wording and figurative agency shape a literary passage.",
   "body": [
    "The two halves of **开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。** repeat a temporal opening and the sequence **书可以给你**. The paired verbs and emotional nouns change direction: increasing joy balances reducing sorrow. The effect comes from the matched wording, not from a new grammatical construction.",
    "In **生活中的朋友弃我们不顾之时，书随时给我们送来友谊、同情和鼓励。**, books take the role of a companion bringing emotional support. **送来友谊、同情和鼓励** is figurative agency: the text attributes a human social action to books. A literal report about transporting books would miss that meaning.",
    "The sequence **每天读一些没有人读的东西。每天想一些没有人想的东西。每天做一些没有人会傻到去做的事。** builds rhythm through repeated openings. The main verbs move from reading to thinking to doing. Preserve that progression when explaining the effect; treating the three lines as interchangeable loses the escalation.",
    "In the sentence beginning **但与此同时，它却在消逝**, the phrase **成为我们对细节的热爱的囚徒** describes absorption in details as imprisonment. The preceding **时间无可挽回地流逝** supplies the cost: time is lost. The passage offers an image, not evidence that anyone has been legally detained."
   ],
   "ex": [
    [
     "开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。",
     "Kāixīn shí, shū kěyǐ gěi nǐ zēngjiā kuàilè; yōushāng shí, shū kěyǐ gěi nǐ jiǎnshǎo āichóu. — When you are happy, books can increase your joy; when you are sad, books can lessen your sorrow."
    ],
    [
     "生活中的朋友弃我们不顾之时，书随时给我们送来友谊、同情和鼓励。",
     "Shēnghuó zhōng de péngyou qì wǒmen bú gù zhī shí, shū suíshí gěi wǒmen sònglái yǒuyì, tóngqíng hé gǔlì. — When friends in life abandon us, books are always ready to bring us friendship, sympathy, and encouragement."
    ],
    [
     "每天读一些没有人读的东西。",
     "Měitiān dú yìxiē méiyǒu rén dú de dōngxi. — Read something every day that no one else reads."
    ],
    [
     "每天想一些没有人想的东西。",
     "Měitiān xiǎng yìxiē méiyǒu rén xiǎng de dōngxi. — Think something every day that no one else thinks."
    ],
    [
     "每天做一些没有人会傻到去做的事。",
     "Měitiān zuò yìxiē méiyǒu rén huì shǎ dào qù zuò de shì. — Do something every day that no one else would be foolish enough to do."
    ],
    [
     "但与此同时，它却在消逝：时间无可挽回地流逝， 而我们却四处游荡，成为我们对细节的热爱的囚徒。",
     "Dàn yǔ cǐ tóngshí, tā què zài xiāoshì: shíjiān wú kě wǎnhuí de liúshì, ér wǒmen què sìchù yóudàng, chéngwéi wǒmen duì xìjié de rè’ài de qiútú. — But meanwhile it is vanishing: time flows irretrievably away, while we wander everywhere, becoming prisoners of our love of detail."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: When you are happy, books can increase your joy; when you are sad, books can lessen your sorrow.",
     [
      "开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。"
     ]
    ],
    [
     "Say in Mandarin Chinese: When friends in life abandon us, books are always ready to bring us friendship, sympathy, and encouragement.",
     [
      "生活中的朋友弃我们不顾之时，书随时给我们送来友谊、同情和鼓励。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Read something every day that no one else reads.",
     [
      "每天读一些没有人读的东西。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Think something every day that no one else thinks.",
     [
      "每天想一些没有人想的东西。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Do something every day that no one else would be foolish enough to do.",
     [
      "每天做一些没有人会傻到去做的事。"
     ]
    ]
   ],
   "mistake": [
    "书随时给我们送来哀愁。",
    "书随时给我们送来友谊、同情和鼓励。",
    "For the task “preserve the passage’s comforting personification,” the first sentence reverses its effect by making books bring sorrow. It is grammatical but wrong for that interpretation; the correction restores the attested wording."
   ]
  },
  "dialogue": {
   "title": "Rhythm and imagery in literary prose: a conversation",
   "lines": [
    [
     "A",
     "书可以给你减少哀愁吗？",
     "Shū kěyǐ gěi nǐ jiǎnshǎo āichóu ma? — Can books lessen your sorrow?"
    ],
    [
     "B",
     "开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。",
     "Kāixīn shí, shū kěyǐ gěi nǐ zēngjiā kuàilè; yōushāng shí, shū kěyǐ gěi nǐ jiǎnshǎo āichóu. — When you are happy, books can increase your joy; when you are sad, books can lessen your sorrow."
    ],
    [
     "A",
     "我认为书可以给我们鼓励。",
     "Wǒ rènwéi shū kěyǐ gěi wǒmen gǔlì. — I think books can give us encouragement."
    ],
    [
     "B",
     "生活中的朋友弃我们不顾之时，书随时给我们送来友谊、同情和鼓励。",
     "Shēnghuó zhōng de péngyou qì wǒmen bú gù zhī shí, shū suíshí gěi wǒmen sònglái yǒuyì, tóngqíng hé gǔlì. — When friends in life abandon us, books are always ready to bring us friendship, sympathy, and encouragement."
    ],
    [
     "A",
     "你每天读什么？",
     "Nǐ měitiān dú shénme? — What do you read every day?"
    ],
    [
     "B",
     "每天读一些没有人读的东西。",
     "Měitiān dú yìxiē méiyǒu rén dú de dōngxi. — Read something every day that no one else reads."
    ]
   ],
   "qs": [
    {
     "q": "What human role is attributed to books?",
     "a": [
      "They offer friendship, sympathy, and encouragement."
     ]
    }
   ]
  },
  "text": {
   "title": "Books, thought, and independence",
   "kind": "Opinion",
   "paras": [
    [
     "开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。生活中的朋友弃我们不顾之时，书随时给我们送来友谊、同情和鼓励。",
     "Kāixīn shí, shū kěyǐ gěi nǐ zēngjiā kuàilè; yōushāng shí, shū kěyǐ gěi nǐ jiǎnshǎo āichóu. Shēnghuó zhōng de péngyou qì wǒmen bú gù zhī shí, shū suíshí gěi wǒmen sònglái yǒuyì, tóngqíng hé gǔlì. — When you are happy, books can increase your joy; when you are sad, books can lessen your sorrow. When friends in life abandon us, books are always ready to bring us friendship, sympathy, and encouragement."
    ],
    [
     "每天读一些没有人读的东西。每天想一些没有人想的东西。",
     "Měitiān dú yìxiē méiyǒu rén dú de dōngxi. Měitiān xiǎng yìxiē méiyǒu rén xiǎng de dōngxi. — Read something every day that no one else reads. Think something every day that no one else thinks."
    ],
    [
     "每天做一些没有人会傻到去做的事。一直和别人保持一致对头脑有害。",
     "Měitiān zuò yìxiē méiyǒu rén huì shǎ dào qù zuò de shì. Yìzhí hé biérén bǎochí yízhì duì tóunǎo yǒuhài. — Do something every day that no one else would be foolish enough to do. Always remaining in agreement with others is harmful to the mind."
    ]
   ],
   "qs": [
    {
     "q": "How does the repeated daily sequence progress?",
     "a": [
      "From reading to thinking to doing."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word reflection on books and independent thought. Build a three-part passage with repeated openings, then explain a benefit of reading through a concrete image. The model is a compact guide to the pattern.",
   "sub": "Maintain a purposeful progression and keep the figurative meaning coherent.",
   "use": [
    "哀愁",
    "鼓励"
   ],
   "model": [
    "开心时，书可以给你增加快乐；忧伤时，书可以给你减少哀愁。生活中的朋友弃我们不顾之时，书随时给我们送来友谊、同情和鼓励。每天读一些没有人读的东西。每天想一些没有人想的东西。每天做一些没有人会傻到去做的事。",
    "The model links a balanced emotional contrast to personification, then builds a three-step rhythm."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Precision in definitions and rules",
  "goal": "Read specialist definitions and rules without losing their scope or thresholds.",
  "can": [
   "Identify the two referents of 兩者 in a definition.",
   "Preserve the exact threshold in 超過一次.",
   "Interpret 未經 and 該球員 in a formal rule."
  ],
  "words": [
   [
    "積分",
    "integral",
    "n",
    "jīfēn"
   ],
   [
    "反導函數",
    "antiderivative",
    "n",
    "fǎndǎo hánshù"
   ],
   [
    "定義",
    "to define",
    "v",
    "dìngyì"
   ],
   [
    "微積分基本定理",
    "fundamental theorem of calculus",
    "n",
    "wēijīfēn jīběn dìnglǐ"
   ],
   [
    "闡述",
    "to expound; to state",
    "v",
    "chǎnshù"
   ],
   [
    "兩者",
    "the two",
    "phrase",
    "liǎng zhě"
   ],
   [
    "未經",
    "without undergoing",
    "prep",
    "wèi jīng"
   ],
   [
    "該球員",
    "that player",
    "phrase",
    "gāi qiúyuán"
   ],
   [
    "出局",
    "to be out; to be eliminated",
    "v",
    "chūjú"
   ],
   [
    "宇航服",
    "spacesuit",
    "n",
    "yǔhángfú"
   ],
   [
    "尘埃",
    "dust",
    "n",
    "chén’āi"
   ],
   [
    "维度",
    "dimension",
    "n",
    "wéidù"
   ]
  ],
  "grammar": {
   "title": "Precision in definitions and rules",
   "summary": "積分與反導函數是以兩種不同的方式定義的，而微積分基本定理闡述了兩者之間的關係。 means “The integral and the antiderivative are defined in two different ways, and the fundamental theorem of calculus states the relationship between the two.” and illustrates how to read specialist definitions and rules without losing their scope or thresholds.",
   "body": [
    "Specialist prose distinguishes objects before relating them. In **積分與反導函數是以兩種不同的方式定義的，而微積分基本定理闡述了兩者之間的關係。**, **兩者** refers to the integral and the antiderivative. The sentence says that a theorem relates them; it does not simply declare the two definitions identical.",
    "Read a rule’s domain before applying its obligation. **在壁球遊戲中，球員用手擊球後，球必須先彈地一次，再打到牆上。** defines the supplied wall-ball game and orders two events. **一次** sets the allowed bounce count in this example. Do not generalize this quoted rule to every sport played against a wall.",
    "The continuation **若彈地超過一次，或未經彈地直接打到牆上，則該球員即告出局。** gives two separate disqualifying cases. **超過一次** excludes exactly one bounce; **未經彈地** covers no bounce. **該球員** points back to the player whose strike is under discussion. Preserve both cases and the threshold when summarizing.",
    "Technical explanation also needs a specified mechanism or frame of reference. **宇航服保护宇航员们不会因和微小宇宙尘埃碰撞而受伤。** identifies a particular source of injury, rather than every possible danger. The space example beginning **正如我们的数学家所言** names **长度，宽度和厚度** and relates them to three mutually perpendicular planes; those details make its account precise."
   ],
   "ex": [
    [
     "積分與反導函數是以兩種不同的方式定義的，而微積分基本定理闡述了兩者之間的關係。",
     "Jīfēn yǔ fǎndǎo hánshù shì yǐ liǎng zhǒng bùtóng de fāngshì dìngyì de, ér wēijīfēn jīběn dìnglǐ chǎnshù le liǎng zhě zhī jiān de guānxì. — The integral and the antiderivative are defined in two different ways, and the fundamental theorem of calculus states the relationship between the two."
    ],
    [
     "在壁球遊戲中，球員用手擊球後，球必須先彈地一次，再打到牆上。",
     "Zài bìqiú yóuxì zhōng, qiúyuán yòng shǒu jīqiú hòu, qiú bìxū xiān tán dì yí cì, zài dǎ dào qiáng shàng. — In the wall-ball game, after a player hits the ball by hand, it must bounce on the ground once before hitting the wall."
    ],
    [
     "若彈地超過一次，或未經彈地直接打到牆上，則該球員即告出局。",
     "Ruò tán dì chāoguò yí cì, huò wèi jīng tán dì zhíjiē dǎ dào qiáng shàng, zé gāi qiúyuán jí gào chūjú. — If it bounces more than once or hits the wall directly without bouncing, that player is immediately out."
    ],
    [
     "宇航服保护宇航员们不会因和微小宇宙尘埃碰撞而受伤。",
     "Yǔhángfú bǎohù yǔhángyuán men bú huì yīn hé wēixiǎo yǔzhòu chén’āi pèngzhuàng ér shòushāng. — Spacesuits protect astronauts from injury through collisions with tiny particles of cosmic dust."
    ],
    [
     "我们知道貓科動物的眼睛能夠接受比人類的眼睛多得多的光線，所以夜裡的時候能看得清楚。",
     "Wǒmen zhīdào māokē dòngwù de yǎnjing nénggòu jiēshòu bǐ rénlèi de yǎnjing duō de duō de guāngxiàn, suǒyǐ yè lǐ de shíhou néng kàn de qīngchu. — We know that cats’ eyes can receive much more light than human eyes, so they can see clearly at night."
    ],
    [
     "正如我们的数学家所言，这个空间有三个维度，可称之为长度，宽度和厚度，并且始终可以通过参考三个平面来定义，每个平面彼此成直角。",
     "Zhèngrú wǒmen de shùxuéjiā suǒ yán, zhè ge kōngjiān yǒu sān ge wéidù, kě chēng zhī wéi chángdù, kuāndù hé hòudù, bìngqiě shǐzhōng kěyǐ tōngguò cānkǎo sān ge píngmiàn lái dìngyì, měi ge píngmiàn bǐcǐ chéng zhíjiǎo. — As our mathematician says, this space has three dimensions, called length, breadth, and thickness, and can be defined with reference to three planes at right angles to one another."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: The integral and the antiderivative are defined in two different ways, and the fundamental theorem of calculus states the relationship between the two.",
     [
      "積分與反導函數是以兩種不同的方式定義的，而微積分基本定理闡述了兩者之間的關係。"
     ]
    ],
    [
     "Say in Mandarin Chinese: In the wall-ball game, after a player hits the ball by hand, it must bounce on the ground once before hitting the wall.",
     [
      "在壁球遊戲中，球員用手擊球後，球必須先彈地一次，再打到牆上。"
     ]
    ],
    [
     "Say in Mandarin Chinese: If it bounces more than once or hits the wall directly without bouncing, that player is immediately out.",
     [
      "若彈地超過一次，或未經彈地直接打到牆上，則該球員即告出局。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Spacesuits protect astronauts from injury through collisions with tiny particles of cosmic dust.",
     [
      "宇航服保护宇航员们不会因和微小宇宙尘埃碰撞而受伤。"
     ]
    ],
    [
     "Say in Mandarin Chinese: We know that cats’ eyes can receive much more light than human eyes, so they can see clearly at night.",
     [
      "我们知道貓科動物的眼睛能夠接受比人類的眼睛多得多的光線，所以夜裡的時候能看得清楚。"
     ]
    ]
   ],
   "mistake": [
    "若彈地一次，則該球員即告出局。",
    "若彈地超過一次，或未經彈地直接打到牆上，則該球員即告出局。",
    "For an accurate restatement of the supplied rule, the first version wrongly disqualifies the permitted single bounce and omits the no-bounce case. This is an error in scope, not word order."
   ]
  },
  "dialogue": {
   "title": "Precision in definitions and rules: a conversation",
   "lines": [
    [
     "A",
     "球必須先彈地一次？",
     "Qiú bìxū xiān tán dì yí cì? — The ball must bounce once first?"
    ],
    [
     "B",
     "在壁球遊戲中，球員用手擊球後，球必須先彈地一次，再打到牆上。",
     "Zài bìqiú yóuxì zhōng, qiúyuán yòng shǒu jīqiú hòu, qiú bìxū xiān tán dì yí cì, zài dǎ dào qiáng shàng. — In the wall-ball game, after a player hits the ball by hand, it must bounce on the ground once before hitting the wall."
    ],
    [
     "A",
     "若彈地超過一次？",
     "Ruò tán dì chāoguò yí cì? — If it bounces more than once?"
    ],
    [
     "B",
     "若彈地超過一次，或未經彈地直接打到牆上，則該球員即告出局。",
     "Ruò tán dì chāoguò yí cì, huò wèi jīng tán dì zhíjiē dǎ dào qiáng shàng, zé gāi qiúyuán jí gào chūjú. — If it bounces more than once or hits the wall directly without bouncing, that player is immediately out."
    ],
    [
     "A",
     "或未經彈地直接打到牆上？",
     "Huò wèi jīng tán dì zhíjiē dǎ dào qiáng shàng? — Or if it hits the wall directly without bouncing?"
    ],
    [
     "B",
     "該球員即告出局。",
     "Gāi qiúyuán jí gào chūjú. — That player is immediately out."
    ]
   ],
   "qs": [
    {
     "q": "What are the two disqualifying bounce patterns?",
     "a": [
      "More than one bounce, or no bounce before the wall."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Building a public appeal",
  "goal": "Analyze how a speech organizes collective action, priorities, and a closing response.",
  "can": [
   "Trace the repeated 我们需要 in a call to action.",
   "Explain how 不是…而是 reorders a listener’s priorities.",
   "Track the delayed response after repeated 懷疑 clauses."
  ],
  "words": [
   [
    "开发",
    "to develop",
    "v",
    "kāifā"
   ],
   [
    "工作岗位",
    "job; employment position",
    "n",
    "gōngzuò gǎngwèi"
   ],
   [
    "修建",
    "to construct",
    "v",
    "xiūjiàn"
   ],
   [
    "应对",
    "to respond to",
    "v",
    "yìngduì"
   ],
   [
    "修复",
    "to repair",
    "v",
    "xiūfù"
   ],
   [
    "盟友",
    "ally",
    "n",
    "méngyǒu"
   ],
   [
    "参与",
    "participation",
    "n",
    "cānyù"
   ],
   [
    "奋斗",
    "to strive; struggle",
    "v",
    "fèndòu"
   ],
   [
    "奋力拼搏",
    "to strive with all one’s strength",
    "phrase",
    "fènlì pīnbó"
   ],
   [
    "轻声",
    "in a soft voice",
    "adv",
    "qīngshēng"
   ],
   [
    "决定性",
    "decisive",
    "adj",
    "juédìngxìng"
   ],
   [
    "变革",
    "transformation; change",
    "n",
    "biàngé"
   ]
  ],
  "grammar": {
   "title": "Building a public appeal",
   "summary": "我们需要开发新的能源、创造新的工作岗位，我们需要修建新学校，应对众多威胁、修复与许多国家的盟友关系。 means “We need to develop new energy, create new jobs, build new schools, confront many threats, and repair alliances with many countries.” and illustrates how to analyze how a speech organizes collective action, priorities, and a closing response.",
   "body": [
    "The sentence beginning **我们需要开发新的能源、创造新的工作岗位** repeats **我们需要** before continuing its list. Repetition gives a listener an audible organizing point. The coordinated actions make a program of work concrete; they do not, on their own, explain how it will be accomplished.",
    "In the Olympic example, **不是胜利，而是参与** replaces a familiar priority with another. The next pair, **不是成功，而是奋斗**, extends that revaluation to life, and **并不是征服，而是奋力拼搏** closes it with an intensified effort phrase. The target is what matters most, not a factual claim that victory never occurs.",
    "**我们必须学会像兄弟一样共同生活，要么就像傻子一样同归于尽。** presents stark alternatives to press the audience toward cooperation. **希望就是当整个世界都在说“不“的时候轻声地说“还有可能”。** instead uses a quiet voice against a collective refusal. These are persuasive framings; neither should be mistaken for an exhaustive factual account of all possible outcomes.",
    "In the passage beginning **如果外頭還有人懷疑**, repeated **懷疑** clauses delay the main response until **今夜，就是你們要的答案。** The delay creates anticipation, then the short ending answers the accumulated doubts. The election sentence beginning **已经过去了很长时间** similarly contrasts a long wait with a decisive present. Read both as supplied speech excerpts, not as reports about a current election."
   ],
   "ex": [
    [
     "我们需要开发新的能源、创造新的工作岗位，我们需要修建新学校，应对众多威胁、修复与许多国家的盟友关系。",
     "Wǒmen xūyào kāifā xīn de néngyuán, chuàngzào xīn de gōngzuò gǎngwèi, wǒmen xūyào xiūjiàn xīn xuéxiào, yìngduì zhòngduō wēixié, xiūfù yǔ xǔduō guójiā de méngyǒu guānxì. — We need to develop new energy, create new jobs, build new schools, confront many threats, and repair alliances with many countries."
    ],
    [
     "奥运会最重要的不是胜利，而是参与；正如在生活中最重要的事情不是成功，而是奋斗；但最本质的事情并不是征服，而是奋力拼搏。",
     "Àoyùnhuì zuì zhòngyào de bú shì shènglì, ér shì cānyù; zhèngrú zài shēnghuó zhōng zuì zhòngyào de shìqing bú shì chénggōng, ér shì fèndòu; dàn zuì běnzhì de shìqing bìng bú shì zhēngfú, ér shì fènlì pīnbó. — What matters most in the Olympic Games is not victory but participation; just as in life it is not success but struggle; the essential thing is not conquest but striving with all one’s strength."
    ],
    [
     "我们必须学会像兄弟一样共同生活，要么就像傻子一样同归于尽。",
     "Wǒmen bìxū xuéhuì xiàng xiōngdì yíyàng gòngtóng shēnghuó, yàome jiù xiàng shǎzi yíyàng tóngguīyújìn. — We must learn to live together as brothers, or perish together as fools."
    ],
    [
     "希望就是当整个世界都在说“不“的时候轻声地说“还有可能”。",
     "Xīwàng jiù shì dāng zhěng ge shìjiè dōu zài shuō “bù” de shíhou qīngshēng de shuō “hái yǒu kěnéng”. — Hope is saying softly “there is still a possibility” when the whole world is saying “no.”"
    ],
    [
     "已经过去了很长时间，但是今晚，由于我们今天在这场选举所采取的行动，在这个决定性的时候，变革来到了美国。",
     "Yǐjīng guòqù le hěn cháng shíjiān, dànshì jīnwǎn, yóuyú wǒmen jīntiān zài zhè chǎng xuǎnjǔ suǒ cǎiqǔ de xíngdòng, zài zhè ge juédìngxìng de shíhou, biàngé láidào le Měiguó. — It has been a long time, but tonight, because of the action we took in this election today, at this decisive moment, change has come to America."
    ],
    [
     "如果外頭還有人懷疑，美國是否真的是任何事都可能發生的地方，懷疑我們開國先賢的夢想今天是否依然存在，懷疑我們民主的力量；今夜，就是你們要的答案。",
     "Rúguǒ wàitou hái yǒu rén huáiyí, Měiguó shìfǒu zhēn de shì rènhé shì dōu kěnéng fāshēng de dìfang, huáiyí wǒmen kāiguó xiānxián de mèngxiǎng jīntiān shìfǒu yīrán cúnzài, huáiyí wǒmen mínzhǔ de lìliang; jīnyè, jiù shì nǐmen yào de dá’àn. — If anyone out there still doubts whether America is a place where anything can happen, whether the founders’ dream still exists, or the power of our democracy, tonight is the answer you seek."
    ]
   ],
   "drills": [
    [
     "Say in Mandarin Chinese: We need to develop new energy, create new jobs, build new schools, confront many threats, and repair alliances with many countries.",
     [
      "我们需要开发新的能源、创造新的工作岗位，我们需要修建新学校，应对众多威胁、修复与许多国家的盟友关系。"
     ]
    ],
    [
     "Say in Mandarin Chinese: What matters most in the Olympic Games is not victory but participation; just as in life it is not success but struggle; the essential thing is not conquest but striving with all one’s strength.",
     [
      "奥运会最重要的不是胜利，而是参与；正如在生活中最重要的事情不是成功，而是奋斗；但最本质的事情并不是征服，而是奋力拼搏。"
     ]
    ],
    [
     "Say in Mandarin Chinese: We must learn to live together as brothers, or perish together as fools.",
     [
      "我们必须学会像兄弟一样共同生活，要么就像傻子一样同归于尽。"
     ]
    ],
    [
     "Say in Mandarin Chinese: Hope is saying softly “there is still a possibility” when the whole world is saying “no.”",
     [
      "希望就是当整个世界都在说“不“的时候轻声地说“还有可能”。"
     ]
    ],
    [
     "Say in Mandarin Chinese: It has been a long time, but tonight, because of the action we took in this election today, at this decisive moment, change has come to America.",
     [
      "已经过去了很长时间，但是今晚，由于我们今天在这场选举所采取的行动，在这个决定性的时候，变革来到了美国。"
     ]
    ]
   ],
   "mistake": [
    "奥运会最重要的是胜利，不是参与。",
    "奥运会最重要的不是胜利，而是参与；正如在生活中最重要的事情不是成功，而是奋斗；但最本质的事情并不是征服，而是奋力拼搏。",
    "For a faithful account of the speaker’s priorities, the first sentence reverses the argument. The source values participation above victory and then extends that distinction through two further contrasts. The error is interpretive, not grammatical."
   ]
  },
  "dialogue": {
   "title": "Building a public appeal: a conversation",
   "lines": [
    [
     "A",
     "我们需要修建新学校。",
     "Wǒmen xūyào xiūjiàn xīn xuéxiào. — We need to build new schools."
    ],
    [
     "B",
     "我们也需要创造新的工作岗位。",
     "Wǒmen yě xūyào chuàngzào xīn de gōngzuò gǎngwèi. — We also need to create new jobs."
    ],
    [
     "A",
     "我认为参与很重要。",
     "Wǒ rènwéi cānyù hěn zhòngyào. — I think participation matters."
    ],
    [
     "B",
     "我们需要共同生活。",
     "Wǒmen xūyào gòngtóng shēnghuó. — We need to live together."
    ],
    [
     "A",
     "还有可能吗？",
     "Hái yǒu kěnéng ma? — Is there still a possibility?"
    ],
    [
     "B",
     "希望就是当整个世界都在说“不“的时候轻声地说“还有可能”。",
     "Xīwàng jiù shì dāng zhěng ge shìjiè dōu zài shuō “bù” de shíhou qīngshēng de shuō “hái yǒu kěnéng”. — Hope is saying softly “there is still a possibility” when the whole world is saying “no.”"
    ]
   ],
   "qs": [
    {
     "q": "Which two practical goals do the speakers name first?",
     "a": [
      "Building new schools and creating new jobs."
     ]
    }
   ]
  }
 }
]);
