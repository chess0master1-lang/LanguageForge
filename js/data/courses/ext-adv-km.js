import { advBlock } from './_adv.js';

// Khmer B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KM = advBlock('km', 25, [
 {
  "level": "A2",
  "title": "ហេតុអ្វីបានជា …? Asking why and giving reasons",
  "goal": "Ask why something happened with ហេតុអ្វីបានជា and answer with ដោយសារតែ or ពីព្រោះតែ.",
  "can": [
   "Ask why with ហេតុអ្វីបានជា … ? and the everyday ហេតុអីបានជា … ?",
   "Give a reason with ដោយសារតែ … and ពីព្រោះតែ …",
   "Ask someone for the reason with ប្រាប់ខ្ញុំពីមូលហេតុ …"
  ],
  "words": [
   [
    "ហេតុអ្វីបានជា",
    "why (is it that)",
    "phrase",
    "haet avei baan chea"
   ],
   [
    "ហេតុអី",
    "why (everyday speech)",
    "phrase",
    "haet ei"
   ],
   [
    "ដោយសារតែ",
    "because, because of",
    "conj",
    "doy saa tae"
   ],
   [
    "ពីព្រោះតែ",
    "because (just because)",
    "conj",
    "pii pruoh tae"
   ],
   [
    "មូលហេតុ",
    "reason, cause",
    "n",
    "muul haet"
   ],
   [
    "យំ",
    "to cry",
    "v",
    "yum"
   ],
   [
    "ប្រាប់",
    "to tell",
    "v",
    "prap"
   ],
   [
    "រវល់",
    "busy",
    "adj",
    "rovuol"
   ],
   [
    "ការប្រជុំ",
    "meeting",
    "n",
    "kaa prachum"
   ],
   [
    "ចូលរួម",
    "to take part, attend",
    "v",
    "chool ruom"
   ],
   [
    "អញ្ចឹង",
    "so, then, like that",
    "adv",
    "anhcheung"
   ],
   [
    "ដើរ",
    "to walk",
    "v",
    "daeu"
   ],
   [
    "ទូរស័ព្ទ",
    "to phone; telephone",
    "v",
    "turosap"
   ]
  ],
  "grammar": {
   "title": "Asking why and giving reasons",
   "summary": "Ask with ហេតុអ្វីបានជា at the start of the question: ហេតុអ្វីបានជាថមធ្វើការងារ? (Why does Tom work?)",
   "body": [
    "In A1 you asked why with **ហេតុអ្វី** and answered with **ព្រោះ**. Khmer usually adds **បានជា** after the question word: **ហេតុអ្វីបានជា** + the rest of the sentence, as in **ហេតុអ្វីបានជាថមធ្វើការងារ?** (Why does Tom work?). The rest of the sentence keeps normal subject–verb–object order.",
    "In everyday speech **ហេតុអ្វី** is shortened to **ហេតុអី**: **ហេតុអីបានជាអូនយំ ?** (Why are you crying?). Both forms mean the same; the long form suits writing and polite speech.",
    "To give a reason, start the answer with **ដោយសារតែ** or **ពីព្រោះតែ**. The corpus gives them as alternatives for the same meaning: **ដោយសារតែវាមាន។** and **ពីព្រោះតែវាមាន។** both mean 'Because it exists.' The short forms **ដោយសារ** and **ពីព្រោះ** are also used: **ដោយសារវាមាន។**",
    "The noun **មូលហេតុ** means 'reason'. Use it to ask someone to explain: **ប្រាប់ខ្ញុំពីមូលហេតុដែលអ្នកយំ។** (Tell me why you're crying, literally 'tell me about the reason that you cry'). Here **ដែល** links the reason to what happened, as you learned with relative clauses.",
    "Khmer has no past tense (WALS), so the same why-question works for past or present: **ហេតុអ្វីបានយើងដើរមិនកើត?** (Why can't we walk?) shows that **បាន** can also stand alone after **ហេតុអ្វី** in speech."
   ],
   "ex": [
    [
     "ហេតុអ្វីបានជាថមធ្វើការងារ?",
     "haet avei baan chea Thom twee kaa ngea? — Why does Tom work?"
    ],
    [
     "ហេតុអីបានជាអូនយំ ?",
     "haet ei baan chea oun yum? — Why are you crying?"
    ],
    [
     "ដោយសារតែវាមាន។",
     "doy saa tae vea mean. — Because it exists."
    ],
    [
     "ពីព្រោះតែវាមាន។",
     "pii pruoh tae vea mean. — Because it exists."
    ],
    [
     "ប្រាប់ខ្ញុំពីមូលហេតុដែលអ្នកយំ។",
     "prap khnhom pii muul haet dael neak yum. — Tell me why you're crying."
    ],
    [
     "ហេតុអ្វីបានយើងដើរមិនកើត?",
     "haet avei baan yeung daeu min kaeut? — Why can't we walk?"
    ]
   ],
   "drills": [
    [
     "Say in Khmer, using ហេតុអ្វីបានជា: Why does Tom work?",
     [
      "ហេតុអ្វីបានជាថមធ្វើការងារ?"
     ]
    ],
    [
     "Say in Khmer, using ដោយសារ: Because it exists.",
     [
      "ដោយសារតែវាមាន។",
      "ដោយសារវាមាន។"
     ]
    ],
    [
     "Say in Khmer, using ពីព្រោះ: Because it exists.",
     [
      "ពីព្រោះតែវាមាន។",
      "ពីព្រោះវាមាន។"
     ]
    ],
    [
     "Say in Khmer, using the word មូលហេតុ: Tell me why you're crying.",
     [
      "ប្រាប់ខ្ញុំពីមូលហេតុដែលអ្នកយំ។"
     ]
    ],
    [
     "Say in Khmer, in everyday speech with បានជា: Why are you crying?",
     [
      "ហេតុអីបានជាអូនយំ ?"
     ]
    ],
    [
     "Say in Khmer: Why can't we walk?",
     [
      "ហេតុអ្វីបានយើងដើរមិនកើត?",
      "ហេតុអ្វីបានយើងដើរមិនបាន?",
      "ហេតុអ្វីបានយើងមិនអាចដើរ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ហេតុអីបានជាអូនយំ ? Why are you crying?",
   "lines": [
    [
     "A",
     "ហេតុអីបានជាអូនយំ ?",
     "haet ei baan chea oun yum? — Why are you crying?"
    ],
    [
     "B",
     "ថមមិនមកទេ។",
     "Thom min mook te. — Tom isn't coming."
    ],
    [
     "A",
     "ហេតុអ្វីបានជាគាត់មិនមក?",
     "haet avei baan chea koat min mook? — Why isn't he coming?"
    ],
    [
     "B",
     "ដោយសារតែគាត់រវល់ទៅចូលរួមការប្រជុំ។",
     "doy saa tae koat rovuol tov chool ruom kaa prachum. — Because he is busy going to a meeting."
    ],
    [
     "A",
     "អញ្ចឹងមែន ?",
     "anhcheung men? — Is that so?"
    ],
    [
     "B",
     "គាត់ថាគាត់នឹងមកវិញឆាប់ៗនេះ។",
     "koat tha koat nueng mook vinh chab chab nih. — He said he will be back soon."
    ],
    [
     "A",
     "អញ្ចឹង កុំយំ។ តោះ យើងទៅញ៉ាំបាយ។",
     "anhcheung, kom yum. tos, yeung tov nham baay. — Then don't cry. Let's go and eat."
    ]
   ],
   "qs": [
    {
     "q": "Why is B crying?",
     "a": [
      "Because Tom isn't coming",
      "Tom isn't coming"
     ]
    },
    {
     "q": "What reason is given for Tom not coming?",
     "a": [
      "He is busy with a meeting",
      "He has a meeting"
     ]
    },
    {
     "q": "What does A suggest at the end?",
     "a": [
      "To go and eat",
      "Going to eat"
     ]
    }
   ]
  },
  "text": {
   "title": "ហេតុអ្វីបានជាម៉ារីមិនមក? Why didn't Mary come?",
   "kind": "Story",
   "paras": [
    [
     "ម្សិលមិញ ម៉ារីមិនបានទៅធ្វើការទេ។ ពីព្រោះតែនាងឈឺក្បាល។ នាងនៅផ្ទះពេញមួយថ្ងៃ។",
     "msel minh, Maari min baan tov twee kaa te. pii pruoh tae neang chheu kbaal. neang nov pteah penh muoy thngai. — Yesterday Mary did not go to work, because she had a headache. She stayed at home all day."
    ],
    [
     "ថមបានទូរស័ព្ទមកនាង ហើយសួរថា ហេតុអ្វីបានជាអ្នកមិនមក? ម៉ារីប្រាប់គាត់ពីមូលហេតុ។",
     "Thom baan turosap mook neang, haeuy suor tha, haet avei baan chea neak min mook? Maari prap koat pii muul haet. — Tom phoned her and asked, \"Why didn't you come?\" Mary told him the reason."
    ],
    [
     "ថ្ងៃនេះ ម៉ារីបានទៅធ្វើការវិញ ដោយសារតែនាងលែងឈឺហើយ។ ថមសប្បាយចិត្តណាស់។",
     "thngai nih, Maari baan tov twee kaa vinh, doy saa tae neang laeng chheu haeuy. Thom sabbaay chet nas. — Today Mary went back to work, because she is no longer ill. Tom is very happy."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't Mary go to work yesterday?",
     "a": [
      "She had a headache",
      "Because she had a headache"
     ]
    },
    {
     "q": "Who phoned Mary?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Why could Mary go back to work today?",
     "a": [
      "She is no longer ill",
      "She is better"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend asks why you did not come to a meeting yesterday. Write a short message: say that you did not come, give the reason with ដោយសារតែ or ពីព្រោះតែ, and ask your friend to tell you what happened.",
   "sub": "A good answer says what you did not do, gives one or two reasons introduced by ដោយសារតែ / ពីព្រោះតែ, and ends with a request using ប្រាប់.",
   "use": [
    "ដោយសារតែ",
    "ការប្រជុំ",
    "ប្រាប់"
   ],
   "model": [
    "ម្សិលមិញ ខ្ញុំមិនបានទៅចូលរួមការប្រជុំទេ។ ដោយសារតែខ្ញុំឈឺក្បាល។ ខ្ញុំនៅផ្ទះពេញមួយថ្ងៃ។ ខ្ញុំសូមទោស។ សូមប្រាប់ខ្ញុំពីការប្រជុំ។",
    "The model states the fact first, then gives the reason with ដោយសារតែ, and closes politely with សូមប្រាប់."
   ]
  }
 },
 {
  "level": "B1",
  "title": "និយាយថា, គិតថា, សង្ឃឹមថា: reporting speech and thought",
  "goal": "Report what someone said, thought, believed or hoped with a verb followed by ថា.",
  "can": [
   "Report speech with និយាយថា, ថា and ប្រាប់ … ថា",
   "Report thoughts and feelings with គិតថា, ជឿថា, សង្ឃឹមថា, ប្រាកដថា",
   "Ask what someone thinks with តើអ្នកគិតថា … ឬទេ?"
  ],
  "words": [
   [
    "និយាយថា",
    "to say that",
    "phrase",
    "niyeay tha"
   ],
   [
    "គិតថា",
    "to think that",
    "phrase",
    "kit tha"
   ],
   [
    "សង្ឃឹមថា",
    "to hope that",
    "phrase",
    "sangkheum tha"
   ],
   [
    "ជឿ",
    "to believe",
    "v",
    "chueu"
   ],
   [
    "ប្រាកដ",
    "sure, certain",
    "adj",
    "prakad"
   ],
   [
    "ស្មាន",
    "to suppose, guess",
    "v",
    "sman"
   ],
   [
    "ស្មោះ",
    "honest, faithful",
    "adj",
    "smoh"
   ],
   [
    "ត្រលប់មកវិញ",
    "to come back",
    "v",
    "trolob mook vinh"
   ],
   [
    "ឈ្នះ",
    "to win",
    "v",
    "chhneah"
   ],
   [
    "ទុកចោល",
    "to abandon, leave",
    "v",
    "tuk chaol"
   ],
   [
    "អាហារថ្ងៃត្រង់",
    "lunch",
    "n",
    "ahaa thngai trang"
   ],
   [
    "រឿង",
    "matter, story",
    "n",
    "rueang"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought with ថា",
   "summary": "Put ថា after a verb of saying or thinking to introduce what was said: ពួកគេនិយាយថាពួកគេត្រលប់មកវិញ។ (They said they were coming back.)",
   "body": [
    "Khmer reports speech by putting **ថា** ('that') straight after the verb of saying, then the reported sentence in normal order: **ពួកគេនិយាយថាពួកគេត្រលប់មកវិញ។** (They said they were coming back). There is no change of tense, because Khmer has no tense inflection (WALS); the reported sentence keeps the words the speaker would use.",
    "**ថា** on its own can also act as the verb 'to say': **គាត់ថាគាត់នឹងមិនទុកខ្ញុំចោលទេ។** (He said that he'd never leave me). Note that the future marker **នឹង** and the negation **មិន … ទេ** stay inside the reported clause.",
    "The same pattern works for thinking and feeling verbs: **គិតថា** (think that), **ជឿថា** (believe that), **សង្ឃឹមថា** (hope that), **ប្រាកដថា** (be sure that), **ស្មានថា** (suppose that). Examples: **ខ្ញុំជឿថា ថម ស្មោះមែន ។** (I believe that Tom is really honest) and **ខ្ញុំប្រាកដថា អ្នករវល់ណាស់ ។** (I'm sure you're very busy).",
    "Clauses with **ថា** can be stacked: **ថមនិយាយថាម៉ារីសង្ឃឹមថានាងឈ្នះ។** (Tom said Mary hopes she wins). Each verb takes its own **ថា**.",
    "To ask for an opinion, frame the question with **តើ … គិតថា … ឬទេ?**: **តើអ្នកគិតថាខ្ញុំខ្លាំងឬទេ?** (Do you think I look strong?). The question particle comes at the very end, after the reported clause."
   ],
   "ex": [
    [
     "ពួកគេនិយាយថាពួកគេត្រលប់មកវិញ។",
     "puok ke niyeay tha puok ke trolob mook vinh. — They said they were coming back."
    ],
    [
     "គាត់ថាគាត់នឹងមិនទុកខ្ញុំចោលទេ។",
     "koat tha koat nueng min tuk khnhom chaol te. — He said that he'd never leave me."
    ],
    [
     "ខ្ញុំជឿថា ថម ស្មោះមែន ។",
     "khnhom chueu tha Thom smoh men. — I believe that Tom is really honest."
    ],
    [
     "ថមនិយាយថាម៉ារីសង្ឃឹមថានាងឈ្នះ។",
     "Thom niyeay tha Maari sangkheum tha neang chhneah. — Tom said Mary hopes she wins."
    ],
    [
     "ខ្ញុំប្រាកដថា អ្នករវល់ណាស់ ។",
     "khnhom prakad tha neak rovuol nas. — I'm sure you're very busy."
    ],
    [
     "តើអ្នកគិតថាខ្ញុំខ្លាំងឬទេ?",
     "tae neak kit tha khnhom khlang rue te? — Do you think I look strong?"
    ]
   ],
   "drills": [
    [
     "Say in Khmer: They said they were coming back.",
     [
      "ពួកគេនិយាយថាពួកគេត្រលប់មកវិញ។"
     ]
    ],
    [
     "Say in Khmer, using អ្នក: I hope that you're not ill.",
     [
      "ខ្ញុំសង្ឃឹមថាអ្នកមិនឈឺ។",
      "ខ្ញុំសង្ឃឹមថាអ្នកមិនឈឺចុះ។"
     ]
    ],
    [
     "Say in Khmer: I'm sure you're very busy.",
     [
      "ខ្ញុំប្រាកដថា អ្នករវល់ណាស់ ។"
     ]
    ],
    [
     "Say in Khmer: Do you think I look strong?",
     [
      "តើអ្នកគិតថាខ្ញុំខ្លាំងឬទេ?"
     ]
    ],
    [
     "Say in Khmer, using ស្មានថា: I thought we covered this before.",
     [
      "ខ្ញុំស្មានថាយើងនិយាយពីរឿងនេះពីមុនមកហើយ។"
     ]
    ],
    [
     "Say in Khmer: Tom said Mary wanted to eat lunch with him.",
     [
      "ថមបាននិយាយថាម៉ារីចង់ញ៉ាំអាហារថ្ងៃត្រង់ជាមួយគាត់។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ថមនិយាយថា … Tom said …",
   "lines": [
    [
     "A",
     "ថមបាននិយាយថាម៉ារីចង់ញ៉ាំអាហារថ្ងៃត្រង់ជាមួយគាត់។",
     "Thom baan niyeay tha Maari chang nham ahaa thngai trang chea muoy koat. — Tom said Mary wanted to eat lunch with him."
    ],
    [
     "B",
     "អញ្ចឹងមែន ?",
     "anhcheung men? — Is that so?"
    ],
    [
     "A",
     "បាទ។ ម៉ារីប្រាប់ខ្ញុំថា នាងចូលចិត្តថម។",
     "baat. Maari prap khnhom tha neang chool chet Thom. — Yes. Mary told me that she likes Tom."
    ],
    [
     "B",
     "ខ្ញុំជឿថា ថម ស្មោះមែន ។",
     "khnhom chueu tha Thom smoh men. — I believe that Tom is really honest."
    ],
    [
     "A",
     "តើអ្នកគិតថា ពួកគេនឹងរៀបការទេ?",
     "tae neak kit tha puok ke nueng riep kaa te? — Do you think they will get married?"
    ],
    [
     "B",
     "ខ្ញុំមិនដឹងទេ។ ប៉ុន្តែខ្ញុំសង្ឃឹមថាពួកគេសប្បាយចិត្ត។",
     "khnhom min deung te. pontae khnhom sangkheum tha puok ke sabbaay chet. — I don't know. But I hope that they are happy."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say about Mary?",
     "a": [
      "That she wanted to eat lunch with him",
      "She wanted lunch with him"
     ]
    },
    {
     "q": "What does B believe about Tom?",
     "a": [
      "That he is honest",
      "He is really honest"
     ]
    },
    {
     "q": "What does B hope?",
     "a": [
      "That they are happy",
      "They will be happy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Yesterday a friend told you some news about another friend. Write a short paragraph reporting what your friend said, what you think about it, and what you hope will happen. Use at least three different verbs with ថា.",
   "sub": "A good answer uses និយាយថា or ប្រាប់ … ថា for the news, គិតថា or ជឿថា for your opinion, and សង្ឃឹមថា for your hope.",
   "use": [
    "និយាយថា",
    "គិតថា",
    "សង្ឃឹមថា"
   ],
   "model": [
    "ម្សិលមិញ ថមបាននិយាយថាម៉ារីចង់ញ៉ាំអាហារថ្ងៃត្រង់ជាមួយគាត់។ ខ្ញុំគិតថា នាងចូលចិត្តថម។ ខ្ញុំជឿថា ថម ស្មោះមែន ។ ខ្ញុំសង្ឃឹមថាពួកគេសប្បាយចិត្ត។",
    "The model moves from reported speech (និយាយថា) to opinion (គិតថា, ជឿថា) to hope (សង្ឃឹមថា), each with its own ថា."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ធ្លាប់ and ហើយឬនៅ: experiences and “yet”",
  "goal": "Talk about experiences with ធ្លាប់ and ask whether something has happened yet with … ហើយឬនៅ?",
  "can": [
   "Say what you have done or used to be with ធ្លាប់",
   "Ask “have you … yet?” with … ហើយឬនៅ? and … ហើយនៅ?",
   "Say something has happened before with ពីមុន … រួចមកហើយ"
  ],
  "words": [
   [
    "ធ្លាប់",
    "to have ever, used to",
    "v",
    "thloab"
   ],
   [
    "ជួបគ្នា",
    "to meet each other",
    "v",
    "chuob knea"
   ],
   [
    "រៀបការ",
    "to marry",
    "v",
    "riep kaa"
   ],
   [
    "ហើយឬនៅ",
    "already or not yet?",
    "phrase",
    "haeuy rue nov"
   ],
   [
    "ថត",
    "to photograph",
    "v",
    "thot"
   ],
   [
    "បក",
    "to peel",
    "v",
    "bok"
   ],
   [
    "ខ្ទឹមបារាំង",
    "onion",
    "n",
    "khteum baraing"
   ],
   [
    "ពីមុន",
    "before, previously",
    "adv",
    "pii mun"
   ],
   [
    "រួចមកហើយ",
    "already (so far)",
    "phrase",
    "ruoch mook haeuy"
   ],
   [
    "កើតឡើង",
    "to happen",
    "v",
    "kaeut laeung"
   ],
   [
    "នឹកស្មាន",
    "to imagine, expect",
    "v",
    "nuek sman"
   ],
   [
    "ឃើញ",
    "to see",
    "v",
    "kheunh"
   ]
  ],
  "grammar": {
   "title": "Experiences and “already / yet”",
   "summary": "Put ធ្លាប់ before the verb for an experience: យើងធ្លាប់ជួបគ្នាហើយ។ (We have met before.)",
   "body": [
    "**ធ្លាប់** goes before the verb and means 'have ever / used to': **យើងធ្លាប់ជួបគ្នាហើយ។** (We have met before). The final **ហើយ** ('already') is optional; the corpus also has **យើងធ្លាប់ជួបគ្នា។** with the same meaning.",
    "**ធ្លាប់** also works with **ជា**: **ខ្ញុំធ្លាប់ជាចុងភៅ។** (I used to be a chef). In questions it asks about experience: **តើធ្លាប់បកខ្ទឹមបារាំងអត់?** (Have you ever peeled onions?), where **អត់** at the end works like **ទេ** as the question particle.",
    "To ask whether something has happened yet, put **ហើយឬនៅ** ('already, or still not?') at the end: **តើលោករៀបការហើយឬនៅ ?** (Are you married yet?). In speech this shortens to **ហើយនៅ**: **ថតកន្លែងនេះហើយនៅ ?** (Have you taken photos of this place already?).",
    "For something that has happened before up to now, Khmer combines **ពីមុន** ('before') with **រួចមកហើយ**: **យើងបានឃើញវាកើតឡើងពីមុនរួចមកហើយ។** (We've seen that happen before). For 'not yet', Khmer uses **មិនទាន់**, as in the attested **ខ្ញុំមិនទាន់ដឹងថា …** (I have not yet learned whether …).",
    "**ធ្លាប់** can sit inside a reported clause: **ខ្ញុំមិននឹកស្មានថាអ្នកធ្លាប់ជួបថមទេ។** (I didn't think that you'd ever met Tom)."
   ],
   "ex": [
    [
     "យើងធ្លាប់ជួបគ្នាហើយ។",
     "yeung thloab chuob knea haeuy. — We have met before."
    ],
    [
     "ខ្ញុំធ្លាប់ជាចុងភៅ។",
     "khnhom thloab chea chong phov. — I used to be a chef."
    ],
    [
     "តើធ្លាប់បកខ្ទឹមបារាំងអត់?",
     "tae thloab bok khteum baraing ot? — Have you ever peeled onions?"
    ],
    [
     "តើលោករៀបការហើយឬនៅ ?",
     "tae lok riep kaa haeuy rue nov? — Are you married yet?"
    ],
    [
     "ថតកន្លែងនេះហើយនៅ ?",
     "thot kanlaeng nih haeuy nov? — Have you taken photos of this place already?"
    ],
    [
     "យើងបានឃើញវាកើតឡើងពីមុនរួចមកហើយ។",
     "yeung baan kheunh vea kaeut laeung pii mun ruoch mook haeuy. — We've seen that happen before."
    ]
   ],
   "drills": [
    [
     "Say in Khmer, using ធ្លាប់ and ending with ហើយ: We have met before.",
     [
      "យើងធ្លាប់ជួបគ្នាហើយ។"
     ]
    ],
    [
     "Say in Khmer: I used to be a chef.",
     [
      "ខ្ញុំធ្លាប់ជាចុងភៅ។"
     ]
    ],
    [
     "Say in Khmer: Have you ever peeled onions?",
     [
      "តើធ្លាប់បកខ្ទឹមបារាំងអត់?"
     ]
    ],
    [
     "Ask a man politely with លោក, using ហើយឬនៅ: Are you married yet?",
     [
      "តើលោករៀបការហើយឬនៅ ?"
     ]
    ],
    [
     "Say in Khmer: I didn't think that you'd ever met Tom.",
     [
      "ខ្ញុំមិននឹកស្មានថាអ្នកធ្លាប់ជួបថមទេ។"
     ]
    ],
    [
     "Say in Khmer: We've seen that happen before.",
     [
      "យើងបានឃើញវាកើតឡើងពីមុនរួចមកហើយ។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "តើអ្នកធ្លាប់ជួបថមទេ? Have you ever met Tom?",
   "lines": [
    [
     "A",
     "តើអ្នកធ្លាប់ជួបថមទេ?",
     "tae neak thloab chuob Thom te? — Have you ever met Tom?"
    ],
    [
     "B",
     "យើងធ្លាប់ជួបគ្នាហើយ។",
     "yeung thloab chuob knea haeuy. — We have met before."
    ],
    [
     "A",
     "ខ្ញុំមិននឹកស្មានថាអ្នកធ្លាប់ជួបថមទេ។",
     "khnhom min nuek sman tha neak thloab chuob Thom te. — I didn't think that you'd ever met Tom."
    ],
    [
     "B",
     "គាត់ធ្លាប់ជាចុងភៅ។ តើគាត់រៀបការហើយឬនៅ?",
     "koat thloab chea chong phov. tae koat riep kaa haeuy rue nov? — He used to be a chef. Is he married yet?"
    ],
    [
     "A",
     "រៀបការហើយ។ គាត់រៀបការជាមួយម៉ារី។",
     "riep kaa haeuy. koat riep kaa chea muoy Maari. — Yes, he is. He married Mary."
    ],
    [
     "B",
     "តើអ្នកធ្លាប់ទៅផ្ទះគាត់ទេ?",
     "tae neak thloab tov pteah koat te? — Have you ever been to his house?"
    ],
    [
     "A",
     "មិនទាន់ទេ។",
     "min toan te. — Not yet."
    ]
   ],
   "qs": [
    {
     "q": "Has B met Tom before?",
     "a": [
      "Yes",
      "Yes, they have met"
     ]
    },
    {
     "q": "What was Tom's job before?",
     "a": [
      "A chef",
      "He was a chef"
     ]
    },
    {
     "q": "Has A been to Tom's house?",
     "a": [
      "Not yet",
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "តែងតែ, ជាធម្មតា, មិនដែល: habits and frequency",
  "goal": "Describe habits and how often things happen with ជាធម្មតា, តែងតែ, រហូត, ភាគច្រើន and មិនដែល.",
  "can": [
   "Say usually and always with ជាធម្មតា, តែងតែ and … រហូត",
   "Say often with ភាគច្រើន and never with មិនដែល … ទេ",
   "Say something continues with នៅតែ"
  ],
  "words": [
   [
    "ជាធម្មតា",
    "usually",
    "adv",
    "chea thommeda"
   ],
   [
    "តែងតែ",
    "always, regularly",
    "adv",
    "taeng tae"
   ],
   [
    "រហូត",
    "always, all the time",
    "adv",
    "rohoot"
   ],
   [
    "ភាគច្រើន",
    "mostly, often",
    "adv",
    "pheak chraeun"
   ],
   [
    "មិនដែល",
    "never",
    "adv",
    "min dael"
   ],
   [
    "លុះត្រាតែ",
    "unless, only if",
    "conj",
    "loh tra tae"
   ],
   [
    "ក្រោកពីគេង",
    "to get up",
    "v",
    "kraok pii keng"
   ],
   [
    "ដើរលេង",
    "to go for a walk",
    "v",
    "daeu leng"
   ],
   [
    "មាត់សមុទ្រ",
    "seashore",
    "n",
    "moat samot"
   ],
   [
    "នៅតែ",
    "still",
    "adv",
    "nov tae"
   ],
   [
    "កាហ្វេខ្មៅ",
    "black coffee",
    "n",
    "kafe khmav"
   ],
   [
    "សាលា",
    "school",
    "n",
    "saala"
   ],
   [
    "ពិសា",
    "to eat or drink (polite)",
    "v",
    "pisa"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and “still”",
   "summary": "Put តែងតែ before the verb for 'always': គាត់តែងតែផឹកកាហ្វេខ្មៅ។ (He always drinks black coffee.)",
   "body": [
    "**ជាធម្មតា** ('usually') normally opens the sentence: **ជាធម្មតាខ្ញុំក្រោកពីគេងនៅម៉ោង ៨ ។** (I usually get up at 8). The rest of the sentence keeps subject–verb order.",
    "For 'always' Khmer has two positions. **តែងតែ** goes before the verb: **គាត់តែងតែផឹកកាហ្វេខ្មៅ។**; **រហូត** goes at the end: **គាត់ផឹកកាហ្វេខ្មៅរហូត។** Both mean 'He always drinks black coffee'. The polite verb **ពិសា** can replace **ផឹក**: **គាត់តែងតែពិសាកាហ្វេខ្មៅ។**",
    "**ភាគច្រើន** ('mostly, often') comes after the subject: **ខ្ញុំភាគច្រើនដើរទៅសាលា។** (I often walk to school). **តែងតែ** can also describe a past habit: **យើងតែងតែដើរលេងតាមមាត់សមុទ្រជាមួយគ្នានៅពេលព្រឹក។** (We often took a walk along the seashore together in the morning).",
    "'Never' is **មិនដែល** before the verb with **ទេ** at the end, like other negatives: **ខ្ញុំមិនដែលឮអ្វីទេ។** (I never hear anything). Add a condition with **លុះត្រាតែ** ('unless'): **ខ្ញុំមិនដែលធ្វើវាទេ លុះត្រាតែខ្ញុំត្រូវធ្វើ។** (I never do that unless I have to).",
    "**នៅតែ** means 'still' for a situation that continues: **តើថមនិងម៉ារីនៅតែទៅសាលាដូចនឹងអ្នកទេ?** (Do Tom and Mary still go to the same school as you?)."
   ],
   "ex": [
    [
     "ជាធម្មតាខ្ញុំក្រោកពីគេងនៅម៉ោង ៨ ។",
     "chea thommeda khnhom kraok pii keng nov maong pram bei. — I usually get up at 8."
    ],
    [
     "គាត់តែងតែផឹកកាហ្វេខ្មៅ។",
     "koat taeng tae phek kafe khmav. — He always drinks black coffee."
    ],
    [
     "គាត់ផឹកកាហ្វេខ្មៅរហូត។",
     "koat phek kafe khmav rohoot. — He always drinks black coffee."
    ],
    [
     "ខ្ញុំភាគច្រើនដើរទៅសាលា។",
     "khnhom pheak chraeun daeu tov saala. — I often walk to school."
    ],
    [
     "ខ្ញុំមិនដែលធ្វើវាទេ លុះត្រាតែខ្ញុំត្រូវធ្វើ។",
     "khnhom min dael twee vea te, loh tra tae khnhom trov twee. — I never do that unless I have to."
    ],
    [
     "តើថមនិងម៉ារីនៅតែទៅសាលាដូចនឹងអ្នកទេ?",
     "tae Thom ning Maari nov tae tov saala doch nueng neak te? — Do Tom and Mary still go to the same school as you?"
    ]
   ],
   "drills": [
    [
     "Say in Khmer, with តែងតែ before the verb: He always drinks black coffee.",
     [
      "គាត់តែងតែផឹកកាហ្វេខ្មៅ។",
      "គាត់តែងតែពិសាកាហ្វេខ្មៅ។"
     ]
    ],
    [
     "Say in Khmer, with រហូត at the end: He always drinks black coffee.",
     [
      "គាត់ផឹកកាហ្វេខ្មៅរហូត។",
      "គាត់ពិសាកាហ្វេខ្មៅរហូត។"
     ]
    ],
    [
     "Say in Khmer: I usually get up at 8.",
     [
      "ជាធម្មតាខ្ញុំក្រោកពីគេងនៅម៉ោង ៨ ។"
     ]
    ],
    [
     "Say in Khmer: I often walk to school.",
     [
      "ខ្ញុំភាគច្រើនដើរទៅសាលា។"
     ]
    ],
    [
     "Say in Khmer: I never hear anything.",
     [
      "ខ្ញុំមិនដែលឮអ្វីទេ។"
     ]
    ],
    [
     "Say in Khmer: I never do that unless I have to.",
     [
      "ខ្ញុំមិនដែលធ្វើវាទេ លុះត្រាតែខ្ញុំត្រូវធ្វើ។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ជាធម្មតា … Usually …",
   "lines": [
    [
     "A",
     "ជាធម្មតា អ្នកក្រោកពីគេងនៅម៉ោងប៉ុន្មាន?",
     "chea thommeda neak kraok pii keng nov maong ponman? — What time do you usually get up?"
    ],
    [
     "B",
     "ជាធម្មតាខ្ញុំក្រោកពីគេងនៅម៉ោង ៨ ។",
     "chea thommeda khnhom kraok pii keng nov maong pram bei. — I usually get up at 8."
    ],
    [
     "A",
     "អ្នកទៅសាលាយ៉ាងម៉េច?",
     "neak tov saala yang mech? — How do you go to school?"
    ],
    [
     "B",
     "ខ្ញុំភាគច្រើនដើរទៅសាលា។",
     "khnhom pheak chraeun daeu tov saala. — I often walk to school."
    ],
    [
     "A",
     "ចុះថមវិញ?",
     "choh Thom vinh? — And what about Tom?"
    ],
    [
     "B",
     "គាត់តែងតែផឹកកាហ្វេខ្មៅ ហើយគាត់មិនដែលដើរទេ។",
     "koat taeng tae phek kafe khmav, haeuy koat min dael daeu te. — He always drinks black coffee, and he never walks."
    ],
    [
     "A",
     "ថមនៅតែមិនកែសោះ។",
     "Thom nov tae min kae soh. — Tom still hasn't changed at all."
    ]
   ],
   "qs": [
    {
     "q": "What time does B usually get up?",
     "a": [
      "At 8",
      "At eight o'clock"
     ]
    },
    {
     "q": "How does B usually go to school?",
     "a": [
      "On foot",
      "B walks"
     ]
    },
    {
     "q": "What does Tom always drink?",
     "a": [
      "Black coffee"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "មុននឹង, នៅពេល, តាំងពី: when, before and since",
  "goal": "Link events in time with មុននឹង (before), នៅពេល (when) and តាំងពី (since) to tell a short story in order.",
  "can": [
   "Say 'before' with មុននឹង + clause and មុនពេល + verb",
   "Say 'when' with នៅពេល / នៅពេលដែល",
   "Say 'since' with តាំងពី"
  ],
  "words": [
   [
    "មុននឹង",
    "before (+ clause)",
    "conj",
    "mun nueng"
   ],
   [
    "មុនពេល",
    "before (the time of)",
    "conj",
    "mun pel"
   ],
   [
    "នៅពេល",
    "when",
    "conj",
    "nov pel"
   ],
   [
    "នៅពេលដែល",
    "when, at the time that",
    "conj",
    "nov pel dael"
   ],
   [
    "តាំងពី",
    "since",
    "prep",
    "taing pii"
   ],
   [
    "មកដល់",
    "to arrive",
    "v",
    "mook dol"
   ],
   [
    "បិទទ្វារ",
    "to close the door",
    "phrase",
    "bet tvea"
   ],
   [
    "សិន",
    "first (before something else)",
    "particle",
    "sen"
   ],
   [
    "អាយុ",
    "age",
    "n",
    "ayu"
   ],
   [
    "ក្រហម",
    "red",
    "adj",
    "kraham"
   ],
   [
    "ក្មេង",
    "young; child",
    "adj",
    "kmeng"
   ],
   [
    "ភ្លេច",
    "to forget",
    "v",
    "plich"
   ]
  ],
  "grammar": {
   "title": "Time clauses: before, when and since",
   "summary": "Use មុននឹង before a clause for 'before': ថមបានចេញទៅមុននឹងខ្ញុំមកដល់។ (Tom left before I got here.)",
   "body": [
    "**មុននឹង** introduces a whole clause meaning 'before': **ថមបានចេញទៅមុននឹងខ្ញុំមកដល់។** (Tom left before I got here). The main event comes first and the **មុននឹង** clause follows, as in the instruction **បិទទ្វារមុននឹងអ្នកចេញ។** (Close the door before you go).",
    "**សិន** ('first') can strengthen the order: **អ្នកត្រូវគិតសិនមុននឹងនិយាយ។** (You should always think before speaking). With a short verb you may also use **មុនពេល**, as in the question **មុនពេលញ៉ាំអី?** (Before eating?).",
    "'When' is **នៅពេល** or **នៅពេលដែល** at the start of the time clause: **នៅពេលខ្ញុំផឹក ខ្ញុំក៏និយាយបារាំងដែរ។** (When I drink, I also speak French). The longer form adds **ដែល**: **នៅពេលដែលយើងបង្អាប់លេងដាក់នាង មុខនាងឡើងក្រហម ។** (When we made fun of her, she blushed).",
    "'Since' is **តាំងពី** followed by the starting point, which can be a whole clause: **Tom ចង់រៀនភាសាបារាំងតាំងពីគាត់នៅអាយុ១៣ឆ្នាំ។** (Tom has wanted to study French since he was thirteen). To ask 'since when?', the corpus gives **តាងពីពេលណា ?**",
    "Because Khmer marks no tense (WALS), these words, not the verbs, carry the time order. Read a story by following **មុននឹង**, **នៅពេល** and **តាំងពី**."
   ],
   "ex": [
    [
     "ថមបានចេញទៅមុននឹងខ្ញុំមកដល់។",
     "Thom baan chenh tov mun nueng khnhom mook dol. — Tom left before I got here."
    ],
    [
     "បិទទ្វារមុននឹងអ្នកចេញ។",
     "bet tvea mun nueng neak chenh. — Close the door before you go."
    ],
    [
     "អ្នកត្រូវគិតសិនមុននឹងនិយាយ។",
     "neak trov kit sen mun nueng niyeay. — You should always think before speaking."
    ],
    [
     "នៅពេលខ្ញុំផឹក ខ្ញុំក៏និយាយបារាំងដែរ។",
     "nov pel khnhom phek, khnhom kor niyeay baraing dae. — When I drink, I also speak French."
    ],
    [
     "នៅពេលដែលយើងបង្អាប់លេងដាក់នាង មុខនាងឡើងក្រហម ។",
     "nov pel dael yeung bang-ap leng dak neang, muk neang laeung kraham. — When we made fun of her, she blushed."
    ],
    [
     "Tom ចង់រៀនភាសាបារាំងតាំងពីគាត់នៅអាយុ១៣ឆ្នាំ។",
     "Tom chang rien phiasa baraing taing pii koat nov ayu dop bei chhnam. — Tom has wanted to study French since he was thirteen."
    ]
   ],
   "drills": [
    [
     "Say in Khmer, using មុននឹង: Tom left before I got here.",
     [
      "ថមបានចេញទៅមុននឹងខ្ញុំមកដល់។",
      "ថមបានចាកចេញមុននឹងខ្ញុំមកដល់។"
     ]
    ],
    [
     "Say in Khmer, using អ្នក: Close the door before you go.",
     [
      "បិទទ្វារមុននឹងអ្នកចេញ។"
     ]
    ],
    [
     "Say in Khmer, using អ្នក and សិន: You should always think before speaking.",
     [
      "អ្នកត្រូវគិតសិនមុននឹងនិយាយ។"
     ]
    ],
    [
     "Say in Khmer: When I drink, I also speak French.",
     [
      "នៅពេលខ្ញុំផឹក ខ្ញុំក៏និយាយបារាំងដែរ។"
     ]
    ],
    [
     "Say in Khmer, using the polite verb បរិភោគ: Before eating?",
     [
      "មុនពេលបរិភោគ?"
     ]
    ],
    [
     "Say in Khmer: We'll be back before dark.",
     [
      "យើងនឹងមកវិញមុនប្រលប់។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "តាំងពីពេលណា? Since when?",
   "lines": [
    [
     "A",
     "ថមនៅទីនេះទេ?",
     "Thom nov ti nih te? — Is Tom here?"
    ],
    [
     "B",
     "អត់ទេ។ ថមបានចេញទៅមុននឹងខ្ញុំមកដល់។",
     "ot te. Thom baan chenh tov mun nueng khnhom mook dol. — No. Tom left before I got here."
    ],
    [
     "A",
     "គាត់ទៅរៀនភាសាបារាំង។ គាត់ចង់រៀនភាសាបារាំងតាំងពីគាត់នៅក្មេង។",
     "koat tov rien phiasa baraing. koat chang rien phiasa baraing taing pii koat nov kmeng. — He's gone to study French. He has wanted to learn French since he was young."
    ],
    [
     "B",
     "តាងពីពេលណា ?",
     "taing pii pel na? — Since when?"
    ],
    [
     "A",
     "តាំងពីគាត់នៅអាយុដប់បីឆ្នាំ។",
     "taing pii koat nov ayu dop bei chhnam. — Since he was thirteen."
    ],
    [
     "B",
     "យើងនឹងមកវិញមុនប្រលប់។ បិទទ្វារមុននឹងអ្នកចេញ។",
     "yeung nueng mook vinh mun prolob. bet tvea mun nueng neak chenh. — We'll be back before dark. Close the door before you go."
    ]
   ],
   "qs": [
    {
     "q": "When did Tom leave?",
     "a": [
      "Before B arrived",
      "Before B got there"
     ]
    },
    {
     "q": "Since when has Tom wanted to learn French?",
     "a": [
      "Since he was thirteen",
      "Since he was young"
     ]
    },
    {
     "q": "What should A do before leaving?",
     "a": [
      "Close the door"
     ]
    }
   ]
  },
  "text": {
   "title": "តាំងពីខ្ញុំនៅក្មេង Since I was young",
   "kind": "Story",
   "paras": [
    [
     "តាំងពីខ្ញុំនៅក្មេង ខ្ញុំចង់រៀនភាសាបារាំង។ នៅពេលខ្ញុំអាយុដប់ប្រាំបីឆ្នាំ ខ្ញុំបានទៅរស់នៅប្រទេសបារាំង។",
     "taing pii khnhom nov kmeng, khnhom chang rien phiasa baraing. nov pel khnhom ayu dop pram bei chhnam, khnhom baan tov ruos nov prateh baraing. — Since I was young, I have wanted to learn French. When I was eighteen, I went to live in France."
    ],
    [
     "មុននឹងខ្ញុំចេញពីផ្ទះ ម្តាយខ្ញុំប្រាប់ខ្ញុំថា កុំភ្លេចទូរស័ព្ទមកម្តាយ។ នៅពេលខ្ញុំមកដល់ ខ្ញុំមិនយល់អ្វីទេ។",
     "mun nueng khnhom chenh pii pteah, mdaay khnhom prap khnhom tha, kom plich turosap mook mdaay. nov pel khnhom mook dol, khnhom min yol avei te. — Before I left home, my mother told me, \"Don't forget to phone your mother.\" When I arrived, I didn't understand anything."
    ],
    [
     "ឥឡូវនេះ ខ្ញុំនិយាយភាសាបារាំងបានល្អ។ ខ្ញុំតែងតែគិតសិនមុននឹងនិយាយ។",
     "eylov nih, khnhom niyeay phiasa baraing baan l'oo. khnhom taeng tae kit sen mun nueng niyeay. — Now I speak French well. I always think before I speak."
    ]
   ],
   "qs": [
    {
     "q": "Since when has the writer wanted to learn French?",
     "a": [
      "Since childhood",
      "Since they were young"
     ]
    },
    {
     "q": "What did the mother say before the writer left?",
     "a": [
      "Don't forget to phone her",
      "Don't forget to call your mother"
     ]
    },
    {
     "q": "What does the writer always do before speaking?",
     "a": [
      "Think first",
      "Thinks"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ធ្វើពី and ទៅជា: describing a process",
  "goal": "Describe how something is made, step by step, with ធ្វើពី (made from), ទៅជា (into) and instructions.",
  "can": [
   "Say what something is made from with ត្រូវបានធ្វើពី …",
   "Say what something becomes with ឲ្យទៅជា / ធ្វើទៅជា …",
   "Give the steps of a procedure with bare verbs: លាយ, ក្រឡុក"
  ],
  "words": [
   [
    "ម្សៅ",
    "flour",
    "n",
    "msav"
   ],
   [
    "ស្រូវសាលី",
    "wheat",
    "n",
    "srov saali"
   ],
   [
    "នំប៉័ង",
    "bread",
    "n",
    "num pang"
   ],
   [
    "កិន",
    "to grind, mill",
    "v",
    "ken"
   ],
   [
    "លាយ",
    "to mix",
    "v",
    "leay"
   ],
   [
    "ពងទា",
    "duck egg",
    "n",
    "pong tea"
   ],
   [
    "ក្រឡុក",
    "to shake",
    "v",
    "kralok"
   ],
   [
    "នាំចូល",
    "to import",
    "v",
    "noam chool"
   ],
   [
    "ទៅជា",
    "into, to become",
    "phrase",
    "tov chea"
   ],
   [
    "ប្រើ",
    "to use",
    "v",
    "praeu"
   ],
   [
    "ក្លិន",
    "smell",
    "n",
    "klen"
   ],
   [
    "ឆ្ងាញ់",
    "tasty, delicious",
    "adj",
    "chhngang"
   ]
  ],
  "grammar": {
   "title": "Describing processes: made from and made into",
   "summary": "Say what a thing is made from with ត្រូវបានធ្វើពី: ម្សៅត្រូវបានធ្វើពីស្រូវសាលី។ (Flour is made from wheat.)",
   "body": [
    "To name the raw material, use **ធ្វើពី** ('made from'), usually with the passive **ត្រូវបាន** you already know: **ម្សៅត្រូវបានធ្វើពីស្រូវសាលី។** (Flour is made from wheat). The verb can be extended with **ឡើង**: **នំប៉័ងត្រូវបានធ្វើឡើងពីម្សៅ។** (Bread is made from flour).",
    "To name the result, use **ទៅជា** ('into'): **ម្សៅត្រូវបានធ្វើទៅជានំប៉័ង។** (Flour is made into bread). Compare the two directions: **ពី** looks back at the material, **ទៅជា** looks forward to the product.",
    "In an active sentence the causer comes first and **ឲ្យទៅជា** marks the result: **ពួកគេកិនស្រូវសាលីឲ្យទៅជាម្សៅ។** (They grind wheat into flour). The verb (**កិន**) says what is done; **ឲ្យទៅជា** says what it turns into.",
    "Steps of a procedure are given with the bare verb, because Khmer has no special second-person imperative form (WALS): **លាយម្សៅជាមួយពងទាពីរ។** (Mix flour with two eggs). Order the steps with **មុននឹង**: **ក្រឡុកមុននឹងប្រើ។** (Shake before using)."
   ],
   "ex": [
    [
     "ម្សៅត្រូវបានធ្វើពីស្រូវសាលី។",
     "msav trov baan twee pii srov saali. — Flour is made from wheat."
    ],
    [
     "នំប៉័ងត្រូវបានធ្វើឡើងពីម្សៅ។",
     "num pang trov baan twee laeung pii msav. — Bread is made from flour."
    ],
    [
     "ម្សៅត្រូវបានធ្វើទៅជានំប៉័ង។",
     "msav trov baan twee tov chea num pang. — Flour is made into bread."
    ],
    [
     "ពួកគេកិនស្រូវសាលីឲ្យទៅជាម្សៅ។",
     "puok ke ken srov saali aoy tov chea msav. — They grind wheat into flour."
    ],
    [
     "លាយម្សៅជាមួយពងទាពីរ។",
     "leay msav chea muoy pong tea pii. — Mix flour with two eggs."
    ],
    [
     "ក្រឡុកមុននឹងប្រើ។",
     "kralok mun nueng praeu. — Shake before using."
    ]
   ],
   "drills": [
    [
     "Say in Khmer, with ធ្វើពី: Flour is made from wheat.",
     [
      "ម្សៅត្រូវបានធ្វើពីស្រូវសាលី។"
     ]
    ],
    [
     "Say in Khmer, with ធ្វើទៅជា: Flour is made into bread.",
     [
      "ម្សៅត្រូវបានធ្វើទៅជានំប៉័ង។"
     ]
    ],
    [
     "Say in Khmer, with ពួកគេ: They grind wheat into flour.",
     [
      "ពួកគេកិនស្រូវសាលីឲ្យទៅជាម្សៅ។"
     ]
    ],
    [
     "Give the instruction in Khmer: Mix flour with two eggs.",
     [
      "លាយម្សៅជាមួយពងទាពីរ។"
     ]
    ],
    [
     "Give the instruction in Khmer: Shake before using.",
     [
      "ក្រឡុកមុននឹងប្រើ។",
      "ក្រឡុកសិនបានប្រើ។"
     ]
    ],
    [
     "Say in Khmer: We import flour from America.",
     [
      "យើងនាំចូលម្សៅពីអាមេរិក។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ធ្វើនំប៉័ង Making bread",
   "lines": [
    [
     "A",
     "ថមត្រូវការម្សៅខ្លះ។",
     "Thom trov kaa msav khlah. — Tom needs some flour."
    ],
    [
     "B",
     "ម្សៅនេះធ្វើពីអ្វី?",
     "msav nih twee pii avei? — What is this flour made from?"
    ],
    [
     "A",
     "ម្សៅត្រូវបានធ្វើពីស្រូវសាលី។ យើងនាំចូលម្សៅពីអាមេរិក។",
     "msav trov baan twee pii srov saali. yeung noam chool msav pii amerik. — Flour is made from wheat. We import flour from America."
    ],
    [
     "B",
     "ត្រូវធ្វើយ៉ាងម៉េច?",
     "trov twee yang mech? — How do we do it?"
    ],
    [
     "A",
     "លាយម្សៅជាមួយពងទាពីរ។ បន្ទាប់មក ធ្វើវាឲ្យទៅជានំប៉័ង។",
     "leay msav chea muoy pong tea pii. bantoab mook, twee vea aoy tov chea num pang. — Mix flour with two eggs. Then make it into bread."
    ],
    [
     "B",
     "យើងត្រូវការម្សៅទៀត។",
     "yeung trov kaa msav tiet. — We need more flour."
    ],
    [
     "A",
     "ក្លិនវាគួរឱ្យឆ្ងាញ់ !",
     "klen vea kuor aoy chhngang! — It smells good!"
    ]
   ],
   "qs": [
    {
     "q": "What is the flour made from?",
     "a": [
      "Wheat"
     ]
    },
    {
     "q": "Where does the flour come from?",
     "a": [
      "America",
      "It is imported from America"
     ]
    },
    {
     "q": "What is mixed with the flour?",
     "a": [
      "Two eggs",
      "Two duck eggs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain to a friend how bread gets to the table, from the field to the oven. Describe each stage: what it is made from, what it becomes, and one instruction for the cook.",
   "sub": "A good answer uses ធ្វើពី for materials, ទៅជា / ឲ្យទៅជា for results, and at least one bare-verb instruction such as លាយ.",
   "use": [
    "ម្សៅ",
    "កិន",
    "លាយ"
   ],
   "model": [
    "ម្សៅត្រូវបានធ្វើពីស្រូវសាលី។ ពួកគេកិនស្រូវសាលីឲ្យទៅជាម្សៅ។ យើងនាំចូលម្សៅពីអាមេរិក។ លាយម្សៅជាមួយពងទាពីរ។ ម្សៅត្រូវបានធ្វើទៅជានំប៉័ង។",
    "The model follows the process in order, from material (ធ្វើពី) through result (ទៅជា) to an instruction (លាយ)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ការ and ភាព: abstract nouns",
  "goal": "Turn verbs and adjectives into abstract nouns with ការ and ភាព and use them as subjects and objects.",
  "can": [
   "Make an action noun with ការ + verb: ការអាន, ការស្ទូចត្រី",
   "Make a quality noun with ភាព + adjective: ភាពខុសគ្នា, ភាពឈ្លាសវៃ",
   "Use abstract nouns in sayings and comparisons"
  ],
  "words": [
   [
    "ការពិត",
    "the truth, reality",
    "n",
    "kaa pit"
   ],
   [
    "ការអាន",
    "reading",
    "n",
    "kaa aan"
   ],
   [
    "ការស្ទូចត្រី",
    "fishing",
    "n",
    "kaa stuoch trei"
   ],
   [
    "ការសម្រេចចិត្ត",
    "decision",
    "n",
    "kaa samrech chet"
   ],
   [
    "ភាពខុសគ្នា",
    "difference",
    "n",
    "pheap khos knea"
   ],
   [
    "សុខភាព",
    "health",
    "n",
    "sokhaphiep"
   ],
   [
    "ភាពមានបាន",
    "wealth",
    "n",
    "pheap mean baan"
   ],
   [
    "ភាពពេញចិត្ត",
    "pleasure, satisfaction",
    "n",
    "pheap penh chet"
   ],
   [
    "ឈ្លាសវៃ",
    "intelligent, wise",
    "adj",
    "chhlah vey"
   ],
   [
    "សេរីភាព",
    "freedom",
    "n",
    "serei pheap"
   ],
   [
    "ប្រឈមមុខ",
    "to face",
    "v",
    "prachheam muk"
   ],
   [
    "បន្ត",
    "to continue",
    "v",
    "bantâ"
   ],
   [
    "អាជីវកម្ម",
    "business",
    "n",
    "achiivakam"
   ]
  ],
  "grammar": {
   "title": "Nominalisation with ការ and ភាព",
   "summary": "Put ការ before a verb to make an action noun: គាត់ស្រឡាញ់ការស្ទូចត្រី។ (He loves fishing.)",
   "body": [
    "Khmer has little affixation (WALS), so instead of endings like English '-ing' or '-ness' it puts a noun-maker in front. **ការ** + verb names an action: **ស្ទូចត្រី** 'to fish' becomes **ការស្ទូចត្រី** 'fishing', as in **គាត់ស្រឡាញ់ការស្ទូចត្រី។** (He loves fishing).",
    "The **ការ** noun can be the object of another verb: **បន្តការអាន។** (Keep reading) and **ប្រឈមមុខនឹងការពិត។** (Face reality), where **ការពិត** ('what is true') is the object of **ប្រឈមមុខនឹង**.",
    "**ភាព** + adjective or verb names a quality or state: **ខុសគ្នា** 'to differ' gives **ភាពខុសគ្នា** 'difference': **ស្វែងរកភាពខុសគ្នា។** (Find the differences). With **មាន** it describes what someone has: **សត្វស្វាមានភាពឈ្លាសវៃ។** (Monkeys are intelligent, literally 'have intelligence').",
    "Abstract nouns are common in sayings and comparisons. They take **ជាង** like any noun: **សុខភាពសំខាន់ជាងភាពមានបាន។** (Health is above wealth). They also appear in short proverbs: **អាជីវកម្មមុនភាពពេញចិត្ត។** (Business before pleasure).",
    "Some abstract nouns are fixed words where **ភាព** comes last, such as **សុខភាព** (health) and **សេរីភាព** (freedom); learn these as whole words."
   ],
   "ex": [
    [
     "គាត់ស្រឡាញ់ការស្ទូចត្រី។",
     "koat sraolanh kaa stuoch trei. — He loves fishing."
    ],
    [
     "ប្រឈមមុខនឹងការពិត។",
     "prachheam muk nueng kaa pit. — Face reality."
    ],
    [
     "ស្វែងរកភាពខុសគ្នា។",
     "svaeng rok pheap khos knea. — Find the differences."
    ],
    [
     "សត្វស្វាមានភាពឈ្លាសវៃ។",
     "sat sva mean pheap chhlah vey. — Monkeys are intelligent."
    ],
    [
     "សុខភាពសំខាន់ជាងភាពមានបាន។",
     "sokhaphiep samkhan cheang pheap mean baan. — Health is above wealth."
    ],
    [
     "អាជីវកម្មមុនភាពពេញចិត្ត។",
     "achiivakam mun pheap penh chet. — Business before pleasure."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: He loves fishing.",
     [
      "គាត់ស្រឡាញ់ការស្ទូចត្រី។"
     ]
    ],
    [
     "Say in Khmer: Keep reading.",
     [
      "បន្តការអាន។"
     ]
    ],
    [
     "Say in Khmer: Face reality.",
     [
      "ប្រឈមមុខនឹងការពិត។"
     ]
    ],
    [
     "Say in Khmer, with ភាព: Monkeys are intelligent.",
     [
      "សត្វស្វាមានភាពឈ្លាសវៃ។",
      "សត្វស្វាមានភាពវៃឆ្លាត។"
     ]
    ],
    [
     "Say the saying in Khmer: Health is above wealth.",
     [
      "សុខភាពសំខាន់ជាងភាពមានបាន។"
     ]
    ],
    [
     "Say in Khmer: He made a wise decision.",
     [
      "គាត់បានធ្វើការសម្រេចចិត្តដ៏ឈ្លាសវៃ។"
     ]
    ]
   ],
   "mistake": [
    "គាត់ស្រឡាញ់ស្ទូចត្រីភាព។",
    "គាត់ស្រឡាញ់ការស្ទូចត្រី។",
    "The noun-maker comes before the verb, not after it, and actions take ការ, not ភាព."
   ]
  },
  "dialogue": {
   "title": "សុខភាព ឬ ភាពមានបាន? Health or wealth?",
   "lines": [
    [
     "A",
     "ថមលែងធ្វើការនៅការិយាល័យហើយ។ ឥឡូវ គាត់ស្រឡាញ់ការស្ទូចត្រី។",
     "Thom laeng twee kaa nov kariyaal'ai haeuy. eylov koat sraolanh kaa stuoch trei. — Tom no longer works at the office. Now he loves fishing."
    ],
    [
     "B",
     "គាត់មិនមានលុយច្រើនទេ។",
     "koat min mean luy chraeun te. — He doesn't have much money."
    ],
    [
     "A",
     "សុខភាពសំខាន់ជាងភាពមានបាន។",
     "sokhaphiep samkhan cheang pheap mean baan. — Health is above wealth."
    ],
    [
     "B",
     "ពិតមែន។ ប៉ុន្តែ អាជីវកម្មមុនភាពពេញចិត្ត។",
     "pit men. pontae achiivakam mun pheap penh chet. — True. But business before pleasure."
    ],
    [
     "A",
     "ប្រឈមមុខនឹងការពិត។ គាត់សប្បាយចិត្តណាស់។",
     "prachheam muk nueng kaa pit. koat sabbaay chet nas. — Face reality. He is very happy."
    ],
    [
     "B",
     "គាត់បានធ្វើការសម្រេចចិត្តដ៏ឈ្លាសវៃ។",
     "koat baan twee kaa samrech chet dâ chhlah vey. — He made a wise decision."
    ]
   ],
   "qs": [
    {
     "q": "What does Tom love doing now?",
     "a": [
      "Fishing"
     ]
    },
    {
     "q": "Which saying does A use about money?",
     "a": [
      "Health is above wealth"
     ]
    },
    {
     "q": "What does B finally say about Tom's choice?",
     "a": [
      "It was a wise decision",
      "He made a wise decision"
     ]
    }
   ]
  }
 }
]);
