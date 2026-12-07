import { advBlock } from './_adv.js';

// Cantonese B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_YUE_3 = advBlock('yue', 51, [
 {
  "level": "C1",
  "title": "點解呀？ … 噉解: paraphrasing and summing up",
  "goal": "Explain what a word means, report the gist of an article in your own words, and correct someone who has misread it.",
  "can": [
   "I can explain a word with … 噉解, 叫做 and 所謂.",
   "I can give the gist of a text with 大概 and 大致上.",
   "I can correct a wrong paraphrase with 我唔係咁嘅意思."
  ],
  "words": [
   [
    "噉解",
    "that is the meaning (after an explanation)",
    "phrase",
    "gam2 gaai2"
   ],
   [
    "叫做",
    "to be called",
    "v",
    "giu3 zou6"
   ],
   [
    "所謂",
    "so-called; what is meant by",
    "adj",
    "so2 wai6"
   ],
   [
    "本身",
    "in itself, originally",
    "adv",
    "bun2 san1"
   ],
   [
    "靈魂",
    "soul",
    "n",
    "ling4 wan4"
   ],
   [
    "作者",
    "author",
    "n",
    "zok3 ze2"
   ],
   [
    "文章",
    "article, essay",
    "n",
    "man⁴ zoeng¹"
   ],
   [
    "內容",
    "content",
    "n",
    "noi⁶ jung⁴"
   ],
   [
    "表達方法",
    "way of expressing something",
    "n",
    "biu2 daat6 fong1 faat3"
   ],
   [
    "大概",
    "roughly, in outline",
    "adv",
    "daai6 koi3"
   ],
   [
    "大致上",
    "on the whole, broadly",
    "adv",
    "daai6 zi3 soeng6"
   ],
   [
    "解釋",
    "to explain; explanation",
    "v",
    "gaai2 sik1"
   ],
   [
    "結論",
    "conclusion",
    "n",
    "git3 leon6"
   ],
   [
    "老作",
    "to make up, to invent (a story, a word)",
    "v",
    "lou5 zok3"
   ],
   [
    "鰥夫",
    "widower",
    "n",
    "gwaan1 fu1"
   ]
  ],
  "grammar": {
   "title": "Paraphrase and gist: 噉解, 叫做, 所謂, 大概",
   "summary": "Put the explanation before 噉解: 「Löyly」呢個字本身係「靈魂」咁解。 (Originally, the word “löyly” meant soul.)",
   "body": [
    "To ask what a word means, say **點解呀？** after it: **嗰個字點解呀？** (What does that word mean?) Elsewhere 點解 means “why”; here the subject is a word, so it asks for the meaning.",
    "To answer, use X + 係 or 啫係 + explanation + **噉解**: **英式英文嘅「to get the sack」啫係俾人炒魷魚噉解。** (In British English, “to get the sack” means to be fired.) You will also see it written **咁解**, as in the “löyly” example; the corpus has both spellings.",
    "**叫做** goes the other way, from the description to the name: **死咗老婆嘅人叫做鰥夫。** (A man whose wife is dead is called a widower.) **所謂** picks up a word so that you can say what it really amounts to: **所謂「我」，係我眼中嘅你眼中嘅我。** (What is called “I” is who I think you think I am.)",
    "When you give only the gist, say so. **大概** marks an outline, not the details: **都大概知道咗成件事嘅來龍去脈** (I get the general picture of the whole affair). **大致上** (broadly) does the same job in the reading text.",
    "If someone sums you up wrongly, reject the paraphrase first: **我唔係咁嘅意思。** (That’s not what I meant.) Then say it again in other words."
   ],
   "ex": [
    [
     "「Löyly」呢個字本身係「靈魂」咁解。",
     "“Löyly” ni1 go3 zi6 bun2 san1 hai6 “ling4 wan4” gam2 gaai2. — Originally, the word “löyly” meant soul."
    ],
    [
     "英式英文嘅「to get the sack」啫係俾人炒魷魚噉解。",
     "jing1 sik1 jing1 man2 ge3 “to get the sack” zik1 hai6 bei2 jan4 caau2 jau4 jyu2 gam2 gaai2. — In British English, “to get the sack” means to be fired from your job."
    ],
    [
     "死咗老婆嘅人叫做鰥夫。",
     "sei2 zo2 lou5 po4 ge3 jan4 giu3 zou6 gwaan1 fu1. — A man whose wife is dead is called a widower."
    ],
    [
     "你眼中嘅我並唔係我；我眼中嘅我亦都唔係我。所謂「我」，係我眼中嘅你眼中嘅我。",
     "nei5 ngaan5 zung1 ge3 ngo5 bing6 m4 hai6 ngo5; ngo5 ngaan5 zung1 ge3 ngo5 jik6 dou1 m4 hai6 ngo5. so2 wai6 “ngo5”, hai6 ngo5 ngaan5 zung1 ge3 nei5 ngaan5 zung1 ge3 ngo5. — I am not who you think I am; I am not who I think I am; I am who I think you think I am."
    ],
    [
     "雖然我淨係喺網上睇咗幾篇新聞，但係都大概知道咗成件事嘅來龍去脈。",
     "seoi1 jin4 ngo5 zing6 hai6 hai2 mong5 soeng6 tai2 zo2 gei2 pin1 san1 man2, daan6 hai6 dou1 daai6 koi3 zi1 dou3 zo2 seng4 gin6 si6 ge3 loi4 lung4 heoi3 mak6. — I’ve only read a few news items online, but I get the general picture of the whole affair."
    ],
    [
     "我唔係咁嘅意思。",
     "ngo5 m4 hai6 gam2 ge3 ji3 si1. — That’s not what I meant."
    ]
   ],
   "drills": [
    [
     "Ask in Cantonese, with 嗰個字: What does that word mean?",
     [
      "嗰個字點解呀？",
      "嗰個字點解？"
     ]
    ],
    [
     "Say in Cantonese: That’s not what I meant.",
     [
      "我唔係咁嘅意思。",
      "我唔係噉嘅意思。"
     ]
    ],
    [
     "Say in Cantonese, with 叫做: A man whose wife is dead is called a widower.",
     [
      "死咗老婆嘅人叫做鰥夫。"
     ]
    ],
    [
     "Say in Cantonese, with 重要過: What one says (content) is more important than how one says it (way of expressing it).",
     [
      "內容重要過表達方法。"
     ]
    ],
    [
     "Ask in Cantonese, starting with 而家: Has any conclusion been reached?",
     [
      "而家有無咩結論？",
      "而家有冇咩結論？"
     ]
    ],
    [
     "Complete with the phrase that closes an explanation of meaning: 英式英文嘅「to get the sack」啫係俾人炒魷魚___。",
     [
      "噉解",
      "咁解"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "呢篇文章講咩？",
   "lines": [
    [
     "A",
     "你有冇睇過呢篇文章呀？",
     "nei5 jau5 mou5 tai2 gwo3 ni1 pin1 man4 zoeng1 aa3? — Have you read this article?"
    ],
    [
     "B",
     "睇咗。作者大致上係話，內容重要過表達方法。",
     "tai2 zo2. zok3 ze2 daai6 zi3 soeng6 hai6 waa6, noi6 jung4 zung6 jiu3 gwo3 biu2 daat6 fong1 faat3. — Yes. Broadly, the author says that content matters more than the way you express it."
    ],
    [
     "A",
     "噉啫係點寫都冇所謂？",
     "gam2 zik1 hai6 dim2 se2 dou1 mou5 so2 wai6? — So it doesn’t matter how you write?"
    ],
    [
     "B",
     "我唔係咁嘅意思。佢係話，你要有自己嘅諗法。",
     "ngo5 m4 hai6 gam2 ge3 ji3 si1. keoi5 hai6 waa6, nei5 jiu3 jau5 zi6 gei2 ge3 nam2 faat3. — That’s not what I meant. The author is saying you need ideas of your own."
    ],
    [
     "A",
     "噉「表達方法」點解呀？",
     "gam2 “biu2 daat6 fong1 faat3” dim2 gaai2 aa3? — Then what does “way of expressing” mean?"
    ],
    [
     "B",
     "啫係你點樣講、點樣寫噉解。",
     "zik1 hai6 nei5 dim2 joeng2 gong2, dim2 joeng2 se2 gam2 gaai2. — It means how you say it and how you write it."
    ],
    [
     "A",
     "哦，噉我大概明喇。",
     "o4, gam2 ngo5 daai6 koi3 ming4 laa3. — Oh, then I get the general idea."
    ],
    [
     "B",
     "唔好意思，我都知我解釋得好差，但係你明就得啦。",
     "m4 hou2 ji3 si1, ngo5 dou1 zi1 ngo5 gaai2 sik1 dak1 hou2 caa1, daan6 hai6 nei5 ming4 zau6 dak1 laa1. — Sorry, that was a terrible explanation, but you get the idea."
    ]
   ],
   "qs": [
    {
     "q": "According to the article, what matters more than the way you express something?",
     "a": [
      "content",
      "the content",
      "what you say"
     ]
    },
    {
     "q": "What does the author say you need?",
     "a": [
      "ideas of your own",
      "your own ideas",
      "your own idea"
     ]
    },
    {
     "q": "What does B say about the explanation?",
     "a": [
      "it was terrible",
      "it was bad",
      "it was a terrible explanation"
     ]
    }
   ]
  },
  "text": {
   "title": "用自己嘅說話講返一篇文章",
   "kind": "Opinion",
   "paras": [
    [
     "用自己嘅說話講返一篇文章嘅內容，係咪好簡單？其實唔係。你一定要明白作者嘅意思，先可以解釋俾人聽。",
     "jung6 zi6 gei2 ge3 syut3 waa6 gong2 faan1 jat1 pin1 man4 zoeng1 ge3 noi6 jung4, hai6 mai6 hou2 gaan2 daan1? kei4 sat6 m4 hai6. nei5 jat1 ding6 jiu3 ming4 baak6 zok3 ze2 ge3 ji3 si1, sin1 ho2 ji5 gaai2 sik1 bei2 jan4 teng1. — Is it easy to retell the content of an article in your own words? Actually, it isn’t. You must understand what the author means before you can explain it to others."
    ],
    [
     "如果你淨係睇咗幾句，你可能大概知道件事，但係未必知道作者嘅諗法。有時啲字本身根本冇意思：「嗰個字點解呀？」「哦，冇意思㗎，老作出嚟扮法文㗎咋。」",
     "jyu4 gwo2 nei5 zing6 hai6 tai2 zo2 gei2 geoi3, nei5 ho2 nang4 daai6 koi3 zi1 dou3 gin6 si6, daan6 hai6 mei6 bit1 zi1 dou3 zok3 ze2 ge3 nam2 faat3. jau5 si4 di1 zi6 bun2 san1 gan1 bun2 mou5 ji3 si1: “go2 go3 zi6 dim2 gaai2 aa3?” “o4, mou5 ji3 si1 gaa3, lou5 zok3 ceot1 lai4 baan6 faat3 man2 gaa3 zaa3.” — If you have only read a few sentences, you may know roughly what happened, but you won’t necessarily know what the author thinks. Sometimes a word has no meaning at all: “What does that word mean?” “Oh, it doesn’t mean anything. It’s just made up to sound like French.”"
    ],
    [
     "最後，唔好將自己嘅睇法當係作者嘅睇法。總之，你要講佢嘅意思，唔係講你嘅意思。你未必同意佢，但係至少要講得啱。",
     "zeoi3 hau6, m4 hou2 zoeng1 zi6 gei2 ge3 tai2 faat3 dong3 hai6 zok3 ze2 ge3 tai2 faat3. zung2 zi1, nei5 jiu3 gong2 keoi5 ge3 ji3 si1, m4 hai6 gong2 nei5 ge3 ji3 si1. nei5 mei6 bit1 tung4 ji3 keoi5, daan6 hai6 zi3 siu2 jiu3 gong2 dak1 ngaam1. — Finally, don’t take your own view for the author’s view. In short, you should say what the author means, not what you mean. You may not agree, but at least you must report it correctly."
    ]
   ],
   "qs": [
    {
     "q": "What must you do before you can explain an article to others?",
     "a": [
      "understand what the author means",
      "understand the author",
      "understand the author's meaning"
     ]
    },
    {
     "q": "In the joke, which language was the made-up word meant to sound like?",
     "a": [
      "French"
     ]
    },
    {
     "q": "Whose view should you not present as the author’s?",
     "a": [
      "your own",
      "your own view",
      "yours"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Choose an article or a news story you have read and summarise it in spoken-style Cantonese for a friend who hasn’t seen it (about 150–180 characters). Give the main point, explain one key term, rule out one possible misreading, and end with your own view.",
   "sub": "Keep the author’s view and your own apart. Use 大致上 or 大概 for the gist and 所謂 or … 噉解 for the term.",
   "use": [
    "作者",
    "內容",
    "大致上"
   ],
   "model": [
    "我尋日睇咗一篇好有意思嘅文章，內容大致上係話，你講乜嘢重要過你點樣講。所謂「內容」，就係你想講嘅嘢；「表達方法」就係你點樣講噉解。作者認為有好多人唔知自己想講乜嘢，所以佢哋寫嘅嘢冇人想睇。佢唔係話點寫都冇所謂，而係話你一定要有自己嘅諗法。我唔係完全同意佢嘅睇法，因為如果你寫得唔夠清楚，人哋就唔會明白你嘅意思。但係我覺得佢都解釋得好清楚。",
    "It gives the gist first, defines both key terms, rules out a misreading with 唔係 … 而係 …, and keeps the writer’s own view (我唔係完全同意 …) for the end. The article is invented for the exercise."
   ]
  }
 }
]);
