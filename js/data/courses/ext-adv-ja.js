import { advBlock } from './_adv.js';

// Japanese B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_JA = advBlock('ja', 27, [
 {
  "level": "B2",
  "title": "Unreal outcomes and missed chances",
  "goal": "Express regret about an unreal past and distinguish it from a wish about the present.",
  "can": [
   "Use 着いていれば with 出来ただろう to imagine an unreal past result.",
   "Use よかったのに and だったらいいのに to distinguish missed chances from wished-for situations."
  ],
  "words": [
   [
    "着いていれば",
    "if I had arrived",
    "phrase",
    "tsuite ireba"
   ],
   [
    "出来ただろう",
    "could probably have done; could have done in this counterfactual",
    "phrase",
    "dekita darō"
   ],
   [
    "来てくれたら",
    "if you had come for me",
    "phrase",
    "kite kuretara"
   ],
   [
    "よかったのに",
    "I wish it had been so",
    "phrase",
    "yokatta noni"
   ],
   [
    "言ってたこと",
    "what someone was saying",
    "phrase",
    "itteta koto"
   ],
   [
    "全部",
    "all of it",
    "n",
    "zenbu"
   ],
   [
    "嘘",
    "lie",
    "n",
    "uso"
   ],
   [
    "だったらいいのに",
    "I wish it were",
    "phrase",
    "dattara ii noni"
   ],
   [
    "会えたら",
    "if I could have met",
    "phrase",
    "aetara"
   ],
   [
    "無礼",
    "rudeness; rude",
    "n",
    "burei"
   ]
  ],
  "grammar": {
   "title": "Counterfactual results and regret",
   "summary": "彼女に会えたらよかったのに。 expresses the missed chance “I wish I had seen her.”",
   "body": [
    "A past possibility can be presented as unreal rather than as an open plan. In “もっと早く着いていれば、私はケレーに会うことが出来ただろう。”, **着いていれば** supplies the unreal earlier arrival, while **出来ただろう** imagines the meeting that would have been possible. Read the condition and its consequence together; the sentence does not announce a future appointment.",
    "Regret can leave the desired outcome implicit. “彼女に会えたらよかったのに。” combines **会えたら** with **よかったのに** to wish for a meeting that did not happen. In “もっと早く来てくれたらよかったのに。”, the same ending directs the regret toward the listener’s late arrival, so it can carry a reproach.",
    "The wished-for situation need not be a missed action. “トムの言ってたことが全部嘘だったらいいのに。” uses **だったらいいのに** to wish that Tom’s words were all false. Compare its **いい** with the **よかった** of the missed meeting: preserve that distinction when choosing between these attested sentences.",
    "A hypothetical change of viewpoint can support criticism. “私が君だったら、そんな無礼なことをしたりしないでしょう。” places the speaker in the listener’s position through **私が君だったら**. The imagined response is refusing such rude conduct; it does not say the speaker actually became the other person."
   ],
   "ex": [
    [
     "もっと早く着いていれば、私はケレーに会うことが出来ただろう。",
     "Motto hayaku tsuite ireba, watashi wa Kerē ni au koto ga dekita darō. — Had I arrived earlier, I could have seen Kelly."
    ],
    [
     "もっと早く来てくれたらよかったのに。",
     "Motto hayaku kite kuretara yokatta noni. — I wish you'd come sooner."
    ],
    [
     "トムの言ってたことが全部嘘だったらいいのに。",
     "Tomu no itteta koto ga zenbu uso dattara ii noni. — I wish everything Tom said was a lie."
    ],
    [
     "彼女に会えたらよかったのに。",
     "Kanojo ni aetara yokatta noni. — I wish I had seen her."
    ],
    [
     "私が君だったら、そんな無礼なことをしたりしないでしょう。",
     "Watashi ga kimi dattara, sonna burei na koto o shitari shinai deshō. — Were I you, I would not do such a rude thing."
    ]
   ],
   "drills": [
    [
     "Say in Japanese: Had I arrived earlier, I could have seen Kelly.",
     [
      "もっと早く着いていれば、私はケレーに会うことが出来ただろう。"
     ]
    ],
    [
     "Address the late arrival directly: I wish you had come sooner.",
     [
      "もっと早く来てくれたらよかったのに。"
     ]
    ],
    [
     "Express this wish: I wish everything Tom said was a lie.",
     [
      "トムの言ってたことが全部嘘だったらいいのに。"
     ]
    ],
    [
     "Express the missed opportunity: I wish I had seen her.",
     [
      "彼女に会えたらよかったのに。"
     ]
    ],
    [
     "Give the full hypothetical criticism: Were I you, I would not do such a rude thing.",
     [
      "私が君だったら、そんな無礼なことをしたりしないでしょう。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After a missed meeting",
   "lines": [
    [
     "A",
     "もっと早く来てくれたらよかったのに。",
     "Motto hayaku kite kuretara yokatta noni. — I wish you'd come sooner."
    ],
    [
     "B",
     "彼女に会えたらよかったのに。",
     "Kanojo ni aetara yokatta noni. — I wish I had seen her."
    ],
    [
     "A",
     "なんでそう思うの？",
     "Nande sō omou no? — Why do you think so?"
    ],
    [
     "B",
     "もっと早く着いていれば、私はケレーに会うことが出来ただろう。",
     "Motto hayaku tsuite ireba, watashi wa Kerē ni au koto ga dekita darō. — Had I arrived earlier, I could have seen Kelly."
    ],
    [
     "A",
     "今、私が言ったことは気にしないで。",
     "Ima, watashi ga itta koto wa ki ni shinaide. — Never mind what I just said."
    ],
    [
     "B",
     "ありがとう。",
     "Arigatō. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What would an earlier arrival have made possible?",
     "a": [
      "Seeing Kelly.",
      "A meeting with Kelly."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Turning actions into subjects",
  "goal": "Treat an action or an entire clause as the object of a judgment or a definition.",
  "can": [
   "Use こと to package an action as a noun-like unit.",
   "Distinguish ことを, ことが and ことなの in the supplied statements."
  ],
  "words": [
   [
    "特技",
    "special talent",
    "n",
    "tokugi"
   ],
   [
    "友達になれちゃうこと",
    "being able to become friends readily",
    "phrase",
    "tomodachi ni narechau koto"
   ],
   [
    "身につける",
    "acquire; master",
    "v",
    "mi ni tsukeru"
   ],
   [
    "忍耐",
    "patience; endurance",
    "n",
    "nintai"
   ],
   [
    "努力",
    "effort",
    "n",
    "doryoku"
   ],
   [
    "警察官",
    "police officer",
    "n",
    "keisatsukan"
   ],
   [
    "職務",
    "official duty",
    "n",
    "shokumu"
   ],
   [
    "捕らえる",
    "catch; apprehend",
    "v",
    "toraeru"
   ],
   [
    "書物",
    "books; written works",
    "n",
    "shomotsu"
   ],
   [
    "楽しみ",
    "pleasure; enjoyment",
    "n",
    "tanoshimi"
   ]
  ],
  "grammar": {
   "title": "Nominalised actions in definitions and evaluations",
   "summary": "警察官の重要な職務の１つはどろぼうを捕らえることである。 defines a police duty as “catching thieves.”",
   "body": [
    "Nominalisation lets an action fill a role normally occupied by a noun. In “警察官の重要な職務の１つはどろぼうを捕らえることである。”, **どろぼうを捕らえること** is the action used to define a duty. Keep the thief inside the action phrase: the definition concerns catching thieves, not merely the thieves themselves.",
    "The particle after the nominalised action shows how the larger sentence uses it. In “英語を話すときに間違う事を恐れてはいけません。”, **間違う事を** makes making mistakes the object of fear. The source writes the nominaliser as **事** here and **こと** in the police example; both examples package an action for the larger statement.",
    "A nominalised clause can also identify a personal attribute. “私の特技は、いつでもどこでも誰とでも友達になれちゃうことなの。” puts the whole ability to make friends before **ことなの**. Its scope includes whenever, wherever and with anyone; the talent is not a single friendship. Preserve that scope when explaining the sentence.",
    "Look beyond the action phrase to see what the writer evaluates. “一つの技術を身につけるだけでも、大変な忍耐と、努力が必要です。” evaluates the resources needed even for one skill. In “私達は書物から大きな楽しみを得ることができる。”, **楽しみを得ること** is the action whose possibility is asserted. These examples connect concrete actions to abstract ideas such as effort and pleasure."
   ],
   "ex": [
    [
     "警察官の重要な職務の１つはどろぼうを捕らえることである。",
     "Keisatsukan no jūyō na shokumu no hitotsu wa dorobō o toraeru koto de aru. — An important function of policemen is to catch thieves."
    ],
    [
     "英語を話すときに間違う事を恐れてはいけません。",
     "Eigo o hanasu toki ni machigau koto o osorete wa ikemasen. — Don't be afraid to make mistakes when speaking English."
    ],
    [
     "私の特技は、いつでもどこでも誰とでも友達になれちゃうことなの。",
     "Watashi no tokugi wa, itsudemo dokodemo dare to demo tomodachi ni narechau koto na no. — My special talent is that I become friends with anybody, anywhere, anytime."
    ],
    [
     "一つの技術を身につけるだけでも、大変な忍耐と、努力が必要です。",
     "Hitotsu no gijutsu o mi ni tsukeru dake demo, taihen na nintai to, doryoku ga hitsuyō desu. — To master even a single skill requires an extraordinary amount of patience and effort."
    ],
    [
     "私達は書物から大きな楽しみを得ることができる。",
     "Watashitachi wa shomotsu kara ōkina tanoshimi o eru koto ga dekiru. — We can derive great pleasure from books."
    ]
   ],
   "drills": [
    [
     "Define the duty exactly: An important function of policemen is to catch thieves.",
     [
      "警察官の重要な職務の１つはどろぼうを捕らえることである。"
     ]
    ],
    [
     "Say: Do not be afraid to make mistakes when speaking English.",
     [
      "英語を話すときに間違う事を恐れてはいけません。"
     ]
    ],
    [
     "Describe the full talent: My special talent is that I become friends with anybody, anywhere, anytime.",
     [
      "私の特技は、いつでもどこでも誰とでも友達になれちゃうことなの。"
     ]
    ],
    [
     "Say: To master even a single skill requires an extraordinary amount of patience and effort.",
     [
      "一つの技術を身につけるだけでも、大変な忍耐と、努力が必要です。"
     ]
    ],
    [
     "Say: We can derive great pleasure from books.",
     [
      "私達は書物から大きな楽しみを得ることができる。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Discussing language learning",
   "lines": [
    [
     "A",
     "英語を話すときに間違う事を恐れてはいけません。",
     "Eigo o hanasu toki ni machigau koto o osorete wa ikemasen. — Don't be afraid to make mistakes when speaking English."
    ],
    [
     "B",
     "なんでそう思うの？",
     "Nande sō omou no? — Why do you think so?"
    ],
    [
     "A",
     "一つの技術を身につけるだけでも、大変な忍耐と、努力が必要です。",
     "Hitotsu no gijutsu o mi ni tsukeru dake demo, taihen na nintai to, doryoku ga hitsuyō desu. — To master even a single skill requires an extraordinary amount of patience and effort."
    ],
    [
     "B",
     "私もそう思う。",
     "Watashi mo sō omou. — I think so, too."
    ],
    [
     "A",
     "私達は書物から大きな楽しみを得ることができる。",
     "Watashitachi wa shomotsu kara ōkina tanoshimi o eru koto ga dekiru. — We can derive great pleasure from books."
    ],
    [
     "B",
     "私もそんな気がする。",
     "Watashi mo sonna ki ga suru. — I think so, too."
    ]
   ],
   "qs": [
    {
     "q": "What does mastering even one skill require?",
     "a": [
      "Patience and effort.",
      "Extraordinary patience and effort."
     ]
    }
   ]
  },
  "text": {
   "title": "Learning, effort and enjoyment",
   "kind": "Opinion",
   "paras": [
    [
     "一つの技術を身につけるだけでも、大変な忍耐と、努力が必要です。英語を話すときに間違う事を恐れてはいけません。",
     "Hitotsu no gijutsu o mi ni tsukeru dake demo, taihen na nintai to, doryoku ga hitsuyō desu. Eigo o hanasu toki ni machigau koto o osorete wa ikemasen. — To master even a single skill requires an extraordinary amount of patience and effort. Don't be afraid to make mistakes when speaking English."
    ],
    [
     "私達は書物から大きな楽しみを得ることができる。学生は自由な時間を出来るだけ有効に利用すべきだ。",
     "Watashitachi wa shomotsu kara ōkina tanoshimi o eru koto ga dekiru. Gakusei wa jiyū na jikan o dekiru dake yūkō ni riyō subeki da. — We can derive great pleasure from books. Students should make the most of their free time."
    ],
    [
     "私の特技は、いつでもどこでも誰とでも友達になれちゃうことなの。一つの技術を身につけるだけでも、大変な忍耐と、努力が必要です。",
     "Watashi no tokugi wa, itsudemo dokodemo dare to demo tomodachi ni narechau koto na no. Hitotsu no gijutsu o mi ni tsukeru dake demo, taihen na nintai to, doryoku ga hitsuyō desu. — My special talent is that I become friends with anybody, anywhere, anytime. To master even a single skill requires an extraordinary amount of patience and effort."
    ]
   ],
   "qs": [
    {
     "q": "What do the first and last paragraphs say learning requires?",
     "a": [
      "Patience and effort."
     ]
    },
    {
     "q": "What does the middle paragraph connect with enjoyment from books?",
     "a": [
      "Using free time effectively."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a Japanese reflection on learning a skill, aiming for the detail of an 80–150-word English paragraph. Explain what learning demands, how to respond to mistakes, and what pleasure study can offer. Use only the supplied language; develop the connection between the ideas instead of adding unfamiliar vocabulary.",
   "sub": "A good answer packages actions with こと or 事 and connects effort, mistakes and enjoyment in a clear order.",
   "use": [
    "身につける",
    "忍耐",
    "書物"
   ],
   "model": [
    "一つの技術を身につけるだけでも、大変な忍耐と努力が必要です。例えば、英語を上手に話すことは、一日や二日でできることではありません。毎日少しずつ練習することが大切です。もちろん、間違うこともあります。しかし、英語を話すときに間違う事を恐れてはいけません。間違いに気づくことは、上達するための第一歩だからです。そして、勉強は苦しいことばかりではありません。私達は書物から大きな楽しみを得ることができます。昨日は読めなかった文が今日は読めるということが、私の一番の喜びです。",
    "The model moves from the demands of learning to mistakes and then to enjoyment; 話すこと, 間違う事 and 気づくこと turn each action into a subject or an object, and the polite style is kept throughout."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Calibrating a claim",
  "goal": "Separate an inference from an assertion and limit how much of a claim you endorse.",
  "can": [
   "Use ようだ and ようです to present an inference.",
   "Use ある程度まで to limit truth or agreement."
  ],
  "words": [
   [
    "ある程度まで",
    "to some extent",
    "phrase",
    "aru teido made"
   ],
   [
    "うわさ",
    "rumor",
    "n",
    "uwasa"
   ],
   [
    "真実",
    "truth",
    "n",
    "shinjitsu"
   ],
   [
    "意見",
    "opinion",
    "n",
    "iken"
   ],
   [
    "賛成",
    "agreement; approval",
    "n",
    "sansei"
   ],
   [
    "現在",
    "the present; currently",
    "n",
    "genzai"
   ],
   [
    "気に入っている",
    "like; be pleased with",
    "phrase",
    "ki ni itte iru"
   ],
   [
    "合格",
    "passing an examination",
    "n",
    "gōkaku"
   ],
   [
    "占星学",
    "astrology",
    "n",
    "senseigaku"
   ],
   [
    "科学的な根拠",
    "scientific basis",
    "phrase",
    "kagakuteki na konkyo"
   ]
  ],
  "grammar": {
   "title": "Inference and bounded endorsement",
   "summary": "私はある程度まで君の意見に賛成します。 means “I agree with your opinion to some extent,” not an unrestricted endorsement.",
   "body": [
    "A claim about somebody else can be presented as an inference. In “田中さんは試験に合格したようだ。”, **合格したようだ** presents the conclusion that Tanaka passed as something that seems true. The past event is inside the inference; the sentence does not identify what evidence the speaker has.",
    "Inference can concern an ongoing attitude as well as a completed event. “彼は現在の仕事が気に入っているようだ。” uses **気に入っているようだ** for an apparent liking of a current job. Compare this with **合格したようだ** in the Tanaka sentence: retain the event’s time and state inside the hedge.",
    "Limit the extent of a claim without turning it into a yes-or-no probability. “そのうわさはある程度まで真実である。” says the rumor is true **ある程度まで**. “私はある程度まで君の意見に賛成します。” uses the same phrase to limit agreement. In these examples, partial truth and partial endorsement are distinct from saying that a whole proposition merely seems true.",
    "A hedge has a local scope within a longer sentence. In “占星学は科学的な根拠もないのに、とても人気があって、占星学は信じている人が多いようです。”, **多いようです** qualifies the apparent number of believers. Do not automatically apply that final qualification to every earlier claim about astrology in the sentence."
   ],
   "ex": [
    [
     "田中さんは試験に合格したようだ。",
     "Tanaka-san wa shiken ni gōkaku shita yō da. — It seems that Mr Tanaka has passed the exam."
    ],
    [
     "彼は現在の仕事が気に入っているようだ。",
     "Kare wa genzai no shigoto ga ki ni itte iru yō da. — It seems that he likes his present job."
    ],
    [
     "そのうわさはある程度まで真実である。",
     "Sono uwasa wa aru teido made shinjitsu de aru. — The rumor is true to some extent."
    ],
    [
     "私はある程度まで君の意見に賛成します。",
     "Watashi wa aru teido made kimi no iken ni sansei shimasu. — I agree with what you say to some extent."
    ],
    [
     "占星学は科学的な根拠もないのに、とても人気があって、占星学は信じている人が多いようです。",
     "Senseigaku wa kagakuteki na konkyo mo nai noni, totemo ninki ga atte, senseigaku wa shinjite iru hito ga ōi yō desu. — Although astrology has no scientific basis, it's very popular and it seems that many people believe in it."
    ]
   ],
   "drills": [
    [
     "Say, as an inference: It seems that Mr Tanaka has passed the exam.",
     [
      "田中さんは試験に合格したようだ。"
     ]
    ],
    [
     "Say, as an inference: He seems to like his present job.",
     [
      "彼は現在の仕事が気に入っているようだ。"
     ]
    ],
    [
     "Limit the truth claim: The rumor is true to some extent.",
     [
      "そのうわさはある程度まで真実である。"
     ]
    ],
    [
     "Give bounded agreement: I agree with your opinion to some extent.",
     [
      "私はある程度まで君の意見に賛成します。"
     ]
    ],
    [
     "Reproduce the full astrology example: Although astrology has no scientific basis, it is very popular, and many people seem to believe in it.",
     [
      "占星学は科学的な根拠もないのに、とても人気があって、占星学は信じている人が多いようです。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Discussing a colleague’s job satisfaction",
   "lines": [
    [
     "A",
     "彼は現在の仕事が気に入っているようだ。",
     "Kare wa genzai no shigoto ga ki ni itte iru yō da. — It seems that he likes his present job."
    ],
    [
     "B",
     "私はある程度まで君の意見に賛成します。",
     "Watashi wa aru teido made kimi no iken ni sansei shimasu. — I agree with what you say to some extent."
    ],
    [
     "A",
     "なんでそう思うの？",
     "Nande sō omou no? — Why do you think so?"
    ],
    [
     "B",
     "そのうわさはある程度まで真実である。",
     "Sono uwasa wa aru teido made shinjitsu de aru. — The rumor is true to some extent."
    ],
    [
     "A",
     "私もそんな気がする。",
     "Watashi mo sonna ki ga suru. — I think so, too."
    ],
    [
     "B",
     "私もそう思う。",
     "Watashi mo sō omou. — I think so, too."
    ]
   ],
   "qs": [
    {
     "q": "Which two remarks limit the extent of a claim?",
     "a": [
      "The partial agreement and the statement that the rumor is partly true."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Questions inside complex statements",
  "goal": "Track the scope of embedded questions within knowledge claims, requests and research problems.",
  "can": [
   "Interpret のか and かどうか as embedded question boundaries.",
   "Track かという問題 and coordinated 誰が clauses inside longer sentences."
  ],
  "words": [
   [
    "どうやって",
    "how; by what means",
    "adv",
    "dō yatte"
   ],
   [
    "ゲット",
    "getting; acquisition",
    "n",
    "getto"
   ],
   [
    "手術",
    "operation; surgery",
    "n",
    "shujutsu"
   ],
   [
    "移植",
    "transplantation",
    "n",
    "ishoku"
   ],
   [
    "臓器",
    "organ",
    "n",
    "zōki"
   ],
   [
    "提供次第",
    "dependent on availability or provision",
    "phrase",
    "teikyō shidai"
   ],
   [
    "論評",
    "review; critical commentary",
    "n",
    "ronpyō"
   ],
   [
    "意識経験",
    "conscious experience",
    "n",
    "ishiki keiken"
   ],
   [
    "提起する",
    "raise a question or issue",
    "v",
    "teiki suru"
   ],
   [
    "人種",
    "race; ethnic group",
    "n",
    "jinshu"
   ],
   [
    "混ざり合った集団",
    "mixed group",
    "phrase",
    "mazariatta shūdan"
   ]
  ],
  "grammar": {
   "title": "Embedded interrogatives and scope",
   "summary": "彼がどうやってゲットしたのか教えて。 asks “Tell me how he got it,” embedding the question inside a request.",
   "body": [
    "Find the embedded question before interpreting the main action. In “彼がどうやってゲットしたのか教えて。”, **どうやってゲットしたのか** supplies what the listener should explain, and **教えて** supplies the request. The documented non-initial placement of question words fits this example: the question word follows the embedded subject rather than moving to the front of the whole sentence.",
    "A yes-or-no alternative can itself become the topic. In “彼が手術するかどうかは、移植する臓器の提供次第だ。”, **手術するかどうかは** introduces whether the operation happens, while **提供次第だ** states what determines it. Inside the second part, **移植する臓器** places the modifying clause before its noun, as the documented relative-clause order predicts.",
    "A research question can be nested inside a statement about a document. In “この論評の最初のセクションでは、脳のプロセスがどのように我々の意識経験を引き起こすかという問題を提起する。”, **かという問題** packages the how-question as an issue. The outer statement is that the review raises that issue; it does not supply its answer.",
    "Long sentences can coordinate several unknowns under one knowledge claim. The mixed-group example repeats **誰が** for Serbs, Croats and Muslims before closing with **かなんてちっとも知らなかったわ**. Compare “あの人たちが何を言ってるのかは分からないけど、フランス語だってことは分かります。”: the content of their speech is unknown, but the language is known. Keep those two objects of knowledge separate."
   ],
   "ex": [
    [
     "彼がどうやってゲットしたのか教えて。",
     "Kare ga dō yatte getto shita no ka oshiete. — Tell me how he got it."
    ],
    [
     "彼が手術するかどうかは、移植する臓器の提供次第だ。",
     "Kare ga shujutsu suru ka dō ka wa, ishoku suru zōki no teikyō shidai da. — Whether he has the operation depends upon the availability of the organ."
    ],
    [
     "この論評の最初のセクションでは、脳のプロセスがどのように我々の意識経験を引き起こすかという問題を提起する。",
     "Kono ronpyō no saisho no sekushon de wa, nō no purosesu ga dono yō ni wareware no ishiki keiken o hikiokosu ka to iu mondai o teiki suru. — In the first section of this review I raise the question of how brain processes cause our conscious experiences."
    ],
    [
     "私たちは、いろんな人種の混ざり合った集団だから、私は、誰がセルビア人で、誰がクロアチア人で、誰がイスラム教徒かなんてちっとも知らなかったわ。",
     "Watashitachi wa, ironna jinshu no mazariatta shūdan da kara, watashi wa, dare ga Serubiajin de, dare ga Kuroachiajin de, dare ga Isuramukyōto ka nante chittomo shiranakatta wa. — We're a mixed group and I never knew who was a Serb, a Croat or a Muslim."
    ],
    [
     "あの人たちが何を言ってるのかは分からないけど、フランス語だってことは分かります。",
     "Ano hitotachi ga nani o itteru no ka wa wakaranai kedo, Furansugo datte koto wa wakarimasu. — I don't know what those people are saying, but I do know that they're speaking French."
    ]
   ],
   "drills": [
    [
     "Ask for the method: Tell me how he got it.",
     [
      "彼がどうやってゲットしたのか教えて。"
     ]
    ],
    [
     "Say: Whether he has the operation depends on the availability of the organ for transplantation.",
     [
      "彼が手術するかどうかは、移植する臓器の提供次第だ。"
     ]
    ],
    [
     "Reproduce the review statement that raises how brain processes cause conscious experiences in its first section.",
     [
      "この論評の最初のセクションでは、脳のプロセスがどのように我々の意識経験を引き起こすかという問題を提起する。"
     ]
    ],
    [
     "Reproduce the mixed-group statement: The speaker never knew who was a Serb, a Croat or a Muslim.",
     [
      "私たちは、いろんな人種の混ざり合った集団だから、私は、誰がセルビア人で、誰がクロアチア人で、誰がイスラム教徒かなんてちっとも知らなかったわ。"
     ]
    ],
    [
     "Contrast the two knowledge claims: I do not know what those people are saying, but I do know they are speaking French.",
     [
      "あの人たちが何を言ってるのかは分からないけど、フランス語だってことは分かります。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Understanding speech in a mixed group",
   "lines": [
    [
     "A",
     "あの人たちが何を言ってるのか教えて。",
     "Ano hitotachi ga nani o itteru no ka oshiete. — Tell me what those people are saying."
    ],
    [
     "B",
     "あの人たちが何を言ってるのかは分からないけど、フランス語だってことは分かります。",
     "Ano hitotachi ga nani o itteru no ka wa wakaranai kedo, Furansugo datte koto wa wakarimasu. — I don't know what those people are saying, but I do know that they're speaking French."
    ],
    [
     "A",
     "フランス語の勉強もしてるんだ。",
     "Furansugo no benkyō mo shiteru n da. — I am studying French too."
    ],
    [
     "B",
     "いつからフランス語勉強してるの？",
     "Itsu kara Furansugo benkyō shiteru no? — When did you start studying French?"
    ],
    [
     "A",
     "３年になります。",
     "San-nen ni narimasu. — It has been three years."
    ],
    [
     "B",
     "私もフランス語の勉強をしてるんだ。",
     "Watashi mo Furansugo no benkyō o shiteru n da. — I am studying French too."
    ]
   ],
   "qs": [
    {
     "q": "What can B identify despite not understanding the speech?",
     "a": [
      "The language is French."
     ]
    },
    {
     "q": "How long has A been studying French?",
     "a": [
      "Three years."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Narrative viewpoint and revelation",
  "goal": "Read shifts between scene, background, present reference and retrospective explanation.",
  "can": [
   "Track the viewpoint shift between なる and させた in a narrated scene.",
   "Read のでした, のだ and からだ as retrospective narrative explanations in these examples.",
   "Use そのとき初めて to locate a delayed realization."
  ],
  "words": [
   [
    "花火",
    "fireworks",
    "n",
    "hanabi"
   ],
   [
    "弾ける音",
    "popping sound",
    "phrase",
    "hajikeru oto"
   ],
   [
    "火薬",
    "gunpowder",
    "n",
    "kayaku"
   ],
   [
    "匂い",
    "smell",
    "n",
    "nioi"
   ],
   [
    "彫刻家",
    "sculptor",
    "n",
    "chōkokuka"
   ],
   [
    "流木",
    "driftwood",
    "n",
    "ryūboku"
   ],
   [
    "工房",
    "workshop; studio",
    "n",
    "kōbō"
   ],
   [
    "佇む",
    "stand quietly",
    "v",
    "tatazumu"
   ],
   [
    "裏工作",
    "behind-the-scenes maneuvering",
    "n",
    "urakōsaku"
   ],
   [
    "賄賂",
    "bribe",
    "n",
    "wairo"
   ],
   [
    "悟った",
    "realized",
    "v",
    "satotta"
   ],
   [
    "食料",
    "food supplies",
    "n",
    "shokuryō"
   ]
  ],
  "grammar": {
   "title": "Scene time and the narrator’s explanatory position",
   "summary": "そのとき初めてそれを悟った。 places a realization at a particular turning point: “Only then did I realize it.”",
   "body": [
    "A narrative can shift its presentation without assigning every verb the same ending. The fireworks example moves from **静かになる** in the scene to **気分にさせた** in the narrator’s reaction. Read the first as the scene becoming quiet and the second as a retrospective report of the smell’s emotional effect; do not assume they describe unrelated episodes.",
    "The narrator can point to a present object inside an account of its creation. In the sculptor example, **ある朝** establishes the discovery, while **今日、村の教会に佇む** describes the statue as it stands today. The final **彫り上げたのでした** returns to the completed act of carving. Track what each time expression modifies instead of applying today to the discovery of the wood.",
    "A later sentence can disclose the concrete event behind an earlier description. “彼らが最終契約について協議している際、ある裏工作が進んでいた。賄賂が渡されたのだ。” first supplies an ongoing background and then reveals bribery with **渡されたのだ**. The second sentence explains the maneuvering; it is not simply the next event on a timeline.",
    "Explanatory narration can also reveal why a person held a particular view. In the hunger example, **彼にとって** anchors the viewpoint in that person, and **食料があったからだ** explains why hunger remained abstract for him. “そのとき初めてそれを悟った。” instead locates the narrator’s new understanding through **そのとき初めて**. Distinguish a character’s earlier outlook from a later moment of recognition."
   ],
   "ex": [
    [
     "花火の弾ける音が止むと、急に辺りが静かになる。後に残った火薬の匂いが、なんだか俺をセンチメンタルな気分にさせた。",
     "Hanabi no hajikeru oto ga yamu to, kyū ni atari ga shizuka ni naru. Ato ni nokotta kayaku no nioi ga, nandaka ore o senchimentaru na kibun ni saseta. — As the popping sound of the fireworks stopped, it suddenly became quiet around me. The smell of gunpowder somehow put me in a sentimental mood."
    ],
    [
     "ある朝、彫刻家が浜辺で一本の流木を見つけました。その男はその流木を工房に持ち帰り、今日、村の教会に佇むあの有名な聖母マリアを彫り上げたのでした。",
     "Aru asa, chōkokuka ga hamabe de ippon no ryūboku o mitsukemashita. Sono otoko wa sono ryūboku o kōbō ni mochikaeri, kyō, mura no kyōkai ni tatazumu ano yūmei na Seibo Maria o horiageta no deshita. — One morning, the artist found a piece of driftwood on the beach. He took it to his workshop, and from it carved the famous figure of Our Lady which today stands in the village church."
    ],
    [
     "彼らが最終契約について協議している際、ある裏工作が進んでいた。賄賂が渡されたのだ。",
     "Karera ga saishū keiyaku ni tsuite kyōgi shite iru sai, aru urakōsaku ga susunde ita. Wairo ga watasareta no da. — There was some monkey business going on when they were negotiating that last contract; money passed under the table."
    ],
    [
     "彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。",
     "Kare ni totte, ue to iu no wa chūshōteki na gainen de atta. Kare ni wa tsune ni jūbun na shokuryō ga atta kara da. — For him, hunger was an abstract concept. He had always had enough food."
    ],
    [
     "そのとき初めてそれを悟った。",
     "Sono toki hajimete sore o satotta. — Only then did I realize it."
    ]
   ],
   "drills": [
    [
     "Reproduce the two-sentence fireworks scene, ending with the narrator’s sentimental reaction to the smell of gunpowder.",
     [
      "花火の弾ける音が止むと、急に辺りが静かになる。後に残った火薬の匂いが、なんだか俺をセンチメンタルな気分にさせた。"
     ]
    ],
    [
     "Reproduce the two-sentence story of the sculptor who found driftwood and carved the figure standing in the village church today.",
     [
      "ある朝、彫刻家が浜辺で一本の流木を見つけました。その男はその流木を工房に持ち帰り、今日、村の教会に佇むあの有名な聖母マリアを彫り上げたのでした。"
     ]
    ],
    [
     "Reproduce the two-sentence contract narrative that reveals a bribe after mentioning behind-the-scenes maneuvering.",
     [
      "彼らが最終契約について協議している際、ある裏工作が進んでいた。賄賂が渡されたのだ。"
     ]
    ],
    [
     "Explain in the two attested sentences why hunger was an abstract concept for him.",
     [
      "彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。"
     ]
    ],
    [
     "Locate the turning point: Only then did I realize it.",
     [
      "そのとき初めてそれを悟った。"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Learning who received the payment",
   "lines": [
    [
     "A",
     "彼らが最終契約について協議している際、ある裏工作が進んでいた。賄賂が渡されたのだ。",
     "Karera ga saishū keiyaku ni tsuite kyōgi shite iru sai, aru urakōsaku ga susunde ita. Wairo ga watasareta no da. — There was some monkey business going on when they were negotiating that last contract; money passed under the table."
    ],
    [
     "B",
     "知らなかったの？",
     "Shiranakatta no? — Didn’t you know?"
    ],
    [
     "A",
     "そのとき初めてそれを悟った。",
     "Sono toki hajimete sore o satotta. — Only then did I realize it."
    ],
    [
     "B",
     "私は誰が賄賂を受け取ったのか知っている。",
     "Watashi wa dare ga wairo o uketotta no ka shitte iru. — I know who received the bribe."
    ],
    [
     "A",
     "教えて。",
     "Oshiete. — Tell me."
    ],
    [
     "B",
     "彼が賄賂を受け取ったのだ。",
     "Kare ga wairo o uketotta no da. — He was the one who received the bribe."
    ]
   ],
   "qs": [
    {
     "q": "What does B add to A’s account of the negotiations?",
     "a": [
      "Who received the bribe."
     ]
    },
    {
     "q": "When does A locate the realization?",
     "a": [
      "Only at that moment.",
      "Only then."
     ]
    }
   ]
  },
  "text": {
   "title": "Three retrospective vignettes",
   "kind": "Story",
   "paras": [
    [
     "彼らが最終契約について協議している際、ある裏工作が進んでいた。賄賂が渡されたのだ。",
     "Karera ga saishū keiyaku ni tsuite kyōgi shite iru sai, aru urakōsaku ga susunde ita. Wairo ga watasareta no da. — There was some monkey business going on when they were negotiating that last contract; money passed under the table."
    ],
    [
     "彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。",
     "Kare ni totte, ue to iu no wa chūshōteki na gainen de atta. Kare ni wa tsune ni jūbun na shokuryō ga atta kara da. — For him, hunger was an abstract concept. He had always had enough food."
    ],
    [
     "花火の弾ける音が止むと、急に辺りが静かになる。後に残った火薬の匂いが、なんだか俺をセンチメンタルな気分にさせた。",
     "Hanabi no hajikeru oto ga yamu to, kyū ni atari ga shizuka ni naru. Ato ni nokotta kayaku no nioi ga, nandaka ore o senchimentaru na kibun ni saseta. — As the popping sound of the fireworks stopped, it suddenly became quiet around me. The smell of gunpowder somehow put me in a sentimental mood."
    ]
   ],
   "qs": [
    {
     "q": "How does each paragraph move beyond its opening description?",
     "a": [
      "It adds a disclosure, a reason, or the narrator’s emotional reaction."
     ]
    },
    {
     "q": "Which paragraph uses a nonpast scene description before a past reaction?",
     "a": [
      "The fireworks paragraph."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short Japanese narrative with the detail of an 80–150-word English passage. Use the supplied contract and hunger material to contrast what was happening with what the narrator later understood. Preserve the evidence in the source sentences and make the shift to retrospective understanding clear.",
   "sub": "A good answer distinguishes background from disclosure, includes the explanation of the person’s outlook, and finishes with a moment of recognition.",
   "use": [
    "裏工作",
    "賄賂",
    "悟った"
   ],
   "model": [
    "彼らが最終契約について協議している際、ある裏工作が進んでいた。会議室では、誰もが笑顔で数字の話をしていた。私もその場にいて、契約は公正に決まるものだと信じていた。ところが、その裏で賄賂が渡されていたのだ。受け取ったのは、貧しい村へ食料を送る仕事の責任者だった。契約の後、村に届く食料は半分に減ったが、彼は平気な顔をしていた。彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。数か月後、私は村を訪れ、空の茶碗を持った子供たちに会った。あの会議室の笑顔が何を隠していたのか。そのとき初めて、私はそれを悟った。",
    "The scene in the past (進んでいた, 信じていた) is followed by disclosure with のだ and the explanation with からだ; そのとき初めて marks the late recognition. The story is invented."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Reading scientific mechanisms",
  "goal": "Separate mechanism, observation, inference and limits in dense scientific prose.",
  "can": [
   "Read により as the mechanism link in the skin example.",
   "Trace what ことを示しています takes as its scientific conclusion.",
   "Interpret 常に欠陥なしとはいえない without turning a limited result into total rejection."
  ],
  "words": [
   [
    "乳酸菌",
    "lactic-acid bacteria",
    "n",
    "nyūsankin"
   ],
   [
    "冷凍",
    "freezing",
    "n",
    "reitō"
   ],
   [
    "冬眠",
    "hibernation",
    "n",
    "tōmin"
   ],
   [
    "解凍",
    "thawing",
    "n",
    "kaitō"
   ],
   [
    "保護作用",
    "protective action",
    "n",
    "hogo sayō"
   ],
   [
    "角質",
    "horny layer; keratinized tissue",
    "n",
    "kakushitsu"
   ],
   [
    "肥厚",
    "thickening",
    "n",
    "hikō"
   ],
   [
    "傾斜面",
    "slope; scarp",
    "n",
    "keishamen"
   ],
   [
    "風化",
    "weathering",
    "n",
    "fūka"
   ],
   [
    "地質学的事象",
    "geological event",
    "phrase",
    "chishitsugakuteki jishō"
   ],
   [
    "欠陥",
    "defect",
    "n",
    "kekkan"
   ],
   [
    "霊長類",
    "primates",
    "n",
    "reichōrui"
   ]
  ],
  "grammar": {
   "title": "Mechanisms, measured evidence and scientific scope",
   "summary": "最近の研究が証明していることは、エメット理論を適用することが常に欠陥なしとはいえないということである。 reports a limitation on an application rather than claiming that every application fails.",
   "body": [
    "Scientific prose can compress a causal mechanism into a noun phrase. In the skin example, **肌の保護作用により角質が肥厚して** links thickening to the skin’s protective action. Follow the chain from continued stimulation to thickening and then to visible changes. This unit interprets the supplied scientific wording; the passage itself is the evidence for how the mechanism is expressed.",
    "A specialist explanation can distinguish a treatment from its outcome. The bacteria example uses **冷凍しても単に冬眠するだけで** before describing revival after thawing. Here **単に** and **だけ** restrict the described effect of freezing. Preserve that restricted claim when summarising the example rather than replacing it with an unrestricted claim about all organisms.",
    "Separate observation from inference in the lunar-scarp example. **風化は最小限に抑えられているようで** presents apparently limited weathering, and **ことを示しています** introduces what this suggests about the age of the geological events. The conclusion concerns the events that created the scarps, not the age of the moon itself.",
    "Scope determines how strong a scientific claim is. In the Emmet-theory example, **常に欠陥なしとはいえない** denies an unrestricted guarantee of defect-free application; it does not say every application is defective. The primate example similarly specifies **移動したり、体重を支えたり、木々の間を通り抜ける際に** before discussing hand use. Keep these named activities attached to that claim."
   ],
   "ex": [
    [
     "刺激を受け続けると肌の保護作用により角質が肥厚して、ゴワゴワしたり硬くなって、毛穴が目立ってきます。",
     "Shigeki o uketsuzukeru to hada no hogo sayō ni yori kakushitsu ga hikō shite, gowagowa shitari kataku natte, keana ga medatte kimasu. — If it continues to be stimulated the skin's protective function causes thickening and it becomes stiff and hard with pores that stand out."
    ],
    [
     "乳酸菌はかなりしぶとい菌で、冷凍しても単に冬眠するだけで、解凍すればそのまま復活させることができます。",
     "Nyūsankin wa kanari shibutoi kin de, reitō shite mo tan ni tōmin suru dake de, kaitō sureba sono mama fukkatsu saseru koto ga dekimasu. — Lactic-acid bacilli are such unyielding bacteria that, even if frozen, they would simply hibernate and can restore themselves as if they came back to life."
    ],
    [
     "このような傾斜面は月のいたるところに見られ、風化は最小限に抑えられているようで、傾斜面を作り出した地質学的事象がかなり最近のものであることを示しています。",
     "Kono yō na keishamen wa tsuki no itaru tokoro ni mirare, fūka wa saishōgen ni osaerarete iru yō de, keishamen o tsukuridashita chishitsugakuteki jishō ga kanari saikin no mono de aru koto o shimeshite imasu. — These scarps were found all over the moon and appear to be minimally weathered, indicating that the geologic events that created them were fairly recent."
    ],
    [
     "最近の研究が証明していることは、エメット理論を適用することが常に欠陥なしとはいえないということである。",
     "Saikin no kenkyū ga shōmei shite iru koto wa, Emetto riron o tekiyō suru koto ga tsune ni kekkan nashi to wa ienai to iu koto de aru. — Recent investigations have demonstrated that the application of Emmet's theory is not always without defects."
    ],
    [
     "他の霊長類とは異なり、ヒト科の動物は、移動したり、体重を支えたり、木々の間を通り抜ける際に手を使用しなくなっています。",
     "Hoka no reichōrui to wa kotonari, hitoka no dōbutsu wa, idō shitari, taijū o sasaetari, kigi no aida o tōrinukeru sai ni te o shiyō shinaku natte imasu. — Unlike other primates, hominids no longer use their hands in locomotion or bearing weight or swinging through the trees."
    ]
   ],
   "drills": [
    [
     "Reproduce the skin mechanism statement linking continued stimulation, protective action, thickening and visible pores.",
     [
      "刺激を受け続けると肌の保護作用により角質が肥厚して、ゴワゴワしたり硬くなって、毛穴が目立ってきます。"
     ]
    ],
    [
     "Reproduce the lactic-acid-bacteria statement distinguishing freezing, hibernation and revival after thawing.",
     [
      "乳酸菌はかなりしぶとい菌で、冷凍しても単に冬眠するだけで、解凍すればそのまま復活させることができます。"
     ]
    ],
    [
     "Reproduce the lunar-scarp statement linking minimal weathering to relatively recent geological events.",
     [
      "このような傾斜面は月のいたるところに見られ、風化は最小限に抑えられているようで、傾斜面を作り出した地質学的事象がかなり最近のものであることを示しています。"
     ]
    ],
    [
     "State the research limitation in the supplied Emmet-theory sentence: application is not always without defects.",
     [
      "最近の研究が証明していることは、エメット理論を適用することが常に欠陥なしとはいえないということである。"
     ]
    ],
    [
     "Reproduce the comparison with other primates that specifies locomotion, supporting weight and moving through trees.",
     [
      "他の霊長類とは異なり、ヒト科の動物は、移動したり、体重を支えたり、木々の間を通り抜ける際に手を使用しなくなっています。"
     ]
    ]
   ],
   "mistake": [
    "刺激を受け続けると肌の保護作用に角質が肥厚して、ゴワゴワしたり硬くなって、毛穴が目立ってきます。",
    "刺激を受け続けると肌の保護作用により角質が肥厚して、ゴワゴワしたり硬くなって、毛穴が目立ってきます。",
    "により is what links the thickening to the skin’s protective action as its mechanism. With bare に, 肌の保護作用 no longer works as the mechanism link, so the causal chain from stimulation to thickening breaks."
   ]
  },
  "dialogue": {
   "title": "Following an explanation of freezing",
   "lines": [
    [
     "A",
     "乳酸菌はかなりしぶとい菌です。",
     "Nyūsankin wa kanari shibutoi kin desu. — Lactic-acid bacteria are quite tenacious bacteria."
    ],
    [
     "B",
     "なんでそう思うの？",
     "Nande sō omou no? — Why do you think so?"
    ],
    [
     "A",
     "乳酸菌はかなりしぶとい菌で、冷凍しても単に冬眠するだけで、解凍すればそのまま復活させることができます。",
     "Nyūsankin wa kanari shibutoi kin de, reitō shite mo tan ni tōmin suru dake de, kaitō sureba sono mama fukkatsu saseru koto ga dekimasu. — Lactic-acid bacilli are such unyielding bacteria that, even if frozen, they would simply hibernate and can restore themselves as if they came back to life."
    ],
    [
     "B",
     "冷凍しても復活させることができるのですか。",
     "Reitō shite mo fukkatsu saseru koto ga dekiru no desu ka. — Can they be revived even after freezing?"
    ],
    [
     "A",
     "解凍すればそのまま復活させることができます。",
     "Kaitō sureba sono mama fukkatsu saseru koto ga dekimasu. — If thawed, they can be revived just as they were."
    ],
    [
     "B",
     "私もそう思う。",
     "Watashi mo sō omou. — I think so, too."
    ]
   ],
   "qs": [
    {
     "q": "What process does A name before revival?",
     "a": [
      "Thawing."
     ]
    },
    {
     "q": "What does the source description say freezing does to these bacteria?",
     "a": [
      "It merely makes them hibernate."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Building a public argument",
  "goal": "Identify how a speaker redirects priorities, expands a demand and presses a rhetorical question.",
  "can": [
   "Use ではなく to redirect a public definition toward a chosen value.",
   "Interpret repeated だからこそ as emphasis on a motivating reason.",
   "Read だけでなく and できようか as expansion and rhetorical challenge."
  ],
  "words": [
   [
    "競技",
    "competition; sporting event",
    "n",
    "kyōgi"
   ],
   [
    "参加",
    "participation",
    "n",
    "sanka"
   ],
   [
    "完璧",
    "perfection; perfect",
    "n",
    "kanpeki"
   ],
   [
    "だからこそ",
    "precisely for that reason",
    "phrase",
    "dakara koso"
   ],
   [
    "ベストを尽くす",
    "do one’s best",
    "phrase",
    "besuto o tsukusu"
   ],
   [
    "賃金",
    "wages",
    "n",
    "chingin"
   ],
   [
    "平等",
    "equality; equal",
    "n",
    "byōdō"
   ],
   [
    "家事",
    "housework",
    "n",
    "kaji"
   ],
   [
    "責任",
    "responsibility",
    "n",
    "sekinin"
   ],
   [
    "払いのける",
    "dispel; sweep aside",
    "v",
    "harainokeru"
   ],
   [
    "有効",
    "effectiveness; effective",
    "n",
    "yūkō"
   ]
  ],
  "grammar": {
   "title": "Reframing, amplification and audience challenge",
   "summary": "オリンピック競技において最も大切なことは、勝つことではなく参加することである。 redirects the audience from winning to participation.",
   "body": [
    "A public argument can replace an expected priority with a chosen one. In the Olympic example, **勝つことではなく参加すること** contrasts two actions within one definition of what matters most. The rhetorical work lies in that replacement: the audience is asked to judge the competition by participation rather than victory.",
    "Repetition can turn a difficulty into a motivating reason. “世界は完璧じゃない。だからこそ僕たちはベストを尽くすし、だからこそすばらしくなるんじゃないのかな。” repeats **だからこそ** after stating that the world is imperfect. The closing **んじゃないのかな** invites the audience to consider the thought; it is not phrased as an order.",
    "Expand a demand while preserving its first component. The wages example uses **だけでなく** and **も** to include both equal wages and equal responsibility for housework. Its **今や** and **すべき時である** frame the proposal as timely. The sentence adds a responsibility rather than replacing pay equality with it.",
    "A question can place a problem before an audience without requesting a simple fact. “どうして彼らの疑いと恐怖を払いのけることができようか。” uses **できようか** to challenge the possibility of dispelling doubts and fears. Compare the direct recommendation in “学生は自由な時間を出来るだけ有効に利用すべきだ。”: **すべきだ** supplies a proposed course of action rather than a question."
   ],
   "ex": [
    [
     "オリンピック競技において最も大切なことは、勝つことではなく参加することである。",
     "Orinpikku kyōgi ni oite mottomo taisetsu na koto wa, katsu koto de wa naku sanka suru koto de aru. — The most important thing in the Olympic Games is not winning but taking part."
    ],
    [
     "世界は完璧じゃない。だからこそ僕たちはベストを尽くすし、だからこそすばらしくなるんじゃないのかな。",
     "Sekai wa kanpeki ja nai. Dakara koso bokutachi wa besuto o tsukusu shi, dakara koso subarashiku naru n ja nai no kana. — The world is not perfect, but isn't it for that reason that we have to try to put everything into being our best, and try to make it something wonderful?"
    ],
    [
     "今や男女の賃金を平等にするだけでなく、家事の責任も平等にすべき時である。",
     "Imaya danjo no chingin o byōdō ni suru dake de naku, kaji no sekinin mo byōdō ni subeki toki de aru. — It is time not only to equalize men's and women's wages, but also to equalize responsibility for housework."
    ],
    [
     "どうして彼らの疑いと恐怖を払いのけることができようか。",
     "Dōshite karera no utagai to kyōfu o harainokeru koto ga dekiyō ka. — How can we dispel their doubts and fears?"
    ],
    [
     "学生は自由な時間を出来るだけ有効に利用すべきだ。",
     "Gakusei wa jiyū na jikan o dekiru dake yūkō ni riyō subeki da. — Students should make the most of their free time."
    ]
   ],
   "drills": [
    [
     "State the Olympic priority in full: The most important thing is not winning but taking part.",
     [
      "オリンピック競技において最も大切なことは、勝つことではなく参加することである。"
     ]
    ],
    [
     "Reproduce the two-sentence appeal beginning “The world is not perfect” and repeating the motivating reason.",
     [
      "世界は完璧じゃない。だからこそ僕たちはベストを尽くすし、だからこそすばらしくなるんじゃないのかな。"
     ]
    ],
    [
     "Say it is time to equalize both men’s and women’s wages and responsibility for housework.",
     [
      "今や男女の賃金を平等にするだけでなく、家事の責任も平等にすべき時である。"
     ]
    ],
    [
     "Pose the rhetorical question: How can we dispel their doubts and fears?",
     [
      "どうして彼らの疑いと恐怖を払いのけることができようか。"
     ]
    ],
    [
     "Give the direct recommendation: Students should make the most of their free time.",
     [
      "学生は自由な時間を出来るだけ有効に利用すべきだ。"
     ]
    ]
   ],
   "mistake": [
    "今や男女の賃金を平等にするだけでなく、家事の責任を平等にすべき時である。",
    "今や男女の賃金を平等にするだけでなく、家事の責任も平等にすべき時である。",
    "The sentence expands the demand with だけでなく and も, so the added item is 家事の責任も. Using を drops the も that marks housework responsibility as included alongside equal wages, weakening the “both … and” expansion."
   ]
  },
  "dialogue": {
   "title": "Preparing an appeal to students",
   "lines": [
    [
     "A",
     "学生は自由な時間を出来るだけ有効に利用すべきだ。",
     "Gakusei wa jiyū na jikan o dekiru dake yūkō ni riyō subeki da. — Students should make the most of their free time."
    ],
    [
     "B",
     "私もそう思う。",
     "Watashi mo sō omou. — I think so, too."
    ],
    [
     "A",
     "オリンピック競技において最も大切なことは、勝つことではなく参加することである。",
     "Orinpikku kyōgi ni oite mottomo taisetsu na koto wa, katsu koto de wa naku sanka suru koto de aru. — The most important thing in the Olympic Games is not winning but taking part."
    ],
    [
     "B",
     "私はある程度まで君の意見に賛成します。",
     "Watashi wa aru teido made kimi no iken ni sansei shimasu. — I agree with what you say to some extent."
    ],
    [
     "A",
     "世界は完璧じゃない。だからこそ僕たちはベストを尽くすし、だからこそすばらしくなるんじゃないのかな。",
     "Sekai wa kanpeki ja nai. Dakara koso bokutachi wa besuto o tsukusu shi, dakara koso subarashiku naru n ja nai no kana. — The world is not perfect, but isn't it for that reason that we have to try to put everything into being our best, and try to make it something wonderful?"
    ],
    [
     "B",
     "私もそんな気がする。",
     "Watashi mo sonna ki ga suru. — I think so, too."
    ]
   ],
   "qs": [
    {
     "q": "What does the Olympic example propose as more important than winning?",
     "a": [
      "Taking part.",
      "Participation."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Explaining across audiences",
  "goal": "Guide a non-specialist reader through a term, a conceptual distinction and an accessible comparison.",
  "can": [
   "Use というのは to introduce a concept from a particular person’s viewpoint.",
   "Interpret ために付け加えると as an audience-oriented explanation.",
   "Use どちらかというと and ものと思ってください to guide interpretation without claiming identity."
  ],
  "words": [
   [
    "医療専門用語",
    "medical terminology",
    "n",
    "iryō senmon yōgo"
   ],
   [
    "馴染み",
    "familiarity",
    "n",
    "najimi"
   ],
   [
    "感染性",
    "infectiousness",
    "n",
    "kansensei"
   ],
   [
    "伝染性",
    "contagiousness",
    "n",
    "densensei"
   ],
   [
    "抽象的な概念",
    "abstract concept",
    "phrase",
    "chūshōteki na gainen"
   ],
   [
    "飢え",
    "hunger",
    "n",
    "ue"
   ],
   [
    "咆哮",
    "roar",
    "n",
    "hōkō"
   ],
   [
    "威圧的な",
    "intimidating",
    "adj",
    "iatsuteki na"
   ],
   [
    "脅し文句",
    "threatening words",
    "n",
    "odoshi monku"
   ],
   [
    "調和平均",
    "harmonic mean",
    "n",
    "chōwa heikin"
   ],
   [
    "使用例",
    "example of use",
    "n",
    "shiyōrei"
   ],
   [
    "平均速度",
    "average speed",
    "n",
    "heikin sokudo"
   ],
   [
    "地方",
    "region; district",
    "n",
    "chihō"
   ]
  ],
  "grammar": {
   "title": "Audience framing and explanatory comparison",
   "summary": "医療専門用語に馴染みのない方のために付け加えると、感染性と伝染性という言葉は、異なる意味を持っています。 marks a clarification for readers unfamiliar with medical terminology.",
   "body": [
    "Name the intended audience before introducing a distinction. In the medical-terminology example, **馴染みのない方のために付け加えると** explains why the clarification is being added. **異なる意味を持っています** states that the two terms differ, but this sentence does not define the difference. A faithful mediator preserves that limit instead of inventing an explanation absent from the source.",
    "A definition can be relative to a person’s experience. “彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。” introduces hunger with **というのは**, but **彼にとって** restricts the description to his viewpoint. The second sentence supplies the experiential reason; the passage does not define hunger as abstract for everyone.",
    "An explanatory comparison guides the reader without making two things identical. The tiger example shifts toward a description of threatening words through **どちらかというと** and **のような**. The England-and-Wales example instead uses **ものと思ってください** to ask the reader to picture smaller regional divisions. In each case, attend to the interpretive instruction as well as the factual nouns.",
    "A familiar example may be useful yet insufficient. In the harmonic-mean sentence, **実際の使用例としては** introduces average speed, while **説明がそこで終わってしまう** points out where explanations customarily stop. Distinguish the named illustration from a full account of the concept: the source describes a pattern of explanation, not a formula for calculating the mean."
   ],
   "ex": [
    [
     "医療専門用語に馴染みのない方のために付け加えると、感染性と伝染性という言葉は、異なる意味を持っています。",
     "Iryō senmon yōgo ni najimi no nai kata no tame ni tsukekuwaeru to, kansensei to densensei to iu kotoba wa, kotonaru imi o motte imasu. — For those unfamiliar with medical jargon, the words infectious and contagious have distinct meanings."
    ],
    [
     "彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。",
     "Kare ni totte, ue to iu no wa chūshōteki na gainen de atta. Kare ni wa tsune ni jūbun na shokuryō ga atta kara da. — For him, hunger was an abstract concept. He had always had enough food."
    ],
    [
     "虎の咆哮は、ライオンのような雄叫びではなく、どちらかというと威圧的な脅し文句のような咆哮です。",
     "Tora no hōkō wa, raion no yō na otakebi de wa naku, dochira ka to iu to iatsuteki na odoshi monku no yō na hōkō desu. — The tiger's roar is not like the full-voiced roar of a lion, but more like a sentence of snarly, shouted words."
    ],
    [
     "さて、イングランドとウェールズについてですが、ここがさらに小さな地方に分かれているものと思ってください。",
     "Sate, Ingurando to Wēruzu ni tsuite desu ga, koko ga sarani chiisana chihō ni wakarete iru mono to omotte kudasai. — Now, think about England and Wales, and imagine them divided into smaller parts."
    ],
    [
     "特に、調和平均の実際の使用例としては、「平均速度」が主に取り上げられ、説明がそこで終わってしまうのが通例である。",
     "Toku ni, chōwa heikin no jissai no shiyōrei to shite wa, \"heikin sokudo\" ga omo ni toriagerare, setsumei ga soko de owatte shimau no ga tsūrei de aru. — In particular, it is customary for actual examples of use of the harmonic mean to generally cover \"average speed,\" and explain no further than that."
    ]
   ],
   "drills": [
    [
     "Give the full clarification for people unfamiliar with medical jargon: infectious and contagious have different meanings.",
     [
      "医療専門用語に馴染みのない方のために付け加えると、感染性と伝染性という言葉は、異なる意味を持っています。"
     ]
    ],
    [
     "Reproduce both sentences explaining why hunger was an abstract concept for him.",
     [
      "彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。"
     ]
    ],
    [
     "Reproduce the tiger-roar comparison, contrasting a lion’s roar with intimidating, threatening words.",
     [
      "虎の咆哮は、ライオンのような雄叫びではなく、どちらかというと威圧的な脅し文句のような咆哮です。"
     ]
    ],
    [
     "Guide the reader to imagine England and Wales divided into smaller regions, using the supplied sentence.",
     [
      "さて、イングランドとウェールズについてですが、ここがさらに小さな地方に分かれているものと思ってください。"
     ]
    ],
    [
     "Reproduce the comment that explanations of the harmonic mean customarily use average speed and stop there.",
     [
      "特に、調和平均の実際の使用例としては、「平均速度」が主に取り上げられ、説明がそこで終わってしまうのが通例である。"
     ]
    ]
   ],
   "mistake": [
    "さて、イングランドとウェールズについてですが、ここがさらに小さな地方に分かれているものを思ってください。",
    "さて、イングランドとウェールズについてですが、ここがさらに小さな地方に分かれているものと思ってください。",
    "The instruction that asks the reader to picture the smaller regional divisions is ものと思ってください. Replacing と with を breaks that set phrase, so the sentence no longer works as the interpretive instruction to the reader."
   ]
  },
  "dialogue": {
   "title": "Clarifying medical terminology",
   "lines": [
    [
     "A",
     "多くの消費者が遺伝子組み換え食品の健康リスクについて懸念を示している。",
     "Ōku no shōhisha ga idenshi kumikae shokuhin no kenkō risuku ni tsuite kenen o shimeshite iru. — Many consumers are concerned about the health risks of genetically modified food."
    ],
    [
     "B",
     "説明させてください。",
     "Setsumei sasete kudasai. — Let me explain."
    ],
    [
     "A",
     "医療専門用語に馴染みがない。",
     "Iryō senmon yōgo ni najimi ga nai. — I am unfamiliar with medical terminology."
    ],
    [
     "B",
     "医療専門用語に馴染みのない方のために付け加えると、感染性と伝染性という言葉は、異なる意味を持っています。",
     "Iryō senmon yōgo ni najimi no nai kata no tame ni tsukekuwaeru to, kansensei to densensei to iu kotoba wa, kotonaru imi o motte imasu. — For those unfamiliar with medical jargon, the words infectious and contagious have distinct meanings."
    ],
    [
     "A",
     "感染性と伝染性という言葉は、異なる意味を持っているのですか。",
     "Kansensei to densensei to iu kotoba wa, kotonaru imi o motte iru no desu ka. — Do the words infectious and contagious have different meanings?"
    ],
    [
     "B",
     "異なる意味を持っています。",
     "Kotonaru imi o motte imasu. — They have different meanings."
    ]
   ],
   "qs": [
    {
     "q": "Does B define the difference between the two medical terms?",
     "a": [
      "No. B states that their meanings differ but does not define the difference."
     ]
    }
   ]
  },
  "text": {
   "title": "Three limits of explanation",
   "kind": "Article",
   "paras": [
    [
     "多くの消費者が遺伝子組み換え食品の健康リスクについて懸念を示している。医療専門用語に馴染みのない方のために付け加えると、感染性と伝染性という言葉は、異なる意味を持っています。",
     "Ōku no shōhisha ga idenshi kumikae shokuhin no kenkō risuku ni tsuite kenen o shimeshite iru. Iryō senmon yōgo ni najimi no nai kata no tame ni tsukekuwaeru to, kansensei to densensei to iu kotoba wa, kotonaru imi o motte imasu. — Many consumers are concerned about the health risks of genetically modified food. For those unfamiliar with medical jargon, the words infectious and contagious have distinct meanings."
    ],
    [
     "彼にとって、飢えというのは抽象的な概念であった。彼には常に十分な食料があったからだ。",
     "Kare ni totte, ue to iu no wa chūshōteki na gainen de atta. Kare ni wa tsune ni jūbun na shokuryō ga atta kara da. — For him, hunger was an abstract concept. He had always had enough food."
    ],
    [
     "特に、調和平均の実際の使用例としては、「平均速度」が主に取り上げられ、説明がそこで終わってしまうのが通例である。虎の咆哮は、ライオンのような雄叫びではなく、どちらかというと威圧的な脅し文句のような咆哮です。",
     "Toku ni, chōwa heikin no jissai no shiyōrei to shite wa, \"heikin sokudo\" ga omo ni toriagerare, setsumei ga soko de owatte shimau no ga tsūrei de aru. Tora no hōkō wa, raion no yō na otakebi de wa naku, dochira ka to iu to iatsuteki na odoshi monku no yō na hōkō desu. — In particular, it is customary for actual examples of use of the harmonic mean to generally cover \"average speed,\" and explain no further than that. The tiger's roar is not like the full-voiced roar of a lion, but more like a sentence of snarly, shouted words."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph ties the explanation to one person’s experience?",
     "a": [
      "The second paragraph, about hunger."
     ]
    },
    {
     "q": "What must a mediator avoid adding to the first paragraph as though it were stated there?",
     "a": [
      "Definitions of the two medical terms; the source only states that they differ."
     ]
    },
    {
     "q": "What limitation is identified in the discussion of the harmonic mean?",
     "a": [
      "Explanations often stop after the example of average speed."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a Japanese explanatory note with the detail of an 80–150-word English passage for a general audience. Use the supplied medical-terminology material and the hunger example to show why words and experience require careful explanation. Preserve the distinction between a statement about different meanings and an actual definition.",
   "sub": "A good answer acknowledges the audience, states only the attested distinction between terms, and presents the hunger example as one person’s viewpoint with its reason.",
   "use": [
    "医療専門用語",
    "感染性",
    "抽象的な概念"
   ],
   "model": [
    "専門家の説明が、一般の読者にうまく伝わらないことがあります。例えば、多くの消費者が遺伝子組み換え食品の健康リスクについて懸念を示していますが、専門用語ばかりの説明では、その不安に答えることはできません。医療専門用語に馴染みのない方のために付け加えると、感染性と伝染性という言葉は、異なる意味を持っています。ここで述べているのは、意味が違うということだけで、それぞれの定義ではありません。また、同じ言葉でも、経験によって受け取り方が変わります。ある人にとって、飢えというのは抽象的な概念でした。彼には常に十分な食料があったからです。ですから、説明するときは、言葉の意味だけでなく、相手の経験も考える必要があります。",
    "The model names the readers, flags that two terms differ while saying openly that this is not a definition, and gives the hunger example as one person’s viewpoint with its reason."
   ]
  }
 }
]);
