import { advBlock } from './_adv.js';

// Modern Standard Arabic B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ARB = advBlock('arb', 28, [
 {
  "level": "B1",
  "title": "Obligation and room to rest",
  "goal": "Distinguish a duty from advice and from absence of obligation.",
  "can": [
   "Use عليك with an action or an أن clause to give advice.",
   "Use يتوجب علي for a personal duty and لا يتوجب عليك to remove a duty."
  ],
  "words": [
   [
    "أخذ استراحة",
    "taking a break",
    "phrase",
    "akhdh istirāḥa"
   ],
   [
    "تفكر",
    "think",
    "v",
    "tufakkir"
   ],
   [
    "عائلتك",
    "your family",
    "n",
    "ʿāʾilatuk"
   ],
   [
    "يتوجب",
    "is necessary",
    "v",
    "yatawajjab"
   ],
   [
    "عليَّ",
    "on me; incumbent on me",
    "prep",
    "ʿalayya"
   ],
   [
    "أسأل",
    "I ask",
    "v",
    "asʾal"
   ],
   [
    "أدرس",
    "I study",
    "v",
    "adrus"
   ],
   [
    "تحترم",
    "respect",
    "v",
    "taḥtarim"
   ],
   [
    "آراء الآخرين",
    "others’ opinions",
    "phrase",
    "ārāʾ al-ākharīn"
   ],
   [
    "عليك",
    "on you; incumbent on you",
    "prep",
    "ʿalayk"
   ]
  ],
  "grammar": {
   "title": "Advising without forbidding",
   "summary": "عليك أخذ استراحة. means “You need to take a break.”",
   "body": [
    "In **عليك أخذ استراحة.**, the speaker recommends an action. The expression **عليك** presents that action as something the listener needs to do; the context determines how strongly the advice is meant.",
    "Compare **عليك أن تفكر في عائلتك.** with **عليَّ أن أسأل.** The first addresses the listener; the second states the speaker’s own duty. Learn these complete frames rather than treating every English “must” as the same expression.",
    "In **لا يتوجب عليك العمل اليوم.**, the work is unnecessary today. This removes an obligation; it does not prohibit working. In contrast, **يتوجب علي الذهاب الآن.** asserts a present obligation.",
    "Advice can concern conduct as well as a practical action: **عليك أن تحترم آراء الآخرين.** asks for respect for other people’s opinions. Use this example to connect an obligation with the action it governs."
   ],
   "ex": [
    [
     "عليك أخذ استراحة.",
     "ʿalayka akhdh istirāḥa. — You need to take a break."
    ],
    [
     "عليك أن تفكر في عائلتك.",
     "ʿalayka an tufakkira fī ʿāʾilatik. — You must think of your family."
    ],
    [
     "لا يتوجب عليك العمل اليوم.",
     "lā yatawajjabu ʿalayka l-ʿamalu l-yawm. — You do not need to work today."
    ],
    [
     "يتوجب علي الذهاب الآن.",
     "yatawajjabu ʿalayya dh-dhahābu l-ān. — I must go now."
    ],
    [
     "عليَّ أن أسأل.",
     "ʿalayya an asʾal. — I have to ask."
    ],
    [
     "عليك أن تحترم آراء الآخرين.",
     "ʿalayka an taḥtarima ārāʾa l-ākharīn. — You need to respect others’ opinions."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: You need to take a break.",
     [
      "عليك أخذ استراحة."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: You must think of your family.",
     [
      "عليك أن تفكر في عائلتك."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: You do not need to work today.",
     [
      "لا يتوجب عليك العمل اليوم."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I must go now.",
     [
      "يتوجب علي الذهاب الآن."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I have to ask.",
     [
      "عليَّ أن أسأل."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A study partner offers advice",
   "lines": [
    [
     "A",
     "عليّ أن أدرس.",
     "ʿalayya an adrus. — I have to study."
    ],
    [
     "B",
     "عليك أخذ استراحة.",
     "ʿalayka akhdh istirāḥa. — You need to take a break."
    ],
    [
     "A",
     "يتوجب علي الذهاب الآن.",
     "yatawajjabu ʿalayya dh-dhahābu l-ān. — I must go now."
    ],
    [
     "B",
     "لا يتوجب عليك العمل اليوم.",
     "lā yatawajjabu ʿalayka l-ʿamalu l-yawm. — You do not need to work today."
    ],
    [
     "A",
     "عليك أن تفكر في عائلتك.",
     "ʿalayka an tufakkira fī ʿāʾilatik. — You must think of your family."
    ],
    [
     "B",
     "عليك أن تحترم آراء الآخرين.",
     "ʿalayka an taḥtarima ārāʾa l-ākharīn. — You need to respect others’ opinions."
    ]
   ],
   "qs": [
    {
     "q": "Does B forbid A to work?",
     "a": [
      "No. B says working is not necessary today."
     ]
    },
    {
     "q": "What must A respect?",
     "a": [
      "Other people’s opinions."
     ]
    }
   ]
  },
  "text": {
   "title": "A page from a study journal",
   "kind": "Story",
   "paras": [
    [
     "عليّ أن أدرس. عليَّ أن أسأل.",
     "ʿalayya an adrus. ʿalayya an asʾal. — I have to study. I have to ask."
    ],
    [
     "يتوجب علي الذهاب الآن. لا يتوجب عليك العمل اليوم.",
     "yatawajjabu ʿalayya dh-dhahābu l-ān. lā yatawajjabu ʿalayka l-ʿamalu l-yawm. — I must go now. You do not need to work today."
    ],
    [
     "عليك أخذ استراحة. عليك أن تفكر في عائلتك.",
     "ʿalayka akhdh istirāḥa. ʿalayka an tufakkira fī ʿāʾilatik. — You need to take a break. You must think of your family."
    ]
   ],
   "qs": [
    {
     "q": "Which sentence removes a duty?",
     "a": [
      "The statement that working today is not necessary."
     ]
    },
    {
     "q": "What two actions open the journal?",
     "a": [
      "Studying and asking."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words as a study journal with advice quoted from a friend. State your duties, explain which duty does not apply today, and include advice about rest and family. Build on the supplied Arabic sentences and connect them with simple sentences of your own.",
   "sub": "A clear difference between a personal duty, advice and absence of obligation.",
   "use": [
    "عليك",
    "يتوجب",
    "أخذ استراحة"
   ],
   "model": [
    "عليّ أن أدرس. عندي اختبار يوم الأحد، ولم أفهم الدرس الأخير جيدا. عليَّ أن أسأل المعلمة عنه غدا. جلست أمام كتبي خمس ساعات، وأنا الآن متعب جدا. اتصلت بي صديقتي سارة وقالت: «لا يتوجب عليك العمل اليوم، لأن اليوم عطلة. عليك أخذ استراحة.» قلت لها: «يتوجب علي الذهاب الآن إلى المكتبة.» قالت سارة: «المكتبة مفتوحة غدا أيضا. عليك أن تفكر في عائلتك.» أعتقد أنها على حق. العمل في المكتب ليس ضروريا اليوم، لكن الدراسة ضرورية قبل الاختبار. لذلك سوف أدرس ساعة واحدة فقط، وبعد ذلك سأتناول العشاء مع عائلتي وأنام مبكرا.",
    "The model separates the writer’s own duties (عليّ أن، يتوجب علي) from the friend’s advice (عليك) and from the duty that does not apply today (لا يتوجب عليك), and ends with a decision."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Possibility and inference",
  "goal": "Choose language that distinguishes a possibility, a probable judgement and a strong inference.",
  "can": [
   "Use من الممكن and لربما to propose explanations.",
   "Contrast من المحتمل with inferential لا بد."
  ],
  "words": [
   [
    "من الممكن",
    "it is possible",
    "phrase",
    "mina l-mumkin"
   ],
   [
    "نسيت",
    "I forgot",
    "v",
    "nasīt"
   ],
   [
    "مفاتيحي",
    "my keys",
    "n",
    "mafātīḥī"
   ],
   [
    "لربما",
    "perhaps",
    "particle",
    "la-rubbamā"
   ],
   [
    "تركتها",
    "I left it/them",
    "v",
    "taraktuhā"
   ],
   [
    "الطاولة",
    "the table",
    "n",
    "aṭ-ṭāwila"
   ],
   [
    "من المحتمل",
    "it is probable",
    "phrase",
    "mina l-muḥtamal"
   ],
   [
    "محقّ",
    "right; correct",
    "adj",
    "muḥiqq"
   ],
   [
    "غاضبة",
    "angry",
    "adj",
    "ghāḍiba"
   ],
   [
    "ننسى",
    "we forget",
    "v",
    "nansā"
   ]
  ],
  "grammar": {
   "title": "How firmly are you committing?",
   "summary": "من الممكن أنّي نسيت مفاتيحي. means “I might have forgotten my keys.”",
   "body": [
    "**من الممكن أنّي نسيت مفاتيحي.** proposes an explanation rather than reporting a confirmed fact. The past event remains uncertain; do not translate the sentence as a definite admission.",
    "**لربما تركتها على الطاولة.** offers a possible location. In a conversation about keys, the object can be understood from context. Keep the uncertainty when translating the whole sentence.",
    "**من المحتمل أنّ سامي محقّ.** presents Sami’s view as probable. **لا بد أنها غاضبة مني.** conveys a stronger inference about someone’s feelings, rather than an obligation imposed on her.",
    "In **ربّما ينبغي أن ننسى الأمر.**, the uncertainty softens a proposed course of action. Contrast this tentative recommendation with the possible past explanation in **من الممكن أنّي نسيت مفاتيحي.**"
   ],
   "ex": [
    [
     "من الممكن أنّي نسيت مفاتيحي.",
     "mina l-mumkini annī nasītu mafātīḥī. — I might have forgotten my keys."
    ],
    [
     "لربما تركتها على الطاولة.",
     "la-rubbamā taraktuhā ʿalā ṭ-ṭāwila. — I might have left them on the table."
    ],
    [
     "من المحتمل أنّ سامي محقّ.",
     "mina l-muḥtamali anna Sāmī muḥiqq. — Sami is probably right."
    ],
    [
     "لا بد أنها غاضبة مني.",
     "lā budda annahā ghāḍiba minnī. — She must be angry with me."
    ],
    [
     "ربّما ينبغي أن ننسى الأمر.",
     "rubbamā yanbaghī an nansā l-amr. — Maybe we should forget the matter."
    ],
    [
     "ربما توم يعرف شيئاً.",
     "rubbamā Tūm yaʿrifu shayʾan. — Maybe Tom knows something."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I might have forgotten my keys.",
     [
      "من الممكن أنّي نسيت مفاتيحي."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I might have left them on the table.",
     [
      "لربما تركتها على الطاولة."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Sami is probably right.",
     [
      "من المحتمل أنّ سامي محقّ."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: She must be angry with me.",
     [
      "لا بد أنها غاضبة مني."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Maybe we should forget the matter.",
     [
      "ربّما ينبغي أن ننسى الأمر."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking for keys and weighing an explanation",
   "lines": [
    [
     "A",
     "من الممكن أنّي نسيت مفاتيحي.",
     "mina l-mumkini annī nasītu mafātīḥī. — I might have forgotten my keys."
    ],
    [
     "B",
     "لربما تركتها على الطاولة.",
     "la-rubbamā taraktuhā ʿalā ṭ-ṭāwila. — I might have left them on the table."
    ],
    [
     "A",
     "ربما توم يعرف شيئاً.",
     "rubbamā Tūm yaʿrifu shayʾan. — Maybe Tom knows something."
    ],
    [
     "B",
     "من المحتمل أنّ سامي محقّ.",
     "mina l-muḥtamali anna Sāmī muḥiqq. — Sami is probably right."
    ],
    [
     "A",
     "لا بد أنها غاضبة مني.",
     "lā budda annahā ghāḍiba minnī. — She must be angry with me."
    ],
    [
     "B",
     "ربّما ينبغي أن ننسى الأمر.",
     "rubbamā yanbaghī an nansā l-amr. — Maybe we should forget the matter."
    ]
   ],
   "qs": [
    {
     "q": "Where might the keys be?",
     "a": [
      "On the table."
     ]
    },
    {
     "q": "Which statement expresses the strongest inference?",
     "a": [
      "She must be angry with me."
     ]
    }
   ]
  },
  "text": {
   "title": "Notes on an unresolved incident",
   "kind": "Story",
   "paras": [
    [
     "من الممكن أنّي نسيت مفاتيحي. لربما تركتها على الطاولة.",
     "mina l-mumkini annī nasītu mafātīḥī. la-rubbamā taraktuhā ʿalā ṭ-ṭāwila. — I might have forgotten my keys. I might have left them on the table."
    ],
    [
     "ربما توم يعرف شيئاً. من المحتمل أنّ سامي محقّ.",
     "rubbamā Tūm yaʿrifu shayʾan. mina l-muḥtamali anna Sāmī muḥiqq. — Maybe Tom knows something. Sami is probably right."
    ],
    [
     "لا بد أنها غاضبة مني. ربّما ينبغي أن ننسى الأمر.",
     "lā budda annahā ghāḍiba minnī. rubbamā yanbaghī an nansā l-amr. — She must be angry with me. Maybe we should forget the matter."
    ]
   ],
   "qs": [
    {
     "q": "Is the location of the keys confirmed?",
     "a": [
      "No; it is only a possibility."
     ]
    },
    {
     "q": "What final action is tentatively suggested?",
     "a": [
      "Forgetting the matter."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words reconstructing an unresolved incident involving forgotten keys. Distinguish possible explanations from a probable judgement and a strong inference, then suggest a response. Build on the supplied sentences as your evidence and language bank.",
   "sub": "Uncertainty remains explicit and no possible explanation is presented as an established fact.",
   "use": [
    "من الممكن",
    "لربما",
    "من المحتمل"
   ],
   "model": [
    "عدت إلى البيت مساء أمس ولم أجد مفاتيحي في الحقيبة. من الممكن أنّي نسيت مفاتيحي في المكتب. لربما تركتها على الطاولة بعد الاجتماع، لكني لا أتذكر ذلك جيدا. ربما توم يعرف شيئاً، فهو آخر من خرج من المكتب. أما سامي فيظن أن المفاتيح في السيارة. من المحتمل أنّ سامي محقّ، لأني أضعها هناك أحيانا. انتظرتني أختي ساعة أمام الباب، ثم دخلت ولم تقل كلمة واحدة. لا بد أنها غاضبة مني. حتى الآن لا نعرف أين المفاتيح. أقترح أن نبحث في السيارة أولا، ثم نسأل توم. وإذا لم نجدها، فربّما ينبغي أن ننسى الأمر ونغير القفل.",
    "The model keeps possibility, probability, inference and a tentative recommendation distinct."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Timing a procedure",
  "goal": "Explain the timing of actions using a trigger, an overlapping action and before/after boundaries.",
  "can": [
   "Use ما أن … حتى for an immediate trigger and response.",
   "Use أثناء صب and عند مغادرتك to locate actions within a procedure.",
   "Distinguish قبل انتهاء from بعد غروب as time boundaries."
  ],
  "words": [
   [
    "رن",
    "rang",
    "v",
    "rann"
   ],
   [
    "الجرس",
    "the bell",
    "n",
    "al-jaras"
   ],
   [
    "المعلمة",
    "the female teacher",
    "n",
    "al-muʿallima"
   ],
   [
    "الصف",
    "the classroom",
    "n",
    "aṣ-ṣaff"
   ],
   [
    "انتهاء",
    "ending",
    "n",
    "intihāʾ"
   ],
   [
    "أثناء صب",
    "during pouring",
    "phrase",
    "athnāʾ ṣabb"
   ],
   [
    "الساخن",
    "hot",
    "adj",
    "as-sākhin"
   ],
   [
    "تسجّل",
    "record",
    "v",
    "tusajjil"
   ],
   [
    "مغادرتك",
    "your departure",
    "n",
    "mughādaratuk"
   ],
   [
    "غروب الشمس",
    "sunset",
    "phrase",
    "ghurūb ash-shams"
   ]
  ],
  "grammar": {
   "title": "Triggers, overlap and boundaries",
   "summary": "ما أن رن الجرس حتى دخلت المعلمة إلى الصف. means “As soon as the bell rang, the teacher entered the classroom.”",
   "body": [
    "**ما أن رن الجرس حتى دخلت المعلمة إلى الصف.** links a trigger to an immediate response. Read the two parts together: the bell is the trigger and the teacher’s entry is the response.",
    "**أنا حرقت يدي أثناء صب الماء الساخن.** places the burn within the pouring action. This is overlap, not a statement that the burn happened after pouring was complete.",
    "**لا تنس أن تسجّل الوقت عند مغادرتك للعمل.** ties a recording action to departure for work. The time expression gives an operational checkpoint; it does not establish a general rule about workplace clocking practices.",
    "**غادر سامي قبل انتهاء الموسيقى.** places departure before an endpoint. **جاء زيري بعد غروب الشمس.** places arrival after another endpoint. Keep these boundaries precise when explaining a sequence."
   ],
   "ex": [
    [
     "ما أن رن الجرس حتى دخلت المعلمة إلى الصف.",
     "mā an ranna l-jarasu ḥattā dakhalati l-muʿallimatu ilā ṣ-ṣaff. — As soon as the bell rang, the teacher entered the classroom."
    ],
    [
     "غادر سامي قبل انتهاء الموسيقى.",
     "ghādara Sāmī qabla intihāʾi l-mūsīqā. — Sami left before the music ended."
    ],
    [
     "أنا حرقت يدي أثناء صب الماء الساخن.",
     "anā ḥaraqtu yadī athnāʾa ṣabbi l-māʾi s-sākhin. — I burnt my hand while pouring the hot water."
    ],
    [
     "لا تنس أن تسجّل الوقت عند مغادرتك للعمل.",
     "lā tansa an tusajjila l-waqta ʿinda mughādaratika li-l-ʿamal. — Do not forget to record the time when leaving for work."
    ],
    [
     "جاء زيري بعد غروب الشمس.",
     "jāʾa Zīrī baʿda ghurūbi sh-shams. — Ziri came after sunset."
    ],
    [
     "متى وصلت؟",
     "matā waṣalt? — When did you arrive?"
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: As soon as the bell rang, the teacher entered the classroom.",
     [
      "ما أن رن الجرس حتى دخلت المعلمة إلى الصف."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Sami left before the music ended.",
     [
      "غادر سامي قبل انتهاء الموسيقى."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I burnt my hand while pouring the hot water.",
     [
      "أنا حرقت يدي أثناء صب الماء الساخن."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Do not forget to record the time when leaving for work.",
     [
      "لا تنس أن تسجّل الوقت عند مغادرتك للعمل."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Ziri came after sunset.",
     [
      "جاء زيري بعد غروب الشمس."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two editors exchange examples for a timing guide",
   "lines": [
    [
     "A",
     "ما أن رن الجرس حتى دخلت المعلمة إلى الصف.",
     "mā an ranna l-jarasu ḥattā dakhalati l-muʿallimatu ilā ṣ-ṣaff. — As soon as the bell rang, the teacher entered the classroom."
    ],
    [
     "B",
     "غادر سامي قبل انتهاء الموسيقى.",
     "ghādara Sāmī qabla intihāʾi l-mūsīqā. — Sami left before the music ended."
    ],
    [
     "A",
     "أنا حرقت يدي أثناء صب الماء الساخن.",
     "anā ḥaraqtu yadī athnāʾa ṣabbi l-māʾi s-sākhin. — I burnt my hand while pouring the hot water."
    ],
    [
     "B",
     "لا تنس أن تسجّل الوقت عند مغادرتك للعمل.",
     "lā tansa an tusajjila l-waqta ʿinda mughādaratika li-l-ʿamal. — Do not forget to record the time when leaving for work."
    ],
    [
     "A",
     "متى وصلت؟",
     "matā waṣalt? — When did you arrive?"
    ],
    [
     "B",
     "جاء زيري بعد غروب الشمس.",
     "jāʾa Zīrī baʿda ghurūbi sh-shams. — Ziri came after sunset."
    ]
   ],
   "qs": [
    {
     "q": "Which event triggers the teacher’s entry?",
     "a": [
      "The bell ringing."
     ]
    },
    {
     "q": "Did the burn happen after pouring had finished?",
     "a": [
      "No; it happened during pouring."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Marking a viewpoint",
  "goal": "Separate an observed appearance from a personally qualified interpretation.",
  "can": [
   "Use يبدو أن to frame an apparent situation.",
   "Use يبدو لي and يظهر لي to identify a personal judgement.",
   "Use يبدو وكأنها to present an interpretation as an impression."
  ],
  "words": [
   [
    "يبدو",
    "seems",
    "v",
    "yabdū"
   ],
   [
    "تأخرت",
    "was late",
    "v",
    "taʾakhkharat"
   ],
   [
    "الوصول",
    "arrival",
    "n",
    "al-wuṣūl"
   ],
   [
    "صادق",
    "honest",
    "adj",
    "ṣādiq"
   ],
   [
    "تخفي",
    "hides",
    "v",
    "tukhfī"
   ],
   [
    "يظهر لي",
    "it appears to me",
    "phrase",
    "yaẓharu lī"
   ],
   [
    "القطار",
    "the train",
    "n",
    "al-qiṭār"
   ],
   [
    "في الواقع",
    "in reality",
    "phrase",
    "fī l-wāqiʿ"
   ],
   [
    "لخداع",
    "to deceive",
    "phrase",
    "li-khidāʿ"
   ],
   [
    "دفع المزيد",
    "paying more",
    "phrase",
    "dafʿ al-mazīd"
   ]
  ],
  "grammar": {
   "title": "Appearance and ownership of a judgement",
   "summary": "يبدو لي أنكَ صادق. means “It seems to me that you are honest.”",
   "body": [
    "**يبدو أن الحافلة تأخرت عن الوصول.** frames the bus’s delay as apparent. The speaker does not specify how the information was obtained, so do not add an eyewitness or an official source in translation.",
    "In **يبدو لي أنكَ صادق.**, **لي** makes the evaluator explicit. **يظهر لي أن القطار متأخر.** also locates the judgement with the speaker. Neither example promises certainty.",
    "**يبدو وكأنها تخفي شيئا.** reports an impression about another person’s behaviour. Preserve the “seems as though” framing instead of turning the suspicion into an accusation stated as fact.",
    "In **يبدو الأمر في الواقع وكأنه طريقة لخداع الناس لكي يعتقدوا بأنه يجب عليهم دفع المزيد.**, the interpretation extends across a long clause. Despite **في الواقع**, the opening **يبدو** still frames the claim as an impression."
   ],
   "ex": [
    [
     "يبدو أن الحافلة تأخرت عن الوصول.",
     "yabdū anna l-ḥāfilata taʾakhkharat ʿani l-wuṣūl. — It seems that the bus is late arriving."
    ],
    [
     "يبدو لي أنكَ صادق.",
     "yabdū lī annaka ṣādiq. — It seems to me that you are honest."
    ],
    [
     "يبدو وكأنها تخفي شيئا.",
     "yabdū wa-kaʾannahā tukhfī shayʾan. — It seems as though she is hiding something."
    ],
    [
     "يظهر لي أن القطار متأخر.",
     "yaẓharu lī anna l-qiṭāra mutaʾakhkhir. — It seems to me that the train is late."
    ],
    [
     "يبدو الأمر في الواقع وكأنه طريقة لخداع الناس لكي يعتقدوا بأنه يجب عليهم دفع المزيد.",
     "yabdū l-amru fī l-wāqiʿi wa-kaʾannahu ṭarīqa li-khidāʿi n-nāsi li-kay yaʿtaqidū bi-annahu yajibu ʿalayhim dafʿu l-mazīd. — The matter actually seems like a way to trick people into believing they must pay more."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: It seems that the bus is late arriving.",
     [
      "يبدو أن الحافلة تأخرت عن الوصول."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: It seems to me that you are honest.",
     [
      "يبدو لي أنكَ صادق."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: It seems as though she is hiding something.",
     [
      "يبدو وكأنها تخفي شيئا."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: It seems to me that the train is late.",
     [
      "يظهر لي أن القطار متأخر."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: The matter actually seems like a way to trick people into believing they must pay more.",
     [
      "يبدو الأمر في الواقع وكأنه طريقة لخداع الناس لكي يعتقدوا بأنه يجب عليهم دفع المزيد."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A discussion of delays and suspicion",
   "lines": [
    [
     "A",
     "يبدو أن الحافلة تأخرت عن الوصول.",
     "yabdū anna l-ḥāfilata taʾakhkharat ʿani l-wuṣūl. — It seems that the bus is late arriving."
    ],
    [
     "B",
     "يظهر لي أن القطار متأخر.",
     "yaẓharu lī anna l-qiṭāra mutaʾakhkhir. — It seems to me that the train is late."
    ],
    [
     "A",
     "يبدو وكأنها تخفي شيئا.",
     "yabdū wa-kaʾannahā tukhfī shayʾan. — It seems as though she is hiding something."
    ],
    [
     "B",
     "يبدو لي أنكَ صادق.",
     "yabdū lī annaka ṣādiq. — It seems to me that you are honest."
    ],
    [
     "A",
     "يبدو الأمر في الواقع وكأنه طريقة لخداع الناس لكي يعتقدوا بأنه يجب عليهم دفع المزيد.",
     "yabdū l-amru fī l-wāqiʿi wa-kaʾannahu ṭarīqa li-khidāʿi n-nāsi li-kay yaʿtaqidū bi-annahu yajibu ʿalayhim dafʿu l-mazīd. — The matter actually seems like a way to trick people into believing they must pay more."
    ],
    [
     "B",
     "هناك عوامل كثيرة.",
     "hunāka ʿawāmilu kathīra. — There are many factors."
    ]
   ],
   "qs": [
    {
     "q": "Does the speaker claim that deception is proven?",
     "a": [
      "No. The speaker frames it as an impression."
     ]
    },
    {
     "q": "Which phrase explicitly identifies the evaluator?",
     "a": [
      "It seems to me."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Keeping the referent clear",
  "goal": "Track references across sentences and identify what a demonstrative or pronoun points back to.",
  "can": [
   "Resolve هذه المرحلة to the phase introduced earlier.",
   "Trace هي and جارتها within a descriptive passage.",
   "Distinguish backward reference with ذلك from a locally identified object."
  ],
  "words": [
   [
    "المستعمرة",
    "the colony",
    "n",
    "al-mustaʿmara"
   ],
   [
    "مرحلة الترحال",
    "nomadic phase",
    "phrase",
    "marḥalat at-tirḥāl"
   ],
   [
    "الغذاء المتاح",
    "available food",
    "phrase",
    "al-ghidhāʾ al-mutāḥ"
   ],
   [
    "خلال هذه المرحلة",
    "during this phase",
    "phrase",
    "khilāla hādhihi l-marḥala"
   ],
   [
    "أعشاش",
    "nests",
    "n",
    "aʿshāsh"
   ],
   [
    "مؤقتة",
    "temporary",
    "adj",
    "muʾaqqata"
   ],
   [
    "تتغير",
    "change",
    "v",
    "tataghayyar"
   ],
   [
    "المعجنات",
    "pastries",
    "n",
    "al-muʿajjanāt"
   ],
   [
    "جارتها",
    "its neighbour",
    "n",
    "jāratuhā"
   ],
   [
    "المنشفة",
    "the towel",
    "n",
    "al-minshafa"
   ]
  ],
  "grammar": {
   "title": "Reference chains rather than repeated definitions",
   "summary": "خلال هذه المرحلة، تقوم المستعمرة بعمل أعشاش مؤقتة تتغير كل يوم. means “During this phase, the colony makes temporary nests that change every day.”",
   "body": [
    "Read **تبدأ المستعمرة في مرحلة الترحال عندما يقل الغذاء المتاح.** before **خلال هذه المرحلة، تقوم المستعمرة بعمل أعشاش مؤقتة تتغير كل يوم.** The phrase **هذه المرحلة** points back to the nomadic phase. The second sentence depends on the first for its specific time frame.",
    "In the second colony sentence, **المستعمرة** repeats the participant explicitly while **هذه المرحلة** avoids repeating the full phase description. This combination maintains continuity without making every reference a pronoun.",
    "In **المعجنات الألمانية جيدة للغاية، وفي بافاريا هي غنية جداً ومتنوعة، تشبه معجنات جارتها الجنوبية، النمسا.**, track each reference separately: **هي** concerns the pastries, while the neighbouring country is related to Bavaria. Austria is then named explicitly, resolving that geographic reference.",
    "**لدى هذه المنشفة رائحة كريهة كريهة.** identifies a particular towel, but provides no preceding sentence naming it. Compare **لقد رأيت ذلك من قبل.**: a reader needs context to know what **ذلك** denotes. A reference can be grammatically complete yet unclear without its setting."
   ],
   "ex": [
    [
     "تبدأ المستعمرة في مرحلة الترحال عندما يقل الغذاء المتاح.",
     "tabdaʾu l-mustaʿmaratu fī marḥalati t-tirḥāli ʿindamā yaqillu l-ghidhāʾu l-mutāḥ. — The colony begins a nomadic phase when available food decreases."
    ],
    [
     "خلال هذه المرحلة، تقوم المستعمرة بعمل أعشاش مؤقتة تتغير كل يوم.",
     "khilāla hādhihi l-marḥala, taqūmu l-mustaʿmaratu bi-ʿamali aʿshāshin muʾaqqata tataghayyaru kulla yawm. — During this phase, the colony makes temporary nests that change every day."
    ],
    [
     "المعجنات الألمانية جيدة للغاية، وفي بافاريا هي غنية جداً ومتنوعة، تشبه معجنات جارتها الجنوبية، النمسا.",
     "al-muʿajjanātu l-almāniyyatu jayyida li-l-ghāya, wa-fī Bāfāriyā hiya ghaniyya jiddan wa-mutanawwiʿa, tushbihu muʿajjanāti jāratihā l-janūbiyya, an-Nimsā. — German pastries are very good; in Bavaria they are rich and varied, resembling those of its southern neighbour, Austria."
    ],
    [
     "لدى هذه المنشفة رائحة كريهة كريهة.",
     "ladā hādhihi l-minshafati rāʾiḥa karīha karīha. — This towel has a very unpleasant smell."
    ],
    [
     "لقد رأيت ذلك من قبل.",
     "laqad raʾaytu dhālika min qabl. — I have seen that before."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: The colony begins a nomadic phase when available food decreases.",
     [
      "تبدأ المستعمرة في مرحلة الترحال عندما يقل الغذاء المتاح."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: During this phase, the colony makes temporary nests that change every day.",
     [
      "خلال هذه المرحلة، تقوم المستعمرة بعمل أعشاش مؤقتة تتغير كل يوم."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: German pastries are very good; in Bavaria they are rich and varied, resembling those of its southern neighbour, Austria.",
     [
      "المعجنات الألمانية جيدة للغاية، وفي بافاريا هي غنية جداً ومتنوعة، تشبه معجنات جارتها الجنوبية، النمسا."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: This towel has a very unpleasant smell.",
     [
      "لدى هذه المنشفة رائحة كريهة كريهة."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I have seen that before.",
     [
      "لقد رأيت ذلك من قبل."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Editors check whether references are recoverable",
   "lines": [
    [
     "A",
     "تبدأ المستعمرة في مرحلة الترحال عندما يقل الغذاء المتاح.",
     "tabdaʾu l-mustaʿmaratu fī marḥalati t-tirḥāli ʿindamā yaqillu l-ghidhāʾu l-mutāḥ. — The colony begins a nomadic phase when available food decreases."
    ],
    [
     "B",
     "خلال هذه المرحلة، تقوم المستعمرة بعمل أعشاش مؤقتة تتغير كل يوم.",
     "khilāla hādhihi l-marḥala, taqūmu l-mustaʿmaratu bi-ʿamali aʿshāshin muʾaqqata tataghayyaru kulla yawm. — During this phase, the colony makes temporary nests that change every day."
    ],
    [
     "A",
     "المعجنات الألمانية جيدة للغاية، وفي بافاريا هي غنية جداً ومتنوعة، تشبه معجنات جارتها الجنوبية، النمسا.",
     "al-muʿajjanātu l-almāniyyatu jayyida li-l-ghāya, wa-fī Bāfāriyā hiya ghaniyya jiddan wa-mutanawwiʿa, tushbihu muʿajjanāti jāratihā l-janūbiyya, an-Nimsā. — German pastries are very good; in Bavaria they are rich and varied, resembling those of its southern neighbour, Austria."
    ],
    [
     "B",
     "لقد رأيت ذلك من قبل.",
     "laqad raʾaytu dhālika min qabl. — I have seen that before."
    ],
    [
     "A",
     "لدى هذه المنشفة رائحة كريهة كريهة.",
     "ladā hādhihi l-minshafati rāʾiḥa karīha karīha. — This towel has a very unpleasant smell."
    ],
    [
     "B",
     "لقد رأيت ذلك من قبل.",
     "laqad raʾaytu dhālika min qabl. — I have seen that before."
    ]
   ],
   "qs": [
    {
     "q": "What does “this phase” refer to?",
     "a": [
      "The colony’s nomadic phase."
     ]
    },
    {
     "q": "Which country is named as the southern neighbour?",
     "a": [
      "Austria."
     ]
    }
   ]
  },
  "text": {
   "title": "Three reference chains: biology, food and observation",
   "kind": "Article",
   "paras": [
    [
     "تبدأ المستعمرة في مرحلة الترحال عندما يقل الغذاء المتاح. خلال هذه المرحلة، تقوم المستعمرة بعمل أعشاش مؤقتة تتغير كل يوم.",
     "tabdaʾu l-mustaʿmaratu fī marḥalati t-tirḥāli ʿindamā yaqillu l-ghidhāʾu l-mutāḥ. khilāla hādhihi l-marḥala, taqūmu l-mustaʿmaratu bi-ʿamali aʿshāshin muʾaqqata tataghayyaru kulla yawm. — The colony begins a nomadic phase when available food decreases. During this phase, the colony makes temporary nests that change every day."
    ],
    [
     "المعجنات الألمانية جيدة للغاية، وفي بافاريا هي غنية جداً ومتنوعة، تشبه معجنات جارتها الجنوبية، النمسا. لقد رأيت ذلك من قبل.",
     "al-muʿajjanātu l-almāniyyatu jayyida li-l-ghāya, wa-fī Bāfāriyā hiya ghaniyya jiddan wa-mutanawwiʿa, tushbihu muʿajjanāti jāratihā l-janūbiyya, an-Nimsā. laqad raʾaytu dhālika min qabl. — German pastries are very good; in Bavaria they are rich and varied, resembling those of its southern neighbour, Austria. I have seen that before."
    ],
    [
     "لدى هذه المنشفة رائحة كريهة كريهة. لقد رأيت ذلك من قبل.",
     "ladā hādhihi l-minshafati rāʾiḥa karīha karīha. laqad raʾaytu dhālika min qabl. — This towel has a very unpleasant smell. I have seen that before."
    ]
   ],
   "qs": [
    {
     "q": "In the second paragraph, what can “that” refer to?",
     "a": [
      "The preceding description of the pastries."
     ]
    },
    {
     "q": "What information makes “this phase” specific?",
     "a": [
      "The preceding sentence introduces a nomadic phase."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words as three short observations for an editor: colony behaviour, regional pastries and a particular towel. Preserve each reference chain, and make the referent of any backward-pointing expression recoverable from the preceding sentence. Build on the supplied material.",
   "sub": "The colony phase is introduced before it is referred to; each change of subject begins a new paragraph.",
   "use": [
    "المستعمرة",
    "خلال هذه المرحلة",
    "المنشفة"
   ],
   "model": [
    "تبدأ المستعمرة في مرحلة الترحال عندما يقل الغذاء المتاح. خلال هذه المرحلة، تقوم المستعمرة بعمل أعشاش مؤقتة تتغير كل يوم. ولذلك قد لا نجدها غدا في المكان الذي كانت فيه اليوم.\nالمعجنات الألمانية جيدة للغاية، وفي بافاريا هي غنية جداً ومتنوعة، تشبه معجنات جارتها الجنوبية، النمسا. كلمة «هي» تعود هنا إلى المعجنات، أما الجارة فهي جارة بافاريا، وقد ذكرت اسمها حتى يكون المعنى واضحا.\nوجدت في المطبخ منشفة قديمة. لدى هذه المنشفة رائحة كريهة جدا. غسلتها مرتين، لكن الرائحة ما زالت موجودة. لقد رأيت ذلك من قبل مع منشفة أخرى، ولم أجد حلا. كلمة «ذلك» واضحة هنا، لأن الجملة السابقة تقول ما حدث. أما دون تلك الجملة، فلا يعرف القارئ ماذا رأيت.",
    "The model introduces the phase before هذه المرحلة refers back to it, starts a new paragraph for each subject, and puts the event that ذلك denotes in the sentence just before it."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Reading specialist explanations",
  "goal": "Distinguish a definition, a statement about relationships and a disciplinary classification in specialist prose.",
  "can": [
   "Identify the defining frame تُعرف السياحة الثقافية بأنها.",
   "Read يدعم الترابط as a relationship claim without inventing a causal conclusion.",
   "Recognise the scope of وتشمل in a disciplinary list."
  ],
  "words": [
   [
    "الطاقة المظلمة",
    "dark energy",
    "phrase",
    "aṭ-ṭāqa al-muẓlima"
   ],
   [
    "قوى",
    "forces",
    "n",
    "qiwan"
   ],
   [
    "مرئية",
    "visible",
    "adj",
    "marʾiyya"
   ],
   [
    "الكون",
    "the universe",
    "n",
    "al-kawn"
   ],
   [
    "الترابط",
    "the relationship",
    "n",
    "at-tarābuṭ"
   ],
   [
    "أمراض الدماغ",
    "brain diseases",
    "phrase",
    "amrāḍ ad-dimāgh"
   ],
   [
    "السلوك",
    "behaviour",
    "n",
    "as-sulūk"
   ],
   [
    "أبحاثهم",
    "their research",
    "n",
    "abḥāthuhum"
   ],
   [
    "تداخل",
    "overlap",
    "n",
    "tadākhul"
   ],
   [
    "التخطيط الحضري",
    "urban planning",
    "phrase",
    "at-takhṭīṭ al-ḥaḍarī"
   ]
  ],
  "grammar": {
   "title": "Definition, relationship and scope",
   "summary": "يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم. means “The relationship between brain pathology and behaviour supports scientists in their research.”",
   "body": [
    "**تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته.** defines a category through the visitor’s purpose. Read the whole criterion before deciding what belongs to the category; the sentence does not classify every visit as cultural tourism.",
    "**يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم.** makes a claim about a relationship supporting research. Neither **الترابط** nor the rest of this example states that one particular disease causes one particular behaviour. Preserve that evidential boundary.",
    "**الطاقة المظلمة هي قوى غير مرئية نهائياً تؤثر بشكل مستمر على الكون.** packages a technical subject, a characterisation and an ongoing effect in one sentence. Treat it as a corpus wording to analyse, not a complete scientific definition or proof.",
    "In **يوجد تداخل كبير ما بين الهندسة والمجالات الأخرى وتشمل التخطيط الحضري والهندسة المدنية والفنون الزخرفية والتصميم الداخلي وتصميم المناظر الطبيعية.**, the listed disciplines illustrate the overlap. Do not reduce the whole list to its first member or imply that the fields are identical."
   ],
   "ex": [
    [
     "يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم.",
     "yadʿamu t-tarābuṭu bayna ʿilmi amrāḍi d-dimāghi wa-s-sulūki l-ʿulamāʾa fī abḥāthihim. — The relationship between brain pathology and behaviour supports scientists in their research."
    ],
    [
     "الطاقة المظلمة هي قوى غير مرئية نهائياً تؤثر بشكل مستمر على الكون.",
     "aṭ-ṭāqatu l-muẓlimatu hiya qiwan ghayru marʾiyya nihāʾiyyan tuʾaththiru bi-shaklin mustamirrin ʿalā l-kawn. — Dark energy is a completely invisible force continually acting on the universe."
    ],
    [
     "يوجد تداخل كبير ما بين الهندسة والمجالات الأخرى وتشمل التخطيط الحضري والهندسة المدنية والفنون الزخرفية والتصميم الداخلي وتصميم المناظر الطبيعية.",
     "yūjadu tadākhulun kabīrun mā bayna l-handasati wa-l-majālāti l-ukhrā wa-tashmalu t-takhṭīṭa l-ḥaḍariyya wa-l-handasata l-madaniyyata wa-l-funūna z-zukhrufiyyata wa-t-taṣmīma d-dākhiliyya wa-taṣmīma l-manāẓiri ṭ-ṭabīʿiyya. — Architecture overlaps considerably with other fields, including urban planning, civil engineering, decorative arts, interior design and landscape design."
    ],
    [
     "تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته.",
     "tuʿrafu s-siyāḥatu th-thaqāfiyyatu bi-annahā s-siyāḥatu llatī yakūnu fīhā l-hadafu min ziyārati aḥadi l-afrādi ilā makānin muʿayyanin huwa t-taʿarrufu ʿalā tārīkhihi wa-thaqāfatih. — Cultural tourism is tourism in which a person visits a particular place to learn about its history and culture."
    ],
    [
     "الحاسوب آلة معقدة.",
     "al-ḥāsūbu āla muʿaqqada. — The computer is a complex machine."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: The relationship between brain pathology and behaviour supports scientists in their research.",
     [
      "يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Dark energy is a completely invisible force continually acting on the universe.",
     [
      "الطاقة المظلمة هي قوى غير مرئية نهائياً تؤثر بشكل مستمر على الكون."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Architecture overlaps considerably with other fields, including urban planning, civil engineering, decorative arts, interior design and landscape design.",
     [
      "يوجد تداخل كبير ما بين الهندسة والمجالات الأخرى وتشمل التخطيط الحضري والهندسة المدنية والفنون الزخرفية والتصميم الداخلي وتصميم المناظر الطبيعية."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Cultural tourism is tourism in which a person visits a particular place to learn about its history and culture.",
     [
      "تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: The computer is a complex machine.",
     [
      "الحاسوب آلة معقدة."
     ]
    ]
   ],
   "mistake": [
    "الطاقة المظلمة هي قوى غير مرئية نهائياً تؤثر بشكل مستمر على الكون.",
    "يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم.",
    "For a request to report the relationship supporting brain-and-behaviour research, the first sentence answers a different scientific question. This is a relevance error, not malformed Arabic."
   ]
  },
  "dialogue": {
   "title": "A technical editor and a colleague compare explanatory sentences",
   "lines": [
    [
     "A",
     "الحاسوب آلة معقدة.",
     "al-ḥāsūbu āla muʿaqqada. — The computer is a complex machine."
    ],
    [
     "B",
     "الطاقة المظلمة هي قوى غير مرئية نهائياً تؤثر بشكل مستمر على الكون.",
     "aṭ-ṭāqatu l-muẓlimatu hiya qiwan ghayru marʾiyya nihāʾiyyan tuʾaththiru bi-shaklin mustamirrin ʿalā l-kawn. — Dark energy is a completely invisible force continually acting on the universe."
    ],
    [
     "A",
     "يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم.",
     "yadʿamu t-tarābuṭu bayna ʿilmi amrāḍi d-dimāghi wa-s-sulūki l-ʿulamāʾa fī abḥāthihim. — The relationship between brain pathology and behaviour supports scientists in their research."
    ],
    [
     "B",
     "هناك عوامل كثيرة.",
     "hunāka ʿawāmilu kathīra. — There are many factors."
    ],
    [
     "A",
     "يوجد تداخل كبير ما بين الهندسة والمجالات الأخرى وتشمل التخطيط الحضري والهندسة المدنية والفنون الزخرفية والتصميم الداخلي وتصميم المناظر الطبيعية.",
     "yūjadu tadākhulun kabīrun mā bayna l-handasati wa-l-majālāti l-ukhrā wa-tashmalu t-takhṭīṭa l-ḥaḍariyya wa-l-handasata l-madaniyyata wa-l-funūna z-zukhrufiyyata wa-t-taṣmīma d-dākhiliyya wa-taṣmīma l-manāẓiri ṭ-ṭabīʿiyya. — Architecture overlaps considerably with other fields, including urban planning, civil engineering, decorative arts, interior design and landscape design."
    ],
    [
     "B",
     "تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته.",
     "tuʿrafu s-siyāḥatu th-thaqāfiyyatu bi-annahā s-siyāḥatu llatī yakūnu fīhā l-hadafu min ziyārati aḥadi l-afrādi ilā makānin muʿayyanin huwa t-taʿarrufu ʿalā tārīkhihi wa-thaqāfatih. — Cultural tourism is tourism in which a person visits a particular place to learn about its history and culture."
    ]
   ],
   "qs": [
    {
     "q": "Does the research sentence establish a specific causal mechanism?",
     "a": [
      "No. It describes a relationship supporting research."
     ]
    },
    {
     "q": "What criterion defines cultural tourism in the example?",
     "a": [
      "Visiting to learn about a place’s history and culture."
     ]
    }
   ]
  },
  "text": {
   "title": "An editor’s specialist excerpt file",
   "kind": "Article",
   "paras": [
    [
     "الحاسوب آلة معقدة. الطاقة المظلمة هي قوى غير مرئية نهائياً تؤثر بشكل مستمر على الكون.",
     "al-ḥāsūbu āla muʿaqqada. aṭ-ṭāqatu l-muẓlimatu hiya qiwan ghayru marʾiyya nihāʾiyyan tuʾaththiru bi-shaklin mustamirrin ʿalā l-kawn. — The computer is a complex machine. Dark energy is a completely invisible force continually acting on the universe."
    ],
    [
     "يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم. هناك عوامل كثيرة.",
     "yadʿamu t-tarābuṭu bayna ʿilmi amrāḍi d-dimāghi wa-s-sulūki l-ʿulamāʾa fī abḥāthihim. hunāka ʿawāmilu kathīra. — The relationship between brain pathology and behaviour supports scientists in their research. There are many factors."
    ],
    [
     "يوجد تداخل كبير ما بين الهندسة والمجالات الأخرى وتشمل التخطيط الحضري والهندسة المدنية والفنون الزخرفية والتصميم الداخلي وتصميم المناظر الطبيعية. تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته.",
     "yūjadu tadākhulun kabīrun mā bayna l-handasati wa-l-majālāti l-ukhrā wa-tashmalu t-takhṭīṭa l-ḥaḍariyya wa-l-handasata l-madaniyyata wa-l-funūna z-zukhrufiyyata wa-t-taṣmīma d-dākhiliyya wa-taṣmīma l-manāẓiri ṭ-ṭabīʿiyya. tuʿrafu s-siyāḥatu th-thaqāfiyyatu bi-annahā s-siyāḥatu llatī yakūnu fīhā l-hadafu min ziyārati aḥadi l-afrādi ilā makānin muʿayyanin huwa t-taʿarrufu ʿalā tārīkhihi wa-thaqāfatih. — Architecture overlaps considerably with other fields, including urban planning, civil engineering, decorative arts, interior design and landscape design. Cultural tourism is tourism in which a person visits a particular place to learn about its history and culture."
    ]
   ],
   "qs": [
    {
     "q": "Which excerpt gives a definition based on a visitor’s purpose?",
     "a": [
      "The cultural-tourism excerpt."
     ]
    },
    {
     "q": "What must not be inferred from the brain-and-behaviour excerpt?",
     "a": [
      "A specific causal mechanism."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words as an annotated collection of specialist statements for a general reader. Include a relationship supporting research, a disciplinary classification and a purpose-based definition. Group related statements and preserve the scope of each source claim. Quote the supplied statements and add short comments of your own.",
   "sub": "Clear grouping and accurate retention of what each statement actually claims.",
   "use": [
    "الترابط",
    "أبحاثهم",
    "تداخل"
   ],
   "model": [
    "أولا، علاقة تدعم البحث: يدعم الترابط بين علم أمراض الدماغ والسلوك العلماء في أبحاثهم. لا تقول هذه الجملة إن مرضا معينا يسبب سلوكا معينا، فهناك عوامل كثيرة.\nثانيا، تصنيف المجالات: يوجد تداخل كبير ما بين الهندسة والمجالات الأخرى وتشمل التخطيط الحضري والهندسة المدنية والفنون الزخرفية والتصميم الداخلي وتصميم المناظر الطبيعية. والتداخل لا يعني أن هذه المجالات مجال واحد، فلكل منها عمله الخاص.\nثالثا، تعريف بحسب الهدف: تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته. فمن يزور المدينة نفسها من أجل العمل فقط لا يدخل في هذا التعريف، لأن المهم هنا هو هدف الزيارة وليس المكان.",
    "The model groups the statements under three headings and adds to each a comment that marks its limit: a relationship is not a cause, overlap is not identity, and the definition depends on the purpose of the visit."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Mediating travel information",
  "goal": "Select and frame source material for different travellers without distorting its conditions or audience.",
  "can": [
   "Retain يمكن أن يكون when relaying possible travel anxiety.",
   "Preserve the audience restriction in لمن لديهم استعداد.",
   "Relay the qualification about older travellers in the hostel description."
  ],
  "words": [
   [
    "تجربة مرعبة",
    "frightening experience",
    "phrase",
    "tajriba murʿiba"
   ],
   [
    "والخلفيات",
    "and backgrounds",
    "phrase",
    "wa-l-khalfiyyāt"
   ],
   [
    "لحادثٍ مؤلمٍ",
    "to a traumatic incident",
    "phrase",
    "li-ḥādithin muʾlim"
   ],
   [
    "استعداد",
    "willingness",
    "n",
    "istiʿdād"
   ],
   [
    "للتضحية",
    "to sacrifice",
    "phrase",
    "li-t-taḍḥiya"
   ],
   [
    "بالراحة",
    "comfort; with comfort",
    "phrase",
    "bi-r-rāḥa"
   ],
   [
    "المتوقّع",
    "the expected",
    "n",
    "al-mutawaqqaʿ"
   ],
   [
    "تخفيض المصاريف",
    "reducing expenses",
    "phrase",
    "takhfīḍ al-maṣārīf"
   ],
   [
    "ميزانية",
    "budget",
    "n",
    "mīzāniyya"
   ],
   [
    "الأنزال",
    "hostels",
    "n",
    "al-anzāl"
   ]
  ],
  "grammar": {
   "title": "Preserving conditions while changing audience",
   "summary": "يمكن أن يكون السفر بالطائرة تجربة مرعبة للأشخاص من جميع الأعمار والخلفيات، خاصةً إذا لم يسافروا من قبل أو تعرضوا لحادثٍ مؤلمٍ. means “Air travel can be frightening across ages and backgrounds, especially without prior experience or after a traumatic incident.”",
   "body": [
    "For an anxious traveller, **يمكن أن يكون السفر بالطائرة تجربة مرعبة للأشخاص من جميع الأعمار والخلفيات، خاصةً إذا لم يسافروا من قبل أو تعرضوا لحادثٍ مؤلمٍ.** acknowledges a possibility. A mediator must preserve **يمكن أن يكون**; presenting fear as inevitable would change the source claim.",
    "**لمن لديهم استعداد للتضحية بالراحة والوقت ومعرفة المتوقّع، من أجل تخفيض المصاريف إلى ما يقارب الصفر، تعرّف على السفر بأقل ميزانية.** addresses people willing to accept specified trade-offs. Do not recommend its approach to everyone while silently dropping that audience restriction.",
    "**تلبي الأنزال حاجات الشباب - فضيفها المعتاد في العشرينيات من عمره - ولكن غالباً ما تجد مسافرين أكبر سناً هناك أيضاً.** distinguishes the typical guest from the full range of guests. Retain the older-traveller qualification when advising someone who is not in their twenties.",
    "**العالم كتاب، ومن لا يسافر لا يقرأ إلا صفحةً واحدة.** offers an evocative perspective on travel. It can motivate an audience, but it cannot replace the practical conditions in the budget passage or the emotional qualification in the air-travel passage."
   ],
   "ex": [
    [
     "يمكن أن يكون السفر بالطائرة تجربة مرعبة للأشخاص من جميع الأعمار والخلفيات، خاصةً إذا لم يسافروا من قبل أو تعرضوا لحادثٍ مؤلمٍ.",
     "yumkinu an yakūna s-safaru bi-ṭ-ṭāʾirati tajriba murʿiba li-l-ashkhāṣi min jamīʿi l-aʿmāri wa-l-khalfiyyāt, khāṣṣatan idhā lam yusāfirū min qablu aw taʿarraḍū li-ḥādithin muʾlim. — Air travel can be frightening for people of all ages and backgrounds, especially if they have never flown or have experienced a traumatic incident."
    ],
    [
     "لمن لديهم استعداد للتضحية بالراحة والوقت ومعرفة المتوقّع، من أجل تخفيض المصاريف إلى ما يقارب الصفر، تعرّف على السفر بأقل ميزانية.",
     "li-man ladayhim istiʿdād li-t-taḍḥiyati bi-r-rāḥati wa-l-waqti wa-maʿrifati l-mutawaqqaʿ, min ajli takhfīḍi l-maṣārīfi ilā mā yuqāribu ṣ-ṣifr, taʿarraf ʿalā s-safari bi-aqalli mīzāniyya. — For those willing to sacrifice comfort, time and predictability to reduce expenses almost to zero, explore minimum-budget travel."
    ],
    [
     "تلبي الأنزال حاجات الشباب - فضيفها المعتاد في العشرينيات من عمره - ولكن غالباً ما تجد مسافرين أكبر سناً هناك أيضاً.",
     "tulabbī l-anzālu ḥājāti sh-shabāb, fa-ḍayfuhā l-muʿtādu fī l-ʿishrīniyyāti min ʿumrih, wa-lākin ghāliban mā tajidu musāfirīna akbara sinnan hunāka ayḍan. — Hostels cater to young people, with a typical guest in their twenties, but older travellers are often there too."
    ],
    [
     "تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته.",
     "tuʿrafu s-siyāḥatu th-thaqāfiyyatu bi-annahā s-siyāḥatu llatī yakūnu fīhā l-hadafu min ziyārati aḥadi l-afrādi ilā makānin muʿayyanin huwa t-taʿarrufu ʿalā tārīkhihi wa-thaqāfatih. — Cultural tourism is tourism in which a person visits a particular place to learn about its history and culture."
    ],
    [
     "العالم كتاب، ومن لا يسافر لا يقرأ إلا صفحةً واحدة.",
     "al-ʿālamu kitāb, wa-man lā yusāfiru lā yaqraʾu illā ṣafḥatan wāḥida. — The world is a book; whoever does not travel reads only one page."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Air travel can be frightening for people of all ages and backgrounds, especially if they have never flown or have experienced a traumatic incident.",
     [
      "يمكن أن يكون السفر بالطائرة تجربة مرعبة للأشخاص من جميع الأعمار والخلفيات، خاصةً إذا لم يسافروا من قبل أو تعرضوا لحادثٍ مؤلمٍ."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: For those willing to sacrifice comfort, time and predictability to reduce expenses almost to zero, explore minimum-budget travel.",
     [
      "لمن لديهم استعداد للتضحية بالراحة والوقت ومعرفة المتوقّع، من أجل تخفيض المصاريف إلى ما يقارب الصفر، تعرّف على السفر بأقل ميزانية."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Hostels cater to young people, with a typical guest in their twenties, but older travellers are often there too.",
     [
      "تلبي الأنزال حاجات الشباب - فضيفها المعتاد في العشرينيات من عمره - ولكن غالباً ما تجد مسافرين أكبر سناً هناك أيضاً."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Cultural tourism is tourism in which a person visits a particular place to learn about its history and culture.",
     [
      "تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: The world is a book; whoever does not travel reads only one page.",
     [
      "العالم كتاب، ومن لا يسافر لا يقرأ إلا صفحةً واحدة."
     ]
    ]
   ],
   "mistake": [
    "العالم كتاب، ومن لا يسافر لا يقرأ إلا صفحةً واحدة.",
    "يمكن أن يكون السفر بالطائرة تجربة مرعبة للأشخاص من جميع الأعمار والخلفيات، خاصةً إذا لم يسافروا من قبل أو تعرضوا لحادثٍ مؤلمٍ.",
    "Asked to acknowledge an anxious first-time flyer’s experience, a travel metaphor fails to relay the relevant practical information. The correction restores the source’s qualified possibility; the original is grammatical but unsuitable for that mediation task."
   ]
  },
  "dialogue": {
   "title": "A travel editor selects material for different readers",
   "lines": [
    [
     "A",
     "يمكن أن يكون السفر بالطائرة تجربة مرعبة للأشخاص من جميع الأعمار والخلفيات، خاصةً إذا لم يسافروا من قبل أو تعرضوا لحادثٍ مؤلمٍ.",
     "yumkinu an yakūna s-safaru bi-ṭ-ṭāʾirati tajriba murʿiba li-l-ashkhāṣi min jamīʿi l-aʿmāri wa-l-khalfiyyāt, khāṣṣatan idhā lam yusāfirū min qablu aw taʿarraḍū li-ḥādithin muʾlim. — Air travel can be frightening for people of all ages and backgrounds, especially if they have never flown or have experienced a traumatic incident."
    ],
    [
     "B",
     "هناك عوامل كثيرة.",
     "hunāka ʿawāmilu kathīra. — There are many factors."
    ],
    [
     "A",
     "لمن لديهم استعداد للتضحية بالراحة والوقت ومعرفة المتوقّع، من أجل تخفيض المصاريف إلى ما يقارب الصفر، تعرّف على السفر بأقل ميزانية.",
     "li-man ladayhim istiʿdād li-t-taḍḥiyati bi-r-rāḥati wa-l-waqti wa-maʿrifati l-mutawaqqaʿ, min ajli takhfīḍi l-maṣārīfi ilā mā yuqāribu ṣ-ṣifr, taʿarraf ʿalā s-safari bi-aqalli mīzāniyya. — For those willing to sacrifice comfort, time and predictability to reduce expenses almost to zero, explore minimum-budget travel."
    ],
    [
     "B",
     "تلبي الأنزال حاجات الشباب - فضيفها المعتاد في العشرينيات من عمره - ولكن غالباً ما تجد مسافرين أكبر سناً هناك أيضاً.",
     "tulabbī l-anzālu ḥājāti sh-shabāb, fa-ḍayfuhā l-muʿtādu fī l-ʿishrīniyyāti min ʿumrih, wa-lākin ghāliban mā tajidu musāfirīna akbara sinnan hunāka ayḍan. — Hostels cater to young people, with a typical guest in their twenties, but older travellers are often there too."
    ],
    [
     "A",
     "تُعرف السياحة الثقافية بأنها السياحة التي يكون فيها الهدف من زيارة أحد الأفراد إلى مكان معين هو التعرف على تاريخه وثقافته.",
     "tuʿrafu s-siyāḥatu th-thaqāfiyyatu bi-annahā s-siyāḥatu llatī yakūnu fīhā l-hadafu min ziyārati aḥadi l-afrādi ilā makānin muʿayyanin huwa t-taʿarrufu ʿalā tārīkhihi wa-thaqāfatih. — Cultural tourism is tourism in which a person visits a particular place to learn about its history and culture."
    ],
    [
     "B",
     "العالم كتاب، ومن لا يسافر لا يقرأ إلا صفحةً واحدة.",
     "al-ʿālamu kitāb, wa-man lā yusāfiru lā yaqraʾu illā ṣafḥatan wāḥida. — The world is a book; whoever does not travel reads only one page."
    ]
   ],
   "qs": [
    {
     "q": "Is minimum-budget travel recommended without conditions?",
     "a": [
      "No. The source addresses people willing to sacrifice comfort, time and predictability."
     ]
    },
    {
     "q": "Are hostels described as exclusively for young people?",
     "a": [
      "No. Older travellers are also mentioned."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Speaking through disagreement",
  "goal": "Organise a public intervention that signals intent, recognises disagreement and reports an outcome.",
  "can": [
   "Use أنا لا أريد أن يكون هناك أي سوء فهم to clarify communicative intent.",
   "Use أقول ذلك من أعماق قلبي to mark personal sincerity.",
   "Distinguish a report of a position from a report of resolution."
  ],
  "words": [
   [
    "سيتحدث",
    "will speak",
    "v",
    "sa-yataḥaddath"
   ],
   [
    "أقول",
    "I say",
    "v",
    "aqūl"
   ],
   [
    "أعماق قلبي",
    "depths of my heart",
    "phrase",
    "aʿmāq qalbī"
   ],
   [
    "سوء فهم",
    "misunderstanding",
    "phrase",
    "sūʾ fahm"
   ],
   [
    "مصرّ",
    "insistent",
    "adj",
    "muṣirr"
   ],
   [
    "رأيه",
    "his opinion",
    "n",
    "raʾyuh"
   ],
   [
    "عرض",
    "presented",
    "v",
    "ʿaraḍ"
   ],
   [
    "اقتراحا",
    "a proposal",
    "n",
    "iqtirāḥan"
   ],
   [
    "غريبا",
    "strange",
    "adj",
    "gharīban"
   ],
   [
    "الخلاف",
    "the disagreement",
    "n",
    "al-khilāf"
   ]
  ],
  "grammar": {
   "title": "Intent, sincerity and resolution",
   "summary": "أنا لا أريد أن يكون هناك أي سوء فهم. means “I do not want there to be any misunderstanding.”",
   "body": [
    "**أنا لا أريد أن يكون هناك أي سوء فهم.** states an intention about how the message should be understood. It can prepare listeners for a sensitive contribution, but it does not itself prove that the contribution is clear or correct.",
    "**أقول ذلك من أعماق قلبي.** marks personal sincerity. Place it where the audience can recover what **ذلك** refers to. The expression commits the speaker emotionally; it supplies no independent evidence for the preceding claim.",
    "Compare **زيري مصرّ على رأيه.** and **عرض ياني اقتراحا غريبا.** One reports persistence in a position; the other reports a proposal and evaluates it as strange. In public discussion, distinguish those characterisations from the content of an argument, which these sentences do not supply.",
    "**في النهاية حل الخلاف.** reports that the disagreement was resolved. It belongs in an account with an outcome, not as evidence that every earlier speaker agreed. A public intervention should distinguish intentions, positions and outcomes rather than collapse them."
   ],
   "ex": [
    [
     "أنا لا أريد أن يكون هناك أي سوء فهم.",
     "anā lā urīdu an yakūna hunāka ayyu sūʾi fahm. — I do not want there to be any misunderstanding."
    ],
    [
     "أقول ذلك من أعماق قلبي.",
     "aqūlu dhālika min aʿmāqi qalbī. — I say that from the depths of my heart."
    ],
    [
     "زيري مصرّ على رأيه.",
     "Zīrī muṣirr ʿalā raʾyih. — Ziri insists on his opinion."
    ],
    [
     "عرض ياني اقتراحا غريبا.",
     "ʿaraḍa Yānī iqtirāḥan gharīban. — Yanni put forward a strange proposal."
    ],
    [
     "في النهاية حل الخلاف.",
     "fī n-nihāyati ḥulla l-khilāf. — In the end, the disagreement was resolved."
    ],
    [
     "سيتحدث زيري.",
     "sa-yataḥaddathu Zīrī. — Ziri will speak."
    ]
   ],
   "drills": [
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I do not want there to be any misunderstanding.",
     [
      "أنا لا أريد أن يكون هناك أي سوء فهم."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: I say that from the depths of my heart.",
     [
      "أقول ذلك من أعماق قلبي."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Ziri insists on his opinion.",
     [
      "زيري مصرّ على رأيه."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: Yanni put forward a strange proposal.",
     [
      "عرض ياني اقتراحا غريبا."
     ]
    ],
    [
     "Say in Modern Standard Arabic, using the wording of the cited example: In the end, the disagreement was resolved.",
     [
      "في النهاية حل الخلاف."
     ]
    ]
   ],
   "mistake": [
    "أقول ذلك من أعماق قلبي.",
    "في النهاية حل الخلاف.",
    "When asked to state the outcome of the disagreement, an expression of sincerity does not answer the question. The correction reports resolution. This is a discourse-function error, not a grammatical error."
   ]
  },
  "dialogue": {
   "title": "Preparing and closing a sensitive discussion",
   "lines": [
    [
     "A",
     "سيتحدث زيري.",
     "sa-yataḥaddathu Zīrī. — Ziri will speak."
    ],
    [
     "B",
     "أنا لا أريد أن يكون هناك أي سوء فهم.",
     "anā lā urīdu an yakūna hunāka ayyu sūʾi fahm. — I do not want there to be any misunderstanding."
    ],
    [
     "A",
     "زيري مصرّ على رأيه.",
     "Zīrī muṣirr ʿalā raʾyih. — Ziri insists on his opinion."
    ],
    [
     "B",
     "عرض ياني اقتراحا غريبا.",
     "ʿaraḍa Yānī iqtirāḥan gharīban. — Yanni put forward a strange proposal."
    ],
    [
     "A",
     "في النهاية حل الخلاف.",
     "fī n-nihāyati ḥulla l-khilāf. — In the end, the disagreement was resolved."
    ],
    [
     "B",
     "أقول ذلك من أعماق قلبي.",
     "aqūlu dhālika min aʿmāqi qalbī. — I say that from the depths of my heart."
    ]
   ],
   "qs": [
    {
     "q": "What does the speaker want to avoid?",
     "a": [
      "Misunderstanding."
     ]
    },
    {
     "q": "Does the sincerity formula prove the factual claim?",
     "a": [
      "No. It expresses personal sincerity."
     ]
    },
    {
     "q": "What outcome is reported?",
     "a": [
      "The disagreement was resolved."
     ]
    }
   ]
  }
 }
]);
