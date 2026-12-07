import { advBlock } from './_adv.js';

// Korean B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KO = advBlock('ko', 27, [
 {
  "level": "B1",
  "title": "Identify the person or thing",
  "goal": "Identify a specific referent by placing a descriptive clause before its noun.",
  "can": [
   "Use 좋아하는 and 설명하는 to identify a referent.",
   "Distinguish 들어간 and 만들어진 from an ongoing description."
  ],
  "words": [
   [
    "자신이",
    "oneself as subject",
    "phrase",
    "jasini"
   ],
   [
    "직업을",
    "a job as object",
    "phrase",
    "jigeobeul"
   ],
   [
    "찾았다",
    "found",
    "v",
    "chajatda"
   ],
   [
    "별에 대해",
    "about stars",
    "phrase",
    "byeore daehae"
   ],
   [
    "설명하는",
    "that explains",
    "v",
    "seolmyeonghaneun"
   ],
   [
    "감옥에",
    "in prison",
    "phrase",
    "gamoge"
   ],
   [
    "들어간",
    "that entered",
    "v",
    "deureogan"
   ],
   [
    "이모가",
    "an aunt as subject",
    "phrase",
    "imoga"
   ],
   [
    "불어를",
    "French as object",
    "phrase",
    "bureoreul"
   ],
   [
    "기타를",
    "a guitar as object",
    "phrase",
    "gitareul"
   ]
  ],
  "grammar": {
   "title": "Identify the person or thing",
   "summary": "톰은 자신이 좋아하는 직업을 찾았다. (Tom found a job that he likes.) illustrates the unit’s focus: identify a specific referent by placing a descriptive clause before its noun.",
   "body": [
    "In **톰은 자신이 좋아하는 직업을 찾았다.**, the description **자신이 좋아하는** comes before the job being identified. The documented Relative clause–Noun order explains this placement: read through the description before deciding what the main sentence is about.",
    "Compare **별에 대해 설명하는 책이야.** with **톰에게는 감옥에 들어간 이모가 있다.** The first describes what a book does; the second identifies an aunt through an event. These examples support the particular forms **설명하는** and **들어간**, not a rule that every modifier has the same ending.",
    "In **톰은 한국에서 만들어진 기타를 가지고 있다.**, the entire description before the guitar tells you where it was made. In **난 불어를 할 줄 아는 사람이 필요하다.**, the description identifies the required person by a skill. Keep each description attached to its following noun."
   ],
   "ex": [
    [
     "톰은 자신이 좋아하는 직업을 찾았다.",
     "tomeun jasini joahaneun jigeobeul chajatda. — Tom found a job that he likes."
    ],
    [
     "별에 대해 설명하는 책이야.",
     "byeore daehae seolmyeonghaneun chaegiya. — It's a book that discusses stars."
    ],
    [
     "톰에게는 감옥에 들어간 이모가 있다.",
     "tomegeneun gamoge deureogan imoga itda. — Tom has an aunt who is in prison."
    ],
    [
     "난 불어를 할 줄 아는 사람이 필요하다.",
     "nan bureoreul hal jul aneun sarami piryohada. — I want a person who can speak French."
    ],
    [
     "톰은 한국에서 만들어진 기타를 가지고 있다.",
     "tomeun hangugeseo mandeureojin gitareul gajigo itda. — Tom has a guitar that was made in Korea."
    ],
    [
     "그런데, 그때 잃어버린 우산은 찾았어?",
     "geureonde, geuttae ireobeorin usaneun chajasseo? — By the way, did you find the umbrella that you lost that time?"
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: Tom found a job that he likes.",
     [
      "톰은 자신이 좋아하는 직업을 찾았다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: It's a book that discusses stars.",
     [
      "별에 대해 설명하는 책이야."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: Tom has an aunt who is in prison.",
     [
      "톰에게는 감옥에 들어간 이모가 있다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: I want a person who can speak French.",
     [
      "난 불어를 할 줄 아는 사람이 필요하다."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: Tom has a guitar that was made in Korea.",
     [
      "톰은 한국에서 만들어진 기타를 가지고 있다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Finding a French-speaking contact",
   "lines": [
    [
     "A",
     "뭐 찾으세요?",
     "mwo chajeuseyo? — What are you looking for?"
    ],
    [
     "B",
     "난 불어를 할 줄 아는 사람이 필요하다.",
     "nan bureoreul hal jul aneun sarami piryohada. — I want a person who can speak French."
    ],
    [
     "A",
     "톰이 나한테 프랑스어를 가르쳤어.",
     "tomi nahante peurangseueoreul gareuchyeosseo. — Tom taught me French."
    ],
    [
     "B",
     "그 사람을 알아요?",
     "geu sarameul arayo? — Do you know him?"
    ],
    [
     "A",
     "나 걔 알아.",
     "na gyae ara. — I know them."
    ],
    [
     "B",
     "아마 이게 도움이 될거야.",
     "ama ige doumi doelgeoya. — Maybe this would help."
    ]
   ],
   "qs": [
    {
     "q": "What skill does the speaker need?",
     "a": [
      "Speaking French.",
      "French."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words for a book-exchange notice identifying a book, a useful contact, and an object. Put identifying information before the relevant noun. Use the supplied Korean material.",
   "sub": "A clear referent after each descriptive clause, with descriptions of a book, a person, and an object.",
   "use": [
    "설명하는",
    "불어를",
    "기타를"
   ],
   "model": [
    "책을 바꿔 읽고 싶은 사람을 찾습니다. 제가 바꾸고 싶은 책은 별에 대해 설명하는 책입니다. 작년에 친구가 준 책인데, 그림이 많고 어렵지 않아서 아이들도 재미있게 읽을 수 있습니다. 저는 요즘 불어를 배우고 있습니다. 그래서 불어로 쓴 쉬운 책을 찾고 있습니다. 그리고 불어를 할 줄 아는 사람이 필요합니다. 제가 모르는 단어를 가르쳐 주시면 정말 고맙겠습니다. 책에 대해 물어보고 싶은 것이 있으면 톰에게 말해 주세요. 톰은 도서관에서 일하는 제 친구입니다. 토요일 오후에는 도서관 앞에서 기타를 치고 있을 겁니다. 톰은 한국에서 만들어진 기타를 가지고 있습니다. 갈색 기타를 들고 있는 사람을 보면 인사하세요. 많이 와 주세요. 기다리겠습니다.",
    "Each description stands before its noun: 별에 대해 설명하는 책, 불어를 할 줄 아는 사람, 도서관에서 일하는 제 친구, 한국에서 만들어진 기타. The notice is invented for the exercise."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Handle a service problem",
  "goal": "Explain a service problem, acknowledge inconvenience, and move the exchange toward a solution.",
  "can": [
   "Use 고장났어 to state a problem clearly.",
   "Use 죄송해요 and 천만에요 to manage a service exchange."
  ],
  "words": [
   [
    "핸드폰이",
    "the mobile phone as subject",
    "phrase",
    "haendeuponi"
   ],
   [
    "고장났어",
    "broke; is broken",
    "v",
    "gojangnasseo"
   ],
   [
    "계산서",
    "bill",
    "n",
    "gyesanseo"
   ],
   [
    "실례합니다",
    "excuse me",
    "phrase",
    "sillyehamnida"
   ],
   [
    "화장실이",
    "the restroom as subject",
    "phrase",
    "hwajangsiri"
   ],
   [
    "어디에요",
    "where is it",
    "phrase",
    "eodieyo"
   ],
   [
    "오랫동안",
    "for a long time",
    "adv",
    "oraetdongan"
   ],
   [
    "편지를",
    "a letter as object",
    "phrase",
    "pyeonjireul"
   ],
   [
    "죄송해요",
    "I am sorry",
    "phrase",
    "joesonghaeyo"
   ],
   [
    "어젯밤",
    "last night",
    "n",
    "eojetbam"
   ]
  ],
  "grammar": {
   "title": "Handle a service problem",
   "summary": "핸드폰이 고장났어. (My phone got broken.) illustrates the unit’s focus: explain a service problem, acknowledge inconvenience, and move the exchange toward a solution.",
   "body": [
    "Start with the concrete difficulty. **핸드폰이 고장났어.** gives the listener a device and its problem immediately. It is a familiar-style statement; use this attested wording in an exchange with someone you know, rather than treating it as a universally polite service formula.",
    "A service encounter also needs clear orientation. **실례합니다, 화장실이 어디에요?** combines an attention-getting expression with a specific question, while **여기 계산서 입니다.** identifies what is being handed over. Their practical roles differ even though both help move the encounter forward.",
    "Distinguish acknowledging inconvenience from proposing help. **오랫동안 편지를 못 써서 죄송해요.** states what the apology concerns; **아마 이게 도움이 될거야.** presents possible help without promising success. **어젯밤 일은 미안해.** supplies a shorter, familiar apology anchored to an event."
   ],
   "ex": [
    [
     "핸드폰이 고장났어.",
     "haendeuponi gojangnasseo. — My phone got broken."
    ],
    [
     "여기 계산서 입니다.",
     "yeogi gyesanseo imnida. — Here is the bill."
    ],
    [
     "실례합니다, 화장실이 어디에요?",
     "sillyehamnida, hwajangsiri eodieyo? — Excuse me, where is the restroom?"
    ],
    [
     "오랫동안 편지를 못 써서 죄송해요.",
     "oraetdongan pyeonjireul mot sseoseo joesonghaeyo. — Please forgive me for not having written for a long time."
    ],
    [
     "어젯밤 일은 미안해.",
     "eojetbam ireun mianhae. — I'm sorry about last night."
    ],
    [
     "아마 이게 도움이 될거야.",
     "ama ige doumi doelgeoya. — Maybe this would help."
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: My phone got broken.",
     [
      "핸드폰이 고장났어."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: Here is the bill.",
     [
      "여기 계산서 입니다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: Excuse me, where is the restroom?",
     [
      "실례합니다, 화장실이 어디에요?"
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: Please forgive me for not having written for a long time.",
     [
      "오랫동안 편지를 못 써서 죄송해요."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: I'm sorry about last night.",
     [
      "어젯밤 일은 미안해."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A friend helps with a broken phone",
   "lines": [
    [
     "A",
     "핸드폰이 고장났어.",
     "haendeuponi gojangnasseo. — My phone got broken."
    ],
    [
     "B",
     "아마 이게 도움이 될거야.",
     "ama ige doumi doelgeoya. — Maybe this would help."
    ],
    [
     "A",
     "그건 가능하지 않아!",
     "geugeon ganeunghaji ana! — That's not possible!"
    ],
    [
     "B",
     "제가 좀 도와 드릴까요?",
     "jega jom dowa deurilkkayo? — Can I help you?"
    ],
    [
     "A",
     "예!",
     "ye! — Yes!"
    ],
    [
     "B",
     "신경쓰지 마세요!",
     "singyeongsseuji maseyo! — Never mind!"
    ]
   ],
   "qs": [
    {
     "q": "What is the practical problem?",
     "a": [
      "A broken phone.",
      "The phone is broken."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Events without an actor",
  "goal": "Read and produce event reports that foreground an affected person or object.",
  "can": [
   "Interpret 만들어졌습니다 and 취소되었다 without inventing an agent.",
   "Recognise 받았다 and 해고당했다 as affected-subject expressions in the supplied reports."
  ],
  "words": [
   [
    "티비는",
    "the TV as topic",
    "phrase",
    "tibineun"
   ],
   [
    "만들어졌습니다",
    "was made",
    "v",
    "mandeureojyeotseumnida"
   ],
   [
    "미팅이",
    "the meeting as subject",
    "phrase",
    "mitingi"
   ],
   [
    "취소되었다",
    "was cancelled",
    "v",
    "chwisodoeeotda"
   ],
   [
    "헬리콥터로",
    "by helicopter",
    "phrase",
    "hellikopteoro"
   ],
   [
    "구조됐다",
    "were rescued",
    "v",
    "gujodwaetda"
   ],
   [
    "유죄",
    "guilt; guilty",
    "n",
    "yujoe"
   ],
   [
    "판결을",
    "a judgment as object",
    "phrase",
    "pangyeoreul"
   ],
   [
    "경고",
    "warning",
    "n",
    "gyeonggo"
   ],
   [
    "해고당했다",
    "was fired",
    "v",
    "haegodanghaetda"
   ]
  ],
  "grammar": {
   "title": "Events without an actor",
   "summary": "이 티비는 한국에서 만들어졌습니다. (This TV is made in Korea.) illustrates the unit’s focus: read and produce event reports that foreground an affected person or object.",
   "body": [
    "The documented features confirm that Korean has passives. In **이 티비는 한국에서 만들어졌습니다.**, the TV is the topic and the manufacturing location is given, but no manufacturer is named. Do not supply an agent merely because the English translation can contain 'by'.",
    "Compare **미팅이 취소되었다.** and **그들은 헬리콥터로 구조됐다.** Both foreground what happened to a subject. The helicopter expression identifies the means of rescue; it does not identify the people who carried it out. Learn these attested predicate forms without assuming they generate every Korean passive.",
    "Affected-subject reporting also uses lexical expressions. **나는 유죄 판결을 받았다.** literally presents receiving a guilty judgment, while **톰은 해고당했다.** reports dismissal. **우린 경고 받았었어.** places the warning further back in the speaker's account. Preserve these distinctions when choosing an English paraphrase."
   ],
   "ex": [
    [
     "이 티비는 한국에서 만들어졌습니다.",
     "i tibineun hangugeseo mandeureojyeotseumnida. — This TV is made in Korea."
    ],
    [
     "미팅이 취소되었다.",
     "mitingi chwisodoeeotda. — The meeting was cancelled."
    ],
    [
     "그들은 헬리콥터로 구조됐다.",
     "geudeureun hellikopteoro gujodwaetda. — They were rescued by helicopter."
    ],
    [
     "나는 유죄 판결을 받았다.",
     "naneun yujoe pangyeoreul badatda. — I was convicted."
    ],
    [
     "우린 경고 받았었어.",
     "urin gyeonggo badasseosseo. — We'd been warned."
    ],
    [
     "톰은 해고당했다.",
     "tomeun haegodanghaetda. — Tom has been fired."
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: This TV is made in Korea.",
     [
      "이 티비는 한국에서 만들어졌습니다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: The meeting was cancelled.",
     [
      "미팅이 취소되었다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: They were rescued by helicopter.",
     [
      "그들은 헬리콥터로 구조됐다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: I was convicted.",
     [
      "나는 유죄 판결을 받았다."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: We'd been warned.",
     [
      "우린 경고 받았었어."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After a rescue",
   "lines": [
    [
     "A",
     "계속 걱정했어.",
     "gyesok geokjeonghaesseo. — We've been worried."
    ],
    [
     "B",
     "그들은 헬리콥터로 구조됐다.",
     "geudeureun hellikopteoro gujodwaetda. — They were rescued by helicopter."
    ],
    [
     "A",
     "10분 전에 일어났습니다.",
     "10bun jeone ireonatseumnida. — It happened ten minutes ago."
    ],
    [
     "B",
     "우린 경고 받았었어.",
     "urin gyeonggo badasseosseo. — We'd been warned."
    ],
    [
     "A",
     "그건 가능하지 않아!",
     "geugeon ganeunghaji ana! — That's not possible!"
    ],
    [
     "B",
     "우리가 잘못 들은 거 아닐까?",
     "uriga jalmot deureun geo anilkka? — Maybe we heard it wrong?"
    ]
   ],
   "qs": [
    {
     "q": "How were the people rescued?",
     "a": [
      "By helicopter."
     ]
    }
   ]
  },
  "text": {
   "title": "Three report extracts",
   "kind": "Article",
   "paras": [
    [
     "미팅이 취소되었다. 우린 경고 받았었어.",
     "mitingi chwisodoeeotda. urin gyeonggo badasseosseo. — The meeting was cancelled. We'd been warned."
    ],
    [
     "그들은 헬리콥터로 구조됐다. 우린 경고 받았었어.",
     "geudeureun hellikopteoro gujodwaetda. urin gyeonggo badasseosseo. — They were rescued by helicopter. We'd been warned."
    ],
    [
     "나는 유죄 판결을 받았다. 톰은 해고당했다.",
     "naneun yujoe pangyeoreul badatda. tomeun haegodanghaetda. — I was convicted. Tom has been fired."
    ]
   ],
   "qs": [
    {
     "q": "Which extract leaves the rescuer unnamed?",
     "a": [
      "The helicopter rescue extract.",
      "The second extract."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words as a collection of short incident-report extracts. Describe cancellation, rescue, warning, and an employment outcome. Keep the agent unnamed when the source leaves it unnamed. Use the supplied Korean material.",
   "sub": "Affected subjects remain clear; missing agents are not guessed; the report fragments remain distinct.",
   "use": [
    "취소되었다",
    "구조됐다",
    "해고당했다"
   ],
   "model": [
    "1) 어제 오후에 하기로 한 미팅이 취소되었다. 취소된 이유는 아직 알려지지 않았다. 다음 미팅 날짜도 아직 결정되지 않았다. 2) 길을 잃은 두 사람이 오늘 아침에 산에서 발견되었다. 그들은 헬리콥터로 구조됐다. 두 사람은 곧 병원으로 이송되었다. 한 사람은 다리를 다쳤다. 3) 어제 이 지역에 눈이 많이 왔다. 두 사람은 산에 가면 위험하다는 경고를 받았었다. 그 경고는 며칠 전에 있었다. 4) 톰은 어제 회사에서 해고당했다. 지난주에 회사의 중요한 서류가 사라진 것이 발견되었다. 톰은 의심을 받았다. 그러나 톰은 유죄 판결을 받지 않았다. 누가 서류를 훔쳤는지 아직 밝혀지지 않았다. 5) 도난당한 텔레비전이 어제 공원에서 발견되었다. 이 텔레비전은 한국에서 만들어졌다.",
    "Five separate extracts keep the person or thing affected as the subject (취소되었다, 구조됐다, 경고를 받았었다, 해고당했다) and never guess who acted. The incidents are invented for the exercise."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Calibrate a prediction",
  "goal": "Distinguish possibility, confident expectation, and an inference that invites checking.",
  "can": [
   "Contrast 아마 with 틀림없이 and 분명히.",
   "Interpret 있을지도 모른다 and 아닐까 as uncertainty rather than a confirmed fact."
  ],
  "words": [
   [
    "나중에",
    "later",
    "adv",
    "najunge"
   ],
   [
    "성공할",
    "will succeed; succeeding prospectively",
    "v",
    "seonggonghal"
   ],
   [
    "함께할",
    "will join",
    "v",
    "hamkkehal"
   ],
   [
    "있을지도 모른다",
    "might be possible",
    "phrase",
    "isseuljido moreunda"
   ],
   [
    "틀림없이",
    "without doubt",
    "adv",
    "teullimeopsi"
   ],
   [
    "음악가일",
    "will be a musician",
    "phrase",
    "eumakgail"
   ],
   [
    "분명히",
    "definitely",
    "adv",
    "bunmyeonghi"
   ],
   [
    "올",
    "coming prospectively",
    "v",
    "ol"
   ],
   [
    "잘못",
    "incorrectly",
    "adv",
    "jalmot"
   ],
   [
    "들은",
    "heard, modifying a following noun",
    "v",
    "deureun"
   ]
  ],
  "grammar": {
   "title": "Calibrate a prediction",
   "summary": "지금 말고, 아마 나중에. (Not now; maybe later.) illustrates the unit’s focus: distinguish possibility, confident expectation, and an inference that invites checking.",
   "body": [
    "**너는 아마 성공할 것이다.** explicitly leaves room for uncertainty through **아마**. By contrast, **그는 분명히 올 것이다.** presents the arrival with strong confidence. The difference here is the speaker's commitment, not evidence that either event has already happened.",
    "In **톰도 우리와 함께할 수 있을지도 모른다.**, joining is presented as a possibility. Keep that uncertainty in your translation; replacing it with a firm promise would overstate what the speaker has said. **지금 말고, 아마 나중에.** similarly leaves the later alternative unsettled.",
    "**그 사람은 틀림없이 음악가일 거야.** makes a confident inference about someone's identity. **우리가 잘못 들은 거 아닐까?** instead invites consideration of a possible mistake. The question is a way to test an interpretation, not a categorical assertion that the hearing was wrong."
   ],
   "ex": [
    [
     "지금 말고, 아마 나중에.",
     "jigeum malgo, ama najunge. — Not now; maybe later."
    ],
    [
     "너는 아마 성공할 것이다.",
     "neoneun ama seonggonghal geosida. — Maybe you'll succeed."
    ],
    [
     "톰도 우리와 함께할 수 있을지도 모른다.",
     "tomdo uriwa hamkkehal su isseuljido moreunda. — Maybe Tom can join us."
    ],
    [
     "그 사람은 틀림없이 음악가일 거야.",
     "geu sarameun teullimeopsi eumakgail geoya. — He must be a musician."
    ],
    [
     "그는 분명히 올 것이다.",
     "geuneun bunmyeonghi ol geosida. — He will definitely come."
    ],
    [
     "우리가 잘못 들은 거 아닐까?",
     "uriga jalmot deureun geo anilkka? — Maybe we heard it wrong?"
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: Not now; maybe later.",
     [
      "지금 말고, 아마 나중에."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: Maybe you'll succeed.",
     [
      "너는 아마 성공할 것이다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: Maybe Tom can join us.",
     [
      "톰도 우리와 함께할 수 있을지도 모른다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: He must be a musician.",
     [
      "그 사람은 틀림없이 음악가일 거야."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: He will definitely come.",
     [
      "그는 분명히 올 것이다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Will everyone come?",
   "lines": [
    [
     "A",
     "톰도 우리와 함께할 수 있을지도 모른다.",
     "tomdo uriwa hamkkehal su isseuljido moreunda. — Maybe Tom can join us."
    ],
    [
     "B",
     "우리가 잘못 들은 거 아닐까?",
     "uriga jalmot deureun geo anilkka? — Maybe we heard it wrong?"
    ],
    [
     "A",
     "그는 분명히 올 것이다.",
     "geuneun bunmyeonghi ol geosida. — He will definitely come."
    ],
    [
     "B",
     "지금 말고, 아마 나중에.",
     "jigeum malgo, ama najunge. — Not now; maybe later."
    ],
    [
     "A",
     "그건 단지 내 추측일 뿐이야.",
     "geugeon danji nae chucheugil ppuniya. — That's just my guess."
    ],
    [
     "B",
     "우린 기다렸어.",
     "urin gidaryeosseo. — We waited."
    ]
   ],
   "qs": [
    {
     "q": "Which participant first expresses certainty about arrival?",
     "a": [
      "A.",
      "Speaker A."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Track reference across a passage",
  "goal": "Resolve demonstratives, location words, and omitted subjects across linked sentences.",
  "can": [
   "Resolve 이들 and 이곳을 through preceding context.",
   "Explain how 이것은 and 나머지는 select information already available to the reader."
  ],
  "words": [
   [
    "국제적으로",
    "internationally",
    "adv",
    "gukjejeogeuro"
   ],
   [
    "여행 조직이",
    "tour organisations as subject",
    "phrase",
    "yeohaeng jojigi"
   ],
   [
    "이들",
    "these entities",
    "phrase",
    "ideul"
   ],
   [
    "독립적으로",
    "independently",
    "adv",
    "dongnipjeogeuro"
   ],
   [
    "운영된다",
    "are operated",
    "v",
    "unyeongdoenda"
   ],
   [
    "무역 거점을",
    "trading bases as object",
    "phrase",
    "muyeok geojeomeul"
   ],
   [
    "이곳을",
    "this place as object",
    "phrase",
    "igoseul"
   ],
   [
    "찾아낸",
    "found; discovered",
    "v",
    "chajanaen"
   ],
   [
    "나머지는",
    "the rest as topic",
    "phrase",
    "nameojineun"
   ],
   [
    "바깥세상이",
    "the outside world as subject",
    "phrase",
    "bakkatsesangi"
   ]
  ],
  "grammar": {
   "title": "Track reference across a passage",
   "summary": "국제적으로 200개에 가까운 여행 조직이 있으며 이들 대부분은 독립적으로 운영된다. (Internationally, there are nearly 200 running tour organizations. Most of them operate independently.) illustrates the unit’s focus: resolve demonstratives, location words, and omitted subjects across linked sentences.",
   "body": [
    "In **국제적으로 200개에 가까운 여행 조직이 있으며 이들 대부분은 독립적으로 운영된다.**, **이들** resumes the previously introduced organisations. The reader must retain that plural set while moving to the claim about most of its members. No new group is introduced by the demonstrative.",
    "The sentence beginning **모로코 술탄은** first introduces rebuilding a city and later uses **이곳을** for that place. Follow the location through the intervening description of Spanish traders. This is a reference-tracking task: the nearest noun is not automatically the referent of every later expression.",
    "In **이것은 내가 동굴에서 찾아낸 것이다.**, **이것은** depends on a visible or previously identified object. In **내가 도울 수 있는 것은 다 했어. 나머지는 너에게 달렸어.**, **나머지는** selects the work left after the speaker's contribution. The documented optionality of subject pronouns supports reading context carefully rather than supplying a new explicit person at every clause."
   ],
   "ex": [
    [
     "국제적으로 200개에 가까운 여행 조직이 있으며 이들 대부분은 독립적으로 운영된다.",
     "gukjejeogeuro 200gaee gakkaun yeohaeng jojigi isseumyeo ideul daebubuneun dongnipjeogeuro unyeongdoenda. — Internationally, there are nearly 200 running tour organizations. Most of them operate independently."
    ],
    [
     "모로코 술탄은 다루 이 바드야(Daru l-Badya)라는 도시로 재건축하고, 여기에 무역 거점을 세운 스페인 상인들은 이곳을 카사블랑카라고 불렀다.",
     "moroko sultaneun daru i badeuya(Daru l-Badya)raneun dosiro jaegeonchukhago, yeogie muyeok geojeomeul seun seupein sangindeureun igoseul kasabeullangkarago bulleotda. — The Moroccan sultan rebuilt the city as Daru l-Badya and it was given the name Casablanca by Spanish traders who established trading bases there."
    ],
    [
     "이것은 내가 동굴에서 찾아낸 것이다.",
     "igeoseun naega donggureseo chajanaen geosida. — This is what I found in the cave."
    ],
    [
     "내가 도울 수 있는 것은 다 했어. 나머지는 너에게 달렸어.",
     "naega doul su inneun geoseun da haesseo. nameojineun neoege dallyeosseo. — I've done all I can to help you. The rest is up to you."
    ],
    [
     "산을 둘러싸고 있는 맑고 아름다운 하늘밖에는 보이지 않는다. 이 동굴 안에서는 바깥세상이 보이지도, 들리지도 않는다.",
     "saneul dulleossago inneun makgo areumdaun haneulbakkeneun boiji anneunda. i donggul aneseoneun bakkatsesangi boijido, deullijido anneunda. — Nothing can be seen other than the clear, beautiful sky above and the many surrounding mountains. Very little of this world can be seen or heard from inside the cave."
    ],
    [
     "이 제도는 남극반도 북쪽으로 약 120km 떨어져 있으며, 가장 큰 곳은 빌라 라스 에스트렐라가 정착한 킹 조지 섬이다.",
     "i jedoneun namgeukbando bukjjogeuro yak 120km tteoreojyeo isseumyeo, gajang keun goseun billa raseu eseuteurellaga jeongchakhan king joji seomida. — The archipelago lies 120 km north of the Peninsula. The largest is King George Island with the settlement of Villa Las Estrellas."
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: Internationally, there are nearly 200 running tour organizations. Most of them operate independently.",
     [
      "국제적으로 200개에 가까운 여행 조직이 있으며 이들 대부분은 독립적으로 운영된다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: The Moroccan sultan rebuilt the city as Daru l-Badya and it was given the name Casablanca by Spanish traders who established trading bases there.",
     [
      "모로코 술탄은 다루 이 바드야(Daru l-Badya)라는 도시로 재건축하고, 여기에 무역 거점을 세운 스페인 상인들은 이곳을 카사블랑카라고 불렀다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: This is what I found in the cave.",
     [
      "이것은 내가 동굴에서 찾아낸 것이다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: I've done all I can to help you. The rest is up to you.",
     [
      "내가 도울 수 있는 것은 다 했어. 나머지는 너에게 달렸어."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: Nothing can be seen other than the clear, beautiful sky above and the many surrounding mountains. Very little of this world can be seen or heard from inside the cave.",
     [
      "산을 둘러싸고 있는 맑고 아름다운 하늘밖에는 보이지 않는다. 이 동굴 안에서는 바깥세상이 보이지도, 들리지도 않는다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking what can be seen in a cave",
   "lines": [
    [
     "A",
     "이것은 내가 동굴에서 찾아낸 것이다.",
     "igeoseun naega donggureseo chajanaen geosida. — This is what I found in the cave."
    ],
    [
     "B",
     "잘 보이나요?",
     "jal boinayo? — Can you see it clearly?"
    ],
    [
     "A",
     "산을 둘러싸고 있는 맑고 아름다운 하늘밖에는 보이지 않는다. 이 동굴 안에서는 바깥세상이 보이지도, 들리지도 않는다.",
     "saneul dulleossago inneun makgo areumdaun haneulbakkeneun boiji anneunda. i donggul aneseoneun bakkatsesangi boijido, deullijido anneunda. — Nothing can be seen other than the clear, beautiful sky above and the many surrounding mountains. Very little of this world can be seen or heard from inside the cave."
    ],
    [
     "B",
     "제가 좀 도와 드릴까요?",
     "jega jom dowa deurilkkayo? — Can I help you?"
    ],
    [
     "A",
     "예!",
     "ye! — Yes!"
    ],
    [
     "B",
     "내가 도울 수 있는 것은 다 했어. 나머지는 너에게 달렸어.",
     "naega doul su inneun geoseun da haesseo. nameojineun neoege dallyeosseo. — I've done all I can to help you. The rest is up to you."
    ]
   ],
   "qs": [
    {
     "q": "What does “the rest” refer to?",
     "a": [
      "The remaining work.",
      "The work still to be done."
     ]
    }
   ]
  },
  "text": {
   "title": "Reference in three short extracts",
   "kind": "Article",
   "paras": [
    [
     "국제적으로 200개에 가까운 여행 조직이 있으며 이들 대부분은 독립적으로 운영된다. 이 제도는 남극반도 북쪽으로 약 120km 떨어져 있으며, 가장 큰 곳은 빌라 라스 에스트렐라가 정착한 킹 조지 섬이다.",
     "gukjejeogeuro 200gaee gakkaun yeohaeng jojigi isseumyeo ideul daebubuneun dongnipjeogeuro unyeongdoenda. i jedoneun namgeukbando bukjjogeuro yak 120km tteoreojyeo isseumyeo, gajang keun goseun billa raseu eseuteurellaga jeongchakhan king joji seomida. — Internationally, there are nearly 200 running tour organizations. Most of them operate independently. The archipelago lies 120 km north of the Peninsula. The largest is King George Island with the settlement of Villa Las Estrellas."
    ],
    [
     "모로코 술탄은 다루 이 바드야(Daru l-Badya)라는 도시로 재건축하고, 여기에 무역 거점을 세운 스페인 상인들은 이곳을 카사블랑카라고 불렀다. 이것은 내가 동굴에서 찾아낸 것이다.",
     "moroko sultaneun daru i badeuya(Daru l-Badya)raneun dosiro jaegeonchukhago, yeogie muyeok geojeomeul seun seupein sangindeureun igoseul kasabeullangkarago bulleotda. igeoseun naega donggureseo chajanaen geosida. — The Moroccan sultan rebuilt the city as Daru l-Badya and it was given the name Casablanca by Spanish traders who established trading bases there. This is what I found in the cave."
    ],
    [
     "산을 둘러싸고 있는 맑고 아름다운 하늘밖에는 보이지 않는다. 이 동굴 안에서는 바깥세상이 보이지도, 들리지도 않는다. 이것은 내가 동굴에서 찾아낸 것이다.",
     "saneul dulleossago inneun makgo areumdaun haneulbakkeneun boiji anneunda. i donggul aneseoneun bakkatsesangi boijido, deullijido anneunda. igeoseun naega donggureseo chajanaen geosida. — Nothing can be seen other than the clear, beautiful sky above and the many surrounding mountains. Very little of this world can be seen or heard from inside the cave. This is what I found in the cave."
    ]
   ],
   "qs": [
    {
     "q": "What does the plural demonstrative in the first extract refer to?",
     "a": [
      "The tour organisations."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Unpack nested descriptions",
  "goal": "Recover the main claim when several descriptions are embedded inside a long sentence.",
  "can": [
   "Locate the head noun after 논의되는 or 이해하지 못하는.",
   "Separate a person description from the later prediction 실망할 것이다."
  ],
  "words": [
   [
    "현지 관리팀에서",
    "within the local management team",
    "phrase",
    "hyeonji gwallitimeseo"
   ],
   [
    "시간대에 따라",
    "according to time zones",
    "phrase",
    "sigandaee ttara"
   ],
   [
    "자율성을",
    "autonomy as object",
    "phrase",
    "jayulseongeul"
   ],
   [
    "미라를",
    "the mummy as object",
    "phrase",
    "mirareul"
   ],
   [
    "증거를",
    "evidence as object",
    "phrase",
    "jeunggeoreul"
   ],
   [
    "실망할",
    "will be disappointed",
    "v",
    "silmanghal"
   ],
   [
    "제시된",
    "presented",
    "v",
    "jesidoen"
   ],
   [
    "견해는",
    "the views as topic",
    "phrase",
    "gyeonhaeneun"
   ],
   [
    "방문객들이",
    "visitors as subject",
    "phrase",
    "bangmungaekdeuri"
   ],
   [
    "오락거리를",
    "entertainment as object",
    "phrase",
    "orakgeorireul"
   ]
  ],
  "grammar": {
   "title": "Unpack nested descriptions",
   "summary": "그들은 현지 관리팀에서 이해하지 못하는 변화하는 시간대에 따라 팀들과 만날 수 있기 때문에 종종 기존 팀원들 보다 더 많은 자율성을 갖습니다. (They often have more autonomy than conventional team members as their teams may meet according to varying time zones which may not be understood by their local management.) illustrates the unit’s focus: recover the main claim when several descriptions are embedded inside a long sentence.",
   "body": [
    "In the example beginning **그들은 현지 관리팀에서**, the phrase **이해하지 못하는 변화하는 시간대에 따라** requires you to keep two descriptions attached to the time zones. The main claim comes later, with **자율성을 갖습니다**. Read the head noun and the main predicate before translating the entire sentence.",
    "The example beginning **미라를 관에서** delays its main prediction until **실망할 것이다**. The relevant person is identified by an interest in seeing evidence of damage. This extends the documented Relative clause–Noun order: the descriptive material can be long, but it still precedes the person it identifies.",
    "In **제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다.**, separate the views being assessed from the information used for comparison. The main evaluation is at the end. The example beginning **그들은 방문객들이** likewise embeds the visitors' desired experience inside the account of what the hosts provide."
   ],
   "ex": [
    [
     "그들은 현지 관리팀에서 이해하지 못하는 변화하는 시간대에 따라 팀들과 만날 수 있기 때문에 종종 기존 팀원들 보다 더 많은 자율성을 갖습니다.",
     "geudeureun hyeonji gwallitimeseo ihaehaji mothaneun byeonhwahaneun sigandaee ttara timdeulgwa mannal su itgi ttaemune jongjong gijon timwondeul boda deo maneun jayulseongeul gatseumnida. — They often have more autonomy than conventional team members as their teams may meet according to varying time zones which may not be understood by their local management."
    ],
    [
     "미라를 관에서 제거하려다 미이라가 훼손됐다는 증거를 보는 데 관심이 있는 사람은 머리와 어깨만 보여 실망할 것이다.",
     "mirareul gwaneseo jegeoharyeoda miiraga hwesondwaetdaneun jeunggeoreul boneun de gwansimi inneun sarameun meoriwa eokkaeman boyeo silmanghal geosida. — Anyone interested in seeing evidence of the damage to the mummy done during attempts to remove it from the coffin will be disappointed as only the head and shoulders are visible."
    ],
    [
     "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다.",
     "jesidoen gyeonhaeneun dareun goseseo eodeul su inneun deo sangsehan jeongbowa bigyohae juro pisangjeogigo, ilbanjeogimyeo, jinachige dansunhwadoen moseubida. — The views presented are often cursory, general and oversimplified compared to the more detailed information available elsewhere."
    ],
    [
     "그들은 방문객들이 계속 머물면서, 좋은 분위기를 이어갈 수 있도록 항상 특별한 음식, 음료, 오락거리를 구비하고 있다.",
     "geudeureun bangmungaekdeuri gyesok meomulmyeonseo, joeun bunwigireul ieogal su itdorok hangsang teukbyeolhan eumsik, eumnyo, orakgeorireul gubihago itda. — They usually have special food, drink and entertainment offers, to keep guests in a good mood, and keep them at the premise."
    ],
    [
     "스펙트럼의 또 다른 끝에서는 팀이 해오던 모든 것을 바꾸고 자신만의 방식으로 만들어야 한다고 생각하는 인지하지 못한 개인으로 바뀝니다.",
     "seupekteureomui tto dareun kkeuteseoneun timi haeodeon modeun geoseul bakkugo jasinmanui bangsigeuro mandeureoya handago saenggakhaneun injihaji mothan gaeineuro bakkwimnida. — At the other end of the spectrum, one morphs into an unrecognizable individual that feels he or she must change everything the team has been doing and make it their own."
    ],
    [
     "강의은 일반적으로 여기에서 논의되는 모든 문제에 대해 훨씬 더 자세히 다루며, 보통 실무 경험이 동반됩니다.",
     "ganguieun ilbanjeogeuro yeogieseo nonuidoeneun modeun munjee daehae hwolssin deo jasehi darumyeo, botong silmu gyeongheomi dongbandoemnida. — A course will normally cover all the issues discussed here in far greater detail, usually with practical experience."
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: They often have more autonomy than conventional team members as their teams may meet according to varying time zones which may not be understood by their local management.",
     [
      "그들은 현지 관리팀에서 이해하지 못하는 변화하는 시간대에 따라 팀들과 만날 수 있기 때문에 종종 기존 팀원들 보다 더 많은 자율성을 갖습니다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: Anyone interested in seeing evidence of the damage to the mummy done during attempts to remove it from the coffin will be disappointed as only the head and shoulders are visible.",
     [
      "미라를 관에서 제거하려다 미이라가 훼손됐다는 증거를 보는 데 관심이 있는 사람은 머리와 어깨만 보여 실망할 것이다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: The views presented are often cursory, general and oversimplified compared to the more detailed information available elsewhere.",
     [
      "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: They usually have special food, drink and entertainment offers, to keep guests in a good mood, and keep them at the premise.",
     [
      "그들은 방문객들이 계속 머물면서, 좋은 분위기를 이어갈 수 있도록 항상 특별한 음식, 음료, 오락거리를 구비하고 있다."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: At the other end of the spectrum, one morphs into an unrecognizable individual that feels he or she must change everything the team has been doing and make it their own.",
     [
      "스펙트럼의 또 다른 끝에서는 팀이 해오던 모든 것을 바꾸고 자신만의 방식으로 만들어야 한다고 생각하는 인지하지 못한 개인으로 바뀝니다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Evaluating a management explanation",
   "lines": [
    [
     "A",
     "그들은 현지 관리팀에서 이해하지 못하는 변화하는 시간대에 따라 팀들과 만날 수 있기 때문에 종종 기존 팀원들 보다 더 많은 자율성을 갖습니다.",
     "geudeureun hyeonji gwallitimeseo ihaehaji mothaneun byeonhwahaneun sigandaee ttara timdeulgwa mannal su itgi ttaemune jongjong gijon timwondeul boda deo maneun jayulseongeul gatseumnida. — They often have more autonomy than conventional team members as their teams may meet according to varying time zones which may not be understood by their local management."
    ],
    [
     "B",
     "어려워 보인다.",
     "eoryeowo boinda. — It seems difficult."
    ],
    [
     "A",
     "이 문제는 보기만큼 어렵지 않다.",
     "i munjeneun bogimankeum eoryeopji anta. — This problem is not so difficult as it seems."
    ],
    [
     "B",
     "우린 그렇게 생각 안 해요.",
     "urin geureoke saenggak an haeyo. — We don't believe so."
    ],
    [
     "A",
     "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다.",
     "jesidoen gyeonhaeneun dareun goseseo eodeul su inneun deo sangsehan jeongbowa bigyohae juro pisangjeogigo, ilbanjeogimyeo, jinachige dansunhwadoen moseubida. — The views presented are often cursory, general and oversimplified compared to the more detailed information available elsewhere."
    ],
    [
     "B",
     "우리가 잘못 들은 거 아닐까?",
     "uriga jalmot deureun geo anilkka? — Maybe we heard it wrong?"
    ]
   ],
   "qs": [
    {
     "q": "What advantage does the passage associate with the teams?",
     "a": [
      "More autonomy.",
      "Greater autonomy than conventional team members."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Read quantities without distortion",
  "goal": "Preserve ranges, approximations, thresholds, and comparison sets in quantitative descriptions.",
  "can": [
   "Distinguish 1~3마리의 from 30마리에 이르는.",
   "Preserve 약 120km and 200개에 가까운 as approximations.",
   "Identify the comparison set in 인구 비교."
  ],
  "words": [
   [
    "동족",
    "related members of the same kind",
    "n",
    "dongjok"
   ],
   [
    "성인 수컷과",
    "adult males and",
    "phrase",
    "seongin sukeotgwa"
   ],
   [
    "암컷과",
    "females and",
    "phrase",
    "amkeotgwa"
   ],
   [
    "새끼로",
    "of young animals",
    "phrase",
    "saekkiro"
   ],
   [
    "구성됩니다",
    "are composed",
    "v",
    "guseongdoemnida"
   ],
   [
    "남극반도",
    "Antarctic Peninsula",
    "n",
    "namgeukbando"
   ],
   [
    "북쪽으로",
    "to the north",
    "adv",
    "bukjjogeuro"
   ],
   [
    "인구",
    "population",
    "n",
    "ingu"
   ],
   [
    "국민보다",
    "than the citizens",
    "phrase",
    "gungminboda"
   ],
   [
    "여섯 개다",
    "there are six items",
    "phrase",
    "yeoseot gaeda"
   ]
  ],
  "grammar": {
   "title": "Read quantities without distortion",
   "summary": "무리는 1~3마리의 동족 성인 수컷과 무려 30마리에 이르는 암컷과 새끼로 구성됩니다. (Prides are made up of one to three related adult males, along with as many as thirty females and cubs.) illustrates the unit’s focus: preserve ranges, approximations, thresholds, and comparison sets in quantitative descriptions.",
   "body": [
    "In the example beginning **무리는 1~3마리의**, the male count is a range, while **30마리에 이르는** gives an upper-reaching quantity for females and young. Keep the two groups separate. The documented classifier requirement is visible in the animal counts; a numeral alone would lose part of the attested expression.",
    "Compare **약 120km** in the archipelago example with **200개에 가까운** in the tour-organisation example. Both signal approximation, but only the latter explicitly describes closeness to a number. Neither licenses silently rewriting the quantity as an exact count.",
    "The example beginning **많은 사람을 깜짝 놀라게 할 인구 비교:** compares African Americans living in the United States with Canadian citizens. Preserve those population definitions; this is not a comparison of the entire populations of the two countries. By contrast, **현재 다토에바에는 몽골어 문장이 여섯 개다.** gives a count explicitly anchored to the source's present."
   ],
   "ex": [
    [
     "무리는 1~3마리의 동족 성인 수컷과 무려 30마리에 이르는 암컷과 새끼로 구성됩니다.",
     "murineun 1~3mariui dongjok seongin sukeotgwa muryeo 30marie ireuneun amkeotgwa saekkiro guseongdoemnida. — Prides are made up of one to three related adult males, along with as many as thirty females and cubs."
    ],
    [
     "이 제도는 남극반도 북쪽으로 약 120km 떨어져 있으며, 가장 큰 곳은 빌라 라스 에스트렐라가 정착한 킹 조지 섬이다.",
     "i jedoneun namgeukbando bukjjogeuro yak 120km tteoreojyeo isseumyeo, gajang keun goseun billa raseu eseuteurellaga jeongchakhan king joji seomida. — The archipelago lies 120 km north of the Peninsula. The largest is King George Island with the settlement of Villa Las Estrellas."
    ],
    [
     "국제적으로 200개에 가까운 여행 조직이 있으며 이들 대부분은 독립적으로 운영된다.",
     "gukjejeogeuro 200gaee gakkaun yeohaeng jojigi isseumyeo ideul daebubuneun dongnipjeogeuro unyeongdoenda. — Internationally, there are nearly 200 running tour organizations. Most of them operate independently."
    ],
    [
     "많은 사람을 깜짝 놀라게 할 인구 비교: 미국에 사는 아프리카계 미국인이 캐나다 국민보다 많습니다.",
     "maneun sarameul kkamjjak nollage hal ingu bigyo: miguge saneun apeurikagye migugini kaenada gungminboda manseumnida. — For a comparison of population that surprises many: There are more African Americans living in the US than there are Canadian citizens."
    ],
    [
     "현재 다토에바에는 몽골어 문장이 여섯 개다.",
     "hyeonjae datoebaeneun monggoreo munjangi yeoseot gaeda. — There are six sentences in Mongolian in Tatoeba as of now."
    ],
    [
     "한 해의 다른 기간 동안에 이곳에서 보다 작은 토너먼트와 경기들을 관람하는 것 또한 가능합니다.",
     "han haeui dareun gigan dongane igoseseo boda jageun toneomeonteuwa gyeonggideureul gwallamhaneun geot ttohan ganeunghamnida. — Smaller tournaments and matches can also be seen here at other times of the year."
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: Prides are made up of one to three related adult males, along with as many as thirty females and cubs.",
     [
      "무리는 1~3마리의 동족 성인 수컷과 무려 30마리에 이르는 암컷과 새끼로 구성됩니다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: The archipelago lies 120 km north of the Peninsula. The largest is King George Island with the settlement of Villa Las Estrellas.",
     [
      "이 제도는 남극반도 북쪽으로 약 120km 떨어져 있으며, 가장 큰 곳은 빌라 라스 에스트렐라가 정착한 킹 조지 섬이다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: Internationally, there are nearly 200 running tour organizations. Most of them operate independently.",
     [
      "국제적으로 200개에 가까운 여행 조직이 있으며 이들 대부분은 독립적으로 운영된다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: For a comparison of population that surprises many: There are more African Americans living in the US than there are Canadian citizens.",
     [
      "많은 사람을 깜짝 놀라게 할 인구 비교: 미국에 사는 아프리카계 미국인이 캐나다 국민보다 많습니다."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: There are six sentences in Mongolian in Tatoeba as of now.",
     [
      "현재 다토에바에는 몽골어 문장이 여섯 개다."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking a population comparison",
   "lines": [
    [
     "A",
     "많은 사람을 깜짝 놀라게 할 인구 비교: 미국에 사는 아프리카계 미국인이 캐나다 국민보다 많습니다.",
     "maneun sarameul kkamjjak nollage hal ingu bigyo: miguge saneun apeurikagye migugini kaenada gungminboda manseumnida. — For a comparison of population that surprises many: There are more African Americans living in the US than there are Canadian citizens."
    ],
    [
     "B",
     "우리가 잘못 들은 거 아닐까?",
     "uriga jalmot deureun geo anilkka? — Maybe we heard it wrong?"
    ],
    [
     "A",
     "나는 질문이 있다.",
     "naneun jilmuni itda. — I have a question."
    ],
    [
     "B",
     "어려워 보인다.",
     "eoryeowo boinda. — It seems difficult."
    ],
    [
     "A",
     "이 문제는 보기만큼 어렵지 않다.",
     "i munjeneun bogimankeum eoryeopji anta. — This problem is not so difficult as it seems."
    ],
    [
     "B",
     "그건 단지 내 추측일 뿐이야.",
     "geugeon danji nae chucheugil ppuniya. — That's just my guess."
    ]
   ],
   "qs": [
    {
     "q": "Which groups are compared in the population claim?",
     "a": [
      "African Americans in the US and Canadian citizens."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words as a reader’s quantitative fact sheet based only on the supplied extracts. Preserve one range, one approximation, one exact source-time count, and the precise populations in a comparison. Present these as source statements, not as newly verified current facts.",
   "sub": "Numerals keep their classifiers and qualifiers; comparison groups stay explicit; historical source claims are not silently updated.",
   "use": [
    "동족",
    "남극반도",
    "인구"
   ],
   "model": [
    "여기에 나오는 숫자는 모두 제가 읽은 문장에 있는 숫자입니다. 이 숫자가 지금도 정확하다고 할 수 없습니다. 첫째, 범위가 있는 문장입니다. 무리는 1~3마리의 동족 성인 수컷과 무려 30마리에 이르는 암컷과 새끼로 구성됩니다. 이 말은 암컷과 새끼가 항상 30마리 있다는 것을 의미하지 않습니다. 둘째, 정확하지 않은 숫자가 있는 문장입니다. 이 제도는 남극반도 북쪽으로 약 120km 떨어져 있습니다. 또 다른 문장에 따르면 국제적으로 200개에 가까운 여행 조직이 있습니다. 이 말은 조직이 정확하게 200개 있다는 것을 의미하지 않습니다. 셋째, 문장을 쓴 때의 정확한 숫자입니다. 현재 다토에바에는 몽골어 문장이 여섯 개다. 여기에서 현재는 오늘이 아니라 이 문장을 쓴 때를 의미합니다. 넷째, 인구 비교입니다. 미국에 사는 아프리카계 미국인이 캐나다 국민보다 많다고 합니다. 미국의 모든 사람을 캐나다 국민과 비교하는 것이 아닙니다.",
    "The opening says that the figures come from the extracts and cannot be taken as correct today; each entry then keeps its qualifier (1~3마리, 약, 200개에 가까운, 현재) and the two groups compared."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Read a scientific mechanism critically",
  "goal": "Separate a mechanism, its conditions, and its technical classification in specialist prose.",
  "can": [
   "Trace causal roles through 내보내도록 합니다.",
   "Distinguish classification in 분야를 이루고 있습니다 from a mechanism.",
   "Explain why technical labels require scrutiny even when a sentence is grammatical."
  ],
  "words": [
   [
    "공명에서",
    "in resonance",
    "phrase",
    "gongmyeongeseo"
   ],
   [
    "자기장",
    "magnetic field",
    "n",
    "jagijang"
   ],
   [
    "전파는",
    "radio waves as topic",
    "phrase",
    "jeonpaneun"
   ],
   [
    "원자가",
    "atoms as subject",
    "phrase",
    "wonjaga"
   ],
   [
    "무선 신호를",
    "radio signals as object",
    "phrase",
    "museon sinhoreul"
   ],
   [
    "내보내도록",
    "so as to emit",
    "v",
    "naebonaedorok"
   ],
   [
    "자연적 요인들은",
    "natural factors as topic",
    "phrase",
    "jayeonjeok yoindeureun"
   ],
   [
    "조류의",
    "of the algae",
    "phrase",
    "joryuui"
   ],
   [
    "개체 수를",
    "population size as object",
    "phrase",
    "gaeche sureul"
   ],
   [
    "지능적 적응을",
    "intelligent adaptation as object",
    "phrase",
    "jineungjeok jeogeungeul"
   ]
  ],
  "grammar": {
   "title": "Read a scientific mechanism critically",
   "summary": "이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다. (In this resonance, magnetic field and radio waves cause atoms to give off tiny radio signals.) illustrates the unit’s focus: separate a mechanism, its conditions, and its technical classification in specialist prose.",
   "body": [
    "In **이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다.**, distinguish the setting, the causal inputs, and the emitting entities. **원자가** identifies the atoms as the emitters inside the larger causal account. Preserve those roles when explaining the mechanism to a specialist reader.",
    "The example beginning **자연적 요인들은** connects intersecting factors, suitable conditions, and population increase. **교차될 수 있다** expresses a possible interaction, so a paraphrase that guarantees an increase would be stronger than the source. Specialist reading requires preserving modality alongside technical nouns.",
    "The example beginning **AI는 공상 과학을** contrasts a cultural association with a disciplinary classification, ending with **분야를 이루고 있습니다**. That is different from the resonance sentence's causal explanation. Identify the work a sentence is doing before deciding how much technical detail a paraphrase must preserve."
   ],
   "ex": [
    [
     "이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다.",
     "i gongmyeongeseo, jagijang mit jeonpaneun wonjaga misehan museon sinhoreul naebonaedorok hamnida. — In this resonance, magnetic field and radio waves cause atoms to give off tiny radio signals."
    ],
    [
     "자연적 요인들은 이 조류의 개체 수를 극적으로 증가시키며 이상적인 환경을 조성하기 위해 교차될 수 있다.",
     "jayeonjeok yoindeureun i joryuui gaeche sureul geukjeogeuro jeunggasikimyeo isangjeogin hwangyeongeul joseonghagi wihae gyochadoel su itda. — Natural factors can intersect to produce ideal conditions, allowing this algae to increase in number dramatically."
    ],
    [
     "AI는 공상 과학을 강력히 떠올리게 하지만, 컴퓨터의 행동, 학습 및 지능적 적응을 다루는 컴퓨터 과학에서 매우 중요한 분야를 이루고 있습니다.",
     "AIneun gongsang gwahageul gangnyeokhi tteoollige hajiman, keompyuteoui haengdong, hakseup mit jineungjeok jeogeungeul daruneun keompyuteo gwahageseo maeu jungyohan bunyareul irugo itseumnida. — Although AI has a strong connotation of science fiction, AI forms a very important branch of computer science, dealing with behavior, learning and intelligent adaptation in a machine."
    ],
    [
     "인터넷의 뚜렷한 특성은 사용 및 만족도 접근 방식의 측면에서 추가적인 차원으로 이어진다.",
     "inteonesui tturyeothan teukseongeun sayong mit manjokdo jeopgeun bangsigui cheungmyeoneseo chugajeogin chawoneuro ieojinda. — The distinct characteristics of the Internet lead to additional dimensions in terms of the uses and gratifications approach."
    ],
    [
     "하위문화는 구성원의 연령, 민족, 계급, 위치 및/또는 성별 때문에 구별될 수 있다.",
     "hawimunhwaneun guseongwonui yeollyeong, minjok, gyegeup, wichi mit/ttoneun seongbyeol ttaemune gubyeoldoel su itda. — Subcultures can be distinctive because of the age, ethnicity, class, location, and/or gender of the members."
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: In this resonance, magnetic field and radio waves cause atoms to give off tiny radio signals.",
     [
      "이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: Natural factors can intersect to produce ideal conditions, allowing this algae to increase in number dramatically.",
     [
      "자연적 요인들은 이 조류의 개체 수를 극적으로 증가시키며 이상적인 환경을 조성하기 위해 교차될 수 있다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: Although AI has a strong connotation of science fiction, AI forms a very important branch of computer science, dealing with behavior, learning and intelligent adaptation in a machine.",
     [
      "AI는 공상 과학을 강력히 떠올리게 하지만, 컴퓨터의 행동, 학습 및 지능적 적응을 다루는 컴퓨터 과학에서 매우 중요한 분야를 이루고 있습니다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: The distinct characteristics of the Internet lead to additional dimensions in terms of the uses and gratifications approach.",
     [
      "인터넷의 뚜렷한 특성은 사용 및 만족도 접근 방식의 측면에서 추가적인 차원으로 이어진다."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: Subcultures can be distinctive because of the age, ethnicity, class, location, and/or gender of the members.",
     [
      "하위문화는 구성원의 연령, 민족, 계급, 위치 및/또는 성별 때문에 구별될 수 있다."
     ]
    ]
   ],
   "mistake": [
    "단 하나의 진실은 현실이다.",
    "이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다.",
    "When asked to explain the supplied signal-emission mechanism, the first sentence substitutes an abstract assertion for a causal account. The second identifies the setting, causal inputs, and emitters. Both are grammatical; the error is using a philosophical claim where a mechanism is required."
   ]
  },
  "dialogue": {
   "title": "Discussing a signal mechanism",
   "lines": [
    [
     "A",
     "이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다.",
     "i gongmyeongeseo, jagijang mit jeonpaneun wonjaga misehan museon sinhoreul naebonaedorok hamnida. — In this resonance, magnetic field and radio waves cause atoms to give off tiny radio signals."
    ],
    [
     "B",
     "어려워 보인다.",
     "eoryeowo boinda. — It seems difficult."
    ],
    [
     "A",
     "이 문제는 보기만큼 어렵지 않다.",
     "i munjeneun bogimankeum eoryeopji anta. — This problem is not so difficult as it seems."
    ],
    [
     "B",
     "나는 질문이 있다.",
     "naneun jilmuni itda. — I have a question."
    ],
    [
     "A",
     "제가 좀 도와 드릴까요?",
     "jega jom dowa deurilkkayo? — Can I help you?"
    ],
    [
     "B",
     "예!",
     "ye! — Yes!"
    ]
   ],
   "qs": [
    {
     "q": "What emits the signals in the mechanism?",
     "a": [
      "Atoms.",
      "The atoms."
     ]
    }
   ]
  },
  "text": {
   "title": "Extracts from a specialist reading workshop",
   "kind": "Article",
   "paras": [
    [
     "이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다. 자연적 요인들은 이 조류의 개체 수를 극적으로 증가시키며 이상적인 환경을 조성하기 위해 교차될 수 있다.",
     "i gongmyeongeseo, jagijang mit jeonpaneun wonjaga misehan museon sinhoreul naebonaedorok hamnida. jayeonjeok yoindeureun i joryuui gaeche sureul geukjeogeuro jeunggasikimyeo isangjeogin hwangyeongeul joseonghagi wihae gyochadoel su itda. — In this resonance, magnetic field and radio waves cause atoms to give off tiny radio signals. Natural factors can intersect to produce ideal conditions, allowing this algae to increase in number dramatically."
    ],
    [
     "AI는 공상 과학을 강력히 떠올리게 하지만, 컴퓨터의 행동, 학습 및 지능적 적응을 다루는 컴퓨터 과학에서 매우 중요한 분야를 이루고 있습니다. 인터넷의 뚜렷한 특성은 사용 및 만족도 접근 방식의 측면에서 추가적인 차원으로 이어진다.",
     "AIneun gongsang gwahageul gangnyeokhi tteoollige hajiman, keompyuteoui haengdong, hakseup mit jineungjeok jeogeungeul daruneun keompyuteo gwahageseo maeu jungyohan bunyareul irugo itseumnida. inteonesui tturyeothan teukseongeun sayong mit manjokdo jeopgeun bangsigui cheungmyeoneseo chugajeogin chawoneuro ieojinda. — Although AI has a strong connotation of science fiction, AI forms a very important branch of computer science, dealing with behavior, learning and intelligent adaptation in a machine. The distinct characteristics of the Internet lead to additional dimensions in terms of the uses and gratifications approach."
    ],
    [
     "하위문화는 구성원의 연령, 민족, 계급, 위치 및/또는 성별 때문에 구별될 수 있다. 인터넷의 뚜렷한 특성은 사용 및 만족도 접근 방식의 측면에서 추가적인 차원으로 이어진다.",
     "hawimunhwaneun guseongwonui yeollyeong, minjok, gyegeup, wichi mit/ttoneun seongbyeol ttaemune gubyeoldoel su itda. inteonesui tturyeothan teukseongeun sayong mit manjokdo jeopgeun bangsigui cheungmyeoneseo chugajeogin chawoneuro ieojinda. — Subcultures can be distinctive because of the age, ethnicity, class, location, and/or gender of the members. The distinct characteristics of the Internet lead to additional dimensions in terms of the uses and gratifications approach."
    ]
   ],
   "qs": [
    {
     "q": "Which extract describes signal emission?",
     "a": [
      "The first extract.",
      "The resonance extract."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words for a specialist reading handout. Organise the supplied descriptions into mechanism, classification, and possible interacting factors. Keep technical participants and uncertainty explicit.",
   "sub": "A mechanism has clear causal roles, a classification stays distinct from causation, and possible outcomes remain possible.",
   "use": [
    "공명에서",
    "원자가",
    "개체 수를"
   ],
   "model": [
    "이런 글을 읽을 때는 원인, 분류, 가능성을 구별하는 것이 중요합니다. 첫째, 원리를 설명하는 문장입니다. 이 공명에서, 자기장 및 전파는 원자가 미세한 무선 신호를 내보내도록 합니다. 신호를 보내는 것은 원자입니다. 자기장 및 전파는 그렇게 하도록 만드는 원인입니다. 둘째, 분류에 대한 문장입니다. AI는 공상 과학을 강력히 떠올리게 하지만, 컴퓨터의 행동, 학습 및 지능적 적응을 다루는 컴퓨터 과학에서 매우 중요한 분야를 이루고 있습니다. 여기에는 AI의 작동 원리에 대한 설명이 없습니다. 셋째, 여러 요인에 대한 문장입니다. 자연적 요인들은 서로 교차하여 이상적인 환경을 조성하고 이 조류의 개체 수를 극적으로 증가시킬 수 있습니다. 여기에서 조류는 새가 아니라 물에 사는 생물을 의미합니다. 하위문화는 구성원의 연령, 민족, 계급, 위치 또는 성별 때문에 구별될 수 있습니다. 이 두 문장은 가능성을 말할 뿐, 항상 그렇다는 것을 의미하지 않습니다.",
    "내보내도록 합니다 gives the causal roles, 분야를 이루고 있습니다 only classifies, and -(으)ㄹ 수 있습니다 keeps the outcomes possible; 조류 here means algae, not birds."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Build a public argument",
  "goal": "Analyse how an opening principle, a shared aspiration, and a social claim support persuasion.",
  "can": [
   "Distinguish the framing roles of 단 하나의 and 모두가.",
   "Explain the rhetorical scale of 세상은 넓고 without turning a value claim into evidence."
  ],
  "words": [
   [
    "단 하나의",
    "the single; the only",
    "phrase",
    "dan hanaui"
   ],
   [
    "진실은",
    "truth as topic",
    "phrase",
    "jinsireun"
   ],
   [
    "현실이다",
    "is reality",
    "phrase",
    "hyeonsirida"
   ],
   [
    "모두가",
    "everyone as subject",
    "phrase",
    "moduga"
   ],
   [
    "영원한",
    "lasting; eternal",
    "adj",
    "yeongwonhan"
   ],
   [
    "평화를",
    "peace as object",
    "phrase",
    "pyeonghwareul"
   ],
   [
    "다양한",
    "diverse",
    "adj",
    "dayanghan"
   ],
   [
    "삶과",
    "lives and",
    "phrase",
    "samgwa"
   ],
   [
    "덕으로",
    "with virtue",
    "phrase",
    "deogeuro"
   ],
   [
    "백성들이",
    "the people as subject",
    "phrase",
    "baekseongdeuri"
   ]
  ],
  "grammar": {
   "title": "Build a public argument",
   "summary": "단 하나의 진실은 현실이다. (The only truth is reality.) illustrates the unit’s focus: analyse how an opening principle, a shared aspiration, and a social claim support persuasion.",
   "body": [
    "**단 하나의 진실은 현실이다.** opens with exclusivity: **단 하나의** frames the proposition as a governing principle. That can be rhetorically forceful, but the wording itself supplies no supporting evidence. Analyse its role as an opening claim before adopting it as a conclusion.",
    "**모두가 영원한 평화를 원한다.** appeals to a shared aspiration through **모두가**. In **세상은 넓고, 그 안엔 다양한 삶과 언어, 문화들이 존재한다.**, the frame broadens to diversity. These sentences can support a public address, but a universal desire and a description of diversity do different argumentative work.",
    "The example beginning **덕으로 나라를 다스리면** links virtuous government with people's well-being and presents the claim as something said. Preserve that attributed status when discussing its persuasive force. **우린 그렇게 생각 안 해요.** supplies a concise dissenting response; a speaker must still supply reasons if the audience is to be persuaded.",
    "In **무엇보다도 우리를 지치게 하는 건 이해하는 일이야. 사는 건 생각하는 게 아니야.**, **무엇보다도** explicitly ranks the first claim. The next sentence gives a compressed distinction, not a detailed proof. In a speech analysis, identify that movement from priority to memorable formulation without inventing an unstated logical argument."
   ],
   "ex": [
    [
     "단 하나의 진실은 현실이다.",
     "dan hanaui jinsireun hyeonsirida. — The only truth is reality."
    ],
    [
     "모두가 영원한 평화를 원한다.",
     "moduga yeongwonhan pyeonghwareul wonhanda. — Everybody wants permanent peace."
    ],
    [
     "세상은 넓고, 그 안엔 다양한 삶과 언어, 문화들이 존재한다.",
     "sesangeun neolgo, geu anen dayanghan samgwa eoneo, munhwadeuri jonjaehanda. — In our wide world, there exist countless lifestyles, languages and cultures."
    ],
    [
     "덕으로 나라를 다스리면, 백성들이 편안히 잘살 수 있다고 했습니다.",
     "deogeuro narareul daseurimyeon, baekseongdeuri pyeonanhi jalsal su itdago haetseumnida. — It is said that people can live comfortably if the nation is ruled with virtue."
    ],
    [
     "무엇보다도 우리를 지치게 하는 건 이해하는 일이야. 사는 건 생각하는 게 아니야.",
     "mueotbodado urireul jichige haneun geon ihaehaneun iriya. saneun geon saenggakhaneun ge aniya. — What tires us, above all, is understanding. Living is not thinking."
    ],
    [
     "우린 그렇게 생각 안 해요.",
     "urin geureoke saenggak an haeyo. — We don't believe so."
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: The only truth is reality.",
     [
      "단 하나의 진실은 현실이다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: Everybody wants permanent peace.",
     [
      "모두가 영원한 평화를 원한다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: In our wide world, there exist countless lifestyles, languages and cultures.",
     [
      "세상은 넓고, 그 안엔 다양한 삶과 언어, 문화들이 존재한다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: It is said that people can live comfortably if the nation is ruled with virtue.",
     [
      "덕으로 나라를 다스리면, 백성들이 편안히 잘살 수 있다고 했습니다."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: What tires us, above all, is understanding. Living is not thinking.",
     [
      "무엇보다도 우리를 지치게 하는 건 이해하는 일이야. 사는 건 생각하는 게 아니야."
     ]
    ]
   ],
   "mistake": [
    "우린 그렇게 생각 안 해요.",
    "모두가 영원한 평화를 원한다.",
    "For the task of opening with the supplied shared aspiration, the first sentence expresses dissent instead. The second states the aspiration. This is a rhetorical task mismatch, not a grammatical error."
   ]
  },
  "dialogue": {
   "title": "Rehearsing a public address",
   "lines": [
    [
     "A",
     "모두가 영원한 평화를 원한다.",
     "moduga yeongwonhan pyeonghwareul wonhanda. — Everybody wants permanent peace."
    ],
    [
     "B",
     "우린 그렇게 생각 안 해요.",
     "urin geureoke saenggak an haeyo. — We don't believe so."
    ],
    [
     "A",
     "세상은 넓고, 그 안엔 다양한 삶과 언어, 문화들이 존재한다.",
     "sesangeun neolgo, geu anen dayanghan samgwa eoneo, munhwadeuri jonjaehanda. — In our wide world, there exist countless lifestyles, languages and cultures."
    ],
    [
     "B",
     "나는 질문이 있다.",
     "naneun jilmuni itda. — I have a question."
    ],
    [
     "A",
     "덕으로 나라를 다스리면, 백성들이 편안히 잘살 수 있다고 했습니다.",
     "deogeuro narareul daseurimyeon, baekseongdeuri pyeonanhi jalsal su itdago haetseumnida. — It is said that people can live comfortably if the nation is ruled with virtue."
    ],
    [
     "B",
     "그건 단지 내 추측일 뿐이야.",
     "geugeon danji nae chucheugil ppuniya. — That's just my guess."
    ]
   ],
   "qs": [
    {
     "q": "Which line explicitly challenges agreement?",
     "a": [
      "We do not think so.",
      "Speaker B’s first response."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Mediate a difficult explanation",
  "goal": "Adapt an explanation for a non-specialist while preserving its assessment and limits.",
  "can": [
   "Use 어려워 보인다 and 보기만큼 어렵지 않다 to distinguish appearance from assessment.",
   "Select between a detailed evaluation with 제시된 견해는 and a concise orientation with 정말 간단해."
  ],
  "words": [
   [
    "상세한",
    "detailed",
    "adj",
    "sangsehan"
   ],
   [
    "정보와",
    "with information",
    "phrase",
    "jeongbowa"
   ],
   [
    "피상적이고",
    "superficial and",
    "adj",
    "pisangjeogigo"
   ],
   [
    "일반적이며",
    "general and",
    "adj",
    "ilbanjeogimyeo"
   ],
   [
    "지나치게",
    "excessively",
    "adv",
    "jinachige"
   ],
   [
    "단순화된",
    "simplified",
    "v",
    "dansunhwadoen"
   ],
   [
    "보기만큼",
    "as much as it appears",
    "phrase",
    "bogimankeum"
   ],
   [
    "어렵지 않다",
    "is not difficult",
    "phrase",
    "eoryeopji anta"
   ],
   [
    "추측일 뿐이야",
    "is only a guess",
    "phrase",
    "chucheugil ppuniya"
   ],
   [
    "알파벳은",
    "the alphabet as topic",
    "phrase",
    "alpabeseun"
   ]
  ],
  "grammar": {
   "title": "Mediate a difficult explanation",
   "summary": "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다. (The views presented are often cursory, general and oversimplified compared to the more detailed information available elsewhere.) illustrates the unit’s focus: adapt an explanation for a non-specialist while preserving its assessment and limits.",
   "body": [
    "The example beginning **제시된 견해는** evaluates information as superficial, general, and overly simplified in comparison with fuller material. A mediator must preserve the comparison and the criticism. Reducing that sentence to **정말 간단해.** would lose the negative evaluation; simplicity alone is not the same claim as oversimplification.",
    "**어려워 보인다.** reports an appearance. **이 문제는 보기만큼 어렵지 않다.** explicitly revises that appearance by assessing the actual difficulty. When reassuring a non-specialist, choose the latter only when you intend that stronger assessment; do not present it as a meaning-equivalent translation of the former.",
    "**그건 단지 내 추측일 뿐이야.** limits the status of an interpretation. Retain that limitation when moving between a detailed explanation and a short audience-facing account. In a clarification exchange, **알파벳은 몇 개의 글자로 되어 있습니까?** also shows the value of replacing general confusion with a bounded question about a particular system."
   ],
   "ex": [
    [
     "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다.",
     "jesidoen gyeonhaeneun dareun goseseo eodeul su inneun deo sangsehan jeongbowa bigyohae juro pisangjeogigo, ilbanjeogimyeo, jinachige dansunhwadoen moseubida. — The views presented are often cursory, general and oversimplified compared to the more detailed information available elsewhere."
    ],
    [
     "이 문제는 보기만큼 어렵지 않다.",
     "i munjeneun bogimankeum eoryeopji anta. — This problem is not so difficult as it seems."
    ],
    [
     "어려워 보인다.",
     "eoryeowo boinda. — It seems difficult."
    ],
    [
     "정말 간단해.",
     "jeongmal gandanhae. — It's so simple."
    ],
    [
     "그건 단지 내 추측일 뿐이야.",
     "geugeon danji nae chucheugil ppuniya. — That's just my guess."
    ],
    [
     "알파벳은 몇 개의 글자로 되어 있습니까?",
     "alpabeseun myeot gaeui geuljaro doeeo itseumnikka? — How many letters are there in the alphabet?"
    ]
   ],
   "drills": [
    [
     "Using the wording of example 1, say in Korean: The views presented are often cursory, general and oversimplified compared to the more detailed information available elsewhere.",
     [
      "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다."
     ]
    ],
    [
     "Using the wording of example 2, say in Korean: This problem is not so difficult as it seems.",
     [
      "이 문제는 보기만큼 어렵지 않다."
     ]
    ],
    [
     "Using the wording of example 3, say in Korean: It seems difficult.",
     [
      "어려워 보인다."
     ]
    ],
    [
     "Using the wording of example 4, say in Korean: It's so simple.",
     [
      "정말 간단해."
     ]
    ],
    [
     "Using the wording of example 5, say in Korean: That's just my guess.",
     [
      "그건 단지 내 추측일 뿐이야."
     ]
    ]
   ],
   "mistake": [
    "정말 간단해.",
    "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다.",
    "When conveying the source’s criticism of oversimplified views, the first sentence loses both the criticism and the comparison with fuller information. The second preserves them. The first is grammatical but is not an adequate paraphrase."
   ]
  },
  "dialogue": {
   "title": "Assessing whether an explanation is too simple",
   "lines": [
    [
     "A",
     "정말 간단해.",
     "jeongmal gandanhae. — It's so simple."
    ],
    [
     "B",
     "제시된 견해는 다른 곳에서 얻을 수 있는 더 상세한 정보와 비교해 주로 피상적이고, 일반적이며, 지나치게 단순화된 모습이다.",
     "jesidoen gyeonhaeneun dareun goseseo eodeul su inneun deo sangsehan jeongbowa bigyohae juro pisangjeogigo, ilbanjeogimyeo, jinachige dansunhwadoen moseubida. — The views presented are often cursory, general and oversimplified compared to the more detailed information available elsewhere."
    ],
    [
     "A",
     "우린 그렇게 생각 안 해요.",
     "urin geureoke saenggak an haeyo. — We don't believe so."
    ],
    [
     "B",
     "그건 단지 내 추측일 뿐이야.",
     "geugeon danji nae chucheugil ppuniya. — That's just my guess."
    ],
    [
     "A",
     "어려워 보인다.",
     "eoryeowo boinda. — It seems difficult."
    ],
    [
     "B",
     "이 문제는 보기만큼 어렵지 않다.",
     "i munjeneun bogimankeum eoryeopji anta. — This problem is not so difficult as it seems."
    ]
   ],
   "qs": [
    {
     "q": "Does the speaker’s guess establish a fact?",
     "a": [
      "No.",
      "No, it is explicitly only a guess."
     ]
    }
   ]
  }
 }
]);
