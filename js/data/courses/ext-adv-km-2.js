import { advBlock } from './_adv.js';

// Khmer B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KM_2 = advBlock('km', 32, [
 {
  "level": "A1",
  "title": "Saying no: អត់ and មិន … ទេ",
  "goal": "Refuse, deny and say that something is missing, using អត់, មិន … ទេ and មិនមែន.",
  "can": [
   "Say that something is missing with អត់មាន … (there is no time, there is no water)",
   "Deny an action or a state with មិន … ទេ: ខ្ញុំមិនយល់ទេ",
   "Deny an identity with មិនមែនជា … ទេ"
  ],
  "words": [
   [
    "អត់",
    "without; not (everyday negative)",
    "particle",
    "ʼɑt"
   ],
   [
    "យល់",
    "to understand",
    "v",
    "yŭəl"
   ],
   [
    "ឮ",
    "to hear",
    "v",
    "lɨɨ"
   ],
   [
    "ពេល",
    "time; moment",
    "n",
    "peel"
   ],
   [
    "កំប្លែង",
    "funny; to be funny",
    "adj",
    "kɑmplaeng"
   ],
   [
    "សំខាន់",
    "important",
    "adj",
    "sɑmkhan"
   ],
   [
    "ច្បាស់",
    "clear; clearly",
    "adj",
    "cbah"
   ],
   [
    "ឆ្លើយ",
    "to answer",
    "v",
    "chlaəy"
   ],
   [
    "ដឹង",
    "to know",
    "v",
    "dəng"
   ],
   [
    "ចាំ",
    "to wait",
    "v",
    "cam"
   ],
   [
    "មែន",
    "true, really so",
    "adj",
    "mɛɛn"
   ],
   [
    "មិនមែន",
    "is not (negative of ជា)",
    "phrase",
    "mɨn mɛɛn"
   ]
  ],
  "grammar": {
   "title": "Negation with អត់, មិន … ទេ and មិនមែន",
   "summary": "Put **មិន** before the verb and **ទេ** at the end: **ខ្ញុំមិនឮអ្វីទេ** (I hear nothing).",
   "body": [
    "Khmer has no ending to change on a verb, so a sentence is made negative with small words around it. The commonest frame is **មិន** before the verb and **ទេ** at the end of the sentence: **ខ្ញុំមិនឮអ្វីទេ** (I hear nothing) and **ខ្ញុំ មិនយល់ទេ** (I don't understand). The two words work as a pair.",
    "To say that something is missing, the examples use **អត់មាន** + noun: **អត់មានពេល** (there's no time) and **អត់មានទឹក** (there's no water). In these two sentences there is no **ទេ** at the end. **អត់** also comes before a describing word: **អត់កំប្លែងទេ** (it is not funny), here with **ទេ** again.",
    "Watch the position of **អត់**: at the end of a question it asks \"or not?\", as in **តើអ្នកឮអត់?** (Did you hear?) and **ឯងឮអត់?** (Did you hear?). Before the verb or noun it says no, as in **អត់មានពេល**.",
    "A question word such as **អ្វី** or **អី** (what) inside a negative sentence gives the meaning \"nothing / not … anything\": **ខ្ញុំមិនឮអ្វីទេ** (I hear nothing), **ខ្ញុំ មិនដឹងអីទេ** (I don't know).",
    "To deny who or what someone is, use **មិនមែនជា** … **ទេ**: **ខ្ញុំមិនមែនជា គ្រូពេទ្យទេ** (I'm not a doctor). It is the negative of **ជា** (to be) that you learned in unit 1."
   ],
   "ex": [
    [
     "អត់​មាន​ពេល ។",
     "ʼɑt miən peel — There's no time."
    ],
    [
     "អត់​មាន​ទឹក​។",
     "ʼɑt miən tɨk — There's no water."
    ],
    [
     "អត់កំប្លែងទេ !",
     "ʼɑt kɑmplaeng tei — It is not funny!"
    ],
    [
     "ខ្ញុំមិនឮអ្វីទេ។",
     "knyom mɨn lɨɨ ʼvəy tei — I hear nothing."
    ],
    [
     "ខ្ញុំ មិនយល់ទេ ។",
     "knyom mɨn yŭəl tei — I don't understand."
    ],
    [
     "ខ្ញុំមិនមែនជា គ្រូពេទ្យទេ ។",
     "knyom mɨn mɛɛn ciə kru pet tei — I'm not a doctor."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: There's no time.",
     [
      "អត់​មាន​ពេល ។",
      "អត់មានពេល"
     ]
    ],
    [
     "Say in Khmer: I don't understand.",
     [
      "ខ្ញុំ មិនយល់ទេ ។",
      "ខ្ញុំមិនយល់ទេ"
     ]
    ],
    [
     "Say in Khmer: I hear nothing.",
     [
      "ខ្ញុំមិនឮអ្វីទេ។",
      "ខ្ញុំមិនឮអ្វីទេ។"
     ]
    ],
    [
     "Say in Khmer: I'm not a doctor.",
     [
      "ខ្ញុំមិនមែនជា គ្រូពេទ្យទេ ។",
      "ខ្ញុំមិនមែនជាគ្រូពេទ្យទេ"
     ]
    ],
    [
     "Say in Khmer: It is not funny!",
     [
      "អត់កំប្លែងទេ !",
      "អត់កំប្លែងទេ !"
     ]
    ],
    [
     "Say in Khmer: I don't know.",
     [
      "ខ្ញុំ មិនដឹងអីទេ ។",
      "ខ្ញុំមិនដឹងអីទេ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "I hear nothing",
   "lines": [
    [
     "A",
     "តើអ្នកឮអត់?",
     "taə nĕək lɨɨ ʼɑt — Did you hear?"
    ],
    [
     "B",
     "ខ្ញុំមិនឮអ្វីទេ។",
     "knyom mɨn lɨɨ ʼvəy tei — I hear nothing."
    ],
    [
     "A",
     "តើប្រាកដ ?",
     "taə praakɑt — Are you sure?"
    ],
    [
     "B",
     "ខ្ញុំ មិនដឹងអីទេ ។",
     "knyom mɨn dəng ʼəy tei — I don't know."
    ],
    [
     "A",
     "ទៅ​ជា​មួយ​ខ្ញុំ​បាន​ទេ​?",
     "tɨv ciə muəy knyom baan tei — Would you come with me, please?"
    ],
    [
     "B",
     "អត់​មាន​ពេល ។",
     "ʼɑt miən peel — There's no time."
    ],
    [
     "A",
     "ខ្ញុំ មិនយល់ទេ ។",
     "knyom mɨn yŭəl tei — I don't understand."
    ],
    [
     "B",
     "មិន​សំខាន់​ទេ​។",
     "mɨn sɑmkhan tei — It's not important."
    ]
   ],
   "qs": [
    {
     "q": "What does B hear?",
     "a": [
      "nothing",
      "B hears nothing"
     ]
    },
    {
     "q": "What does B say when A asks B to come along?",
     "a": [
      "there is no time",
      "no time"
     ]
    },
    {
     "q": "What does B say when A does not understand?",
     "a": [
      "it is not important",
      "it's not important"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences in Khmer saying what you do not hear, know or understand, and what you do not have. Use only negative frames you have met in this unit: អត់មាន … , មិន … ទេ and មិនមែនជា … ទេ.",
   "sub": "A good answer uses អត់ for something missing and មិន … ទេ for an action or a state, and ends each មិន sentence with ទេ.",
   "use": [
    "អត់",
    "យល់"
   ],
   "model": [
    "ខ្ញុំមិនឮអ្វីទេ។ ខ្ញុំ មិនដឹងអីទេ ។ ខ្ញុំ មិនយល់ទេ ។ អត់​មាន​ពេល ។ អត់​មាន​ទឹក​។ មិន​សំខាន់​ទេ​។",
    "The model chains six attested sentences: មិន … ទេ for what it does not hear, know or understand, then អត់មាន for what is missing."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Linking sentences: ជាលទ្ធផល, សរុបសេចក្ដីមក, ជាទូទៅ",
  "goal": "Open a sentence with a connector that marks result, summary, generalisation or contrast, so a paragraph reads as one argument.",
  "can": [
   "Mark a result with ជាលទ្ធផល and a summing-up with សរុបសេចក្ដីមក",
   "Generalise with ជាទូទៅ and draw a conclusion with ដូច្នេះ",
   "Turn against the previous sentence with ទោះជាយ៉ាងណាក៏ដោយ"
  ],
  "words": [
   [
    "ជាលទ្ធផល",
    "as a result",
    "phrase",
    "ciə latthĕəʼphɑɑl"
   ],
   [
    "សរុបសេចក្ដីមក",
    "in short, to sum up",
    "phrase",
    "saʼrop seckdəy mɔɔk"
   ],
   [
    "ជាទូទៅ",
    "generally",
    "adv",
    "cie tuu təv"
   ],
   [
    "ទោះជាយ៉ាងណាក៏ដោយ",
    "however, even so",
    "phrase",
    "tŭəh ciə yaang naa kɑɑ daoy"
   ],
   [
    "ឧបសគ្គ",
    "obstacle",
    "n",
    "ʼupaʼsak"
   ],
   [
    "ទិន្នន័យ",
    "data",
    "n",
    "tɨnnĕəʼnɨy"
   ],
   [
    "ដំណោះស្រាយ",
    "solution",
    "n",
    "dɑmnɑh sraay"
   ],
   [
    "គុណភាព",
    "quality",
    "n",
    "kunaʼphiəp"
   ],
   [
    "សេវាកម្ម",
    "service",
    "n",
    "seevaakam"
   ],
   [
    "ទស្សនិកជន",
    "audience",
    "n",
    "tŭəhsaʼnɨkcŭən"
   ],
   [
    "ក្រុមហ៊ុន",
    "company",
    "n",
    "krom hun"
   ],
   [
    "ងាយ",
    "easy; easily",
    "adj",
    "ngiəy"
   ]
  ],
  "grammar": {
   "title": "Linking sentences: result, summary, generalisation and contrast",
   "summary": "Open a sentence with **ជាលទ្ធផល** (as a result) to state what followed from the sentence before.",
   "body": [
    "**ជាលទ្ធផល** means \"as a result\". It opens a new sentence, a space follows it, and the clause comes next with its own subject: **ជាលទ្ធផល អ្នកសម្ដែងបានជក់បារីកញ្ជានៅលើឆាក …** (As a result, the performers smoke cannabis joints on stage …). The second example shows it again, introducing what a process can lead to.",
    "**សរុបសេចក្ដីមក** means \"in short\" and begins the sentence that sums up the argument, as in the third example, which weighs a good point against a limit with **ប៉ុន្តែ** (but) inside the same sentence: using a car is a great way to travel, but seldom to \"camp\".",
    "**ជាទូទៅ** means \"generally\". In the fourth example it opens a statement about what these companies normally do, and the next sentence continues with **ដូច្នេះ** (thus): they are encrypted and thus harder to spy on. The sixth example likewise ends a description of data with **ដូច្នេះ** introducing the consequence.",
    "**ទោះជាយ៉ាងណាក៏ដោយ** means \"however\". In the fifth example the first sentence says that something is only symptomatic treatment, and the second, opened with this connector, turns to what should be done instead. Put it at the start of the second sentence, after the point you are qualifying."
   ],
   "ex": [
    [
     "ជាលទ្ធផល អ្នកសម្ដែងបានជក់បារីកញ្ជានៅលើឆាក ហើយរោងល្ខោននេះផ្ទាល់កំពុងតែលើកទឹកចិត្តឱ្យទស្សនិកជនចូលរួម។",
     "ciə latthĕəʼphɑɑl … — As a result, the performers smoke cannabis joints on stage, and the theatre itself is encouraging the audience to join in."
    ],
    [
     "ជាលទ្ធផល ដំណើរការនៃការធ្វើការជារូបរួមគ្នារបស់អង្គការ ក្នុងការយកជ័យជំនះលើឧបសគ្គ គឺអាចឆ្ពោះទៅការច្នៃប្រឌិតថ្មី ដើម្បីបម្រើសេចក្តី​ត្រូវការរបស់អតិថិជន។",
     "ciə latthĕəʼphɑɑl … — As a result, the process of an organization working together to overcome an obstacle can lead to a new innovative process to serve the customer's need."
    ],
    [
     "សរុបសេចក្ដីមក ការប្រើប្រាស់រថយន្តគឺជាមធ្យោបាយដ៏ល្អមួយក្នុងការធ្វើដំណើរតាមដងផ្លូវ ប៉ុន្តែវាកម្រត្រូវគេបានប្រើប្រាស់ជាមធ្យោបាយក្នុងការធ្វើដំណើរទៅ \"បោះជុំរុំ\" ណាស់។",
     "saʼrop seckdəy mɔɔk … — In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "ជាទូទៅ ក្រុមហ៊ុនទាំងនេះផ្តល់កម្រិត​បញ្ជូនខ្ពស់ជាងមុន ​និង​គុណភាពសេវាកម្ម​ល្អ​ជាង​មុន។ សេវាកម្មរបស់ពួកគេត្រូវបាន​អ៊ិនគ្រីប ដូច្នេះមិនងាយនឹង​លួច​ស៊ើបការណ៍​ពី​បានទេ។",
     "cie tuu təv … — They normally offer higher bandwidth and better quality of service. They are encrypted and thus harder to spy on."
    ],
    [
     "នៅក្នុងករណីជាច្រើន នេះគ្រាន់តែជាការព្យាបាលតាមរោគសញ្ញាតែប៉ុណ្ណោះ។ ទោះជាយ៉ាងណាក៏ដោយ ប្រសិនបើយើងមិនត្រឹមតែចង់បានដំណោះស្រាយបណ្តោះអាសន្ន នោះយើងគួរតែស្វែងរកឬសគល់នៃបញ្ហា ហើយយើងគួរតែបង្អាក់ដំណើរការពួកគេ។",
     "… tŭəh ciə yaang naa kɑɑ daoy … — This is just like symptomatic treatment in many cases. However, if we do not only want a temporary solution, then we should find the root of the problems, and we should deactivate them."
    ],
    [
     "ទិន្នន័យរបស់ប្រព័ន្ធប្រសាទផ្តល់នូវភ័ស្តុតាងរូបវន្តសម្រាប់វិធីសាស្រ្តផ្នែកទ្រឹស្តីក្នុងការស៊ើបអង្កេតនៃញាណ។ ដូច្នេះវាបង្រួមបរិវេណស្រាវជ្រាវនិងធ្វើឱ្យកាន់តែច្បាស់លាស់។",
     "… doucneh … — Neurobiological data provide physical evidence for a theoretical approach to the investigation of cognition. Therefore it narrows the research area and makes it much more exact."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: \"As a result\" (opening a sentence that states a result).",
     [
      "ជាលទ្ធផល"
     ]
    ],
    [
     "Say in Khmer: \"In short\" (opening the summing-up sentence).",
     [
      "សរុបសេចក្ដីមក"
     ]
    ],
    [
     "Say in Khmer: \"Generally\" (opening a general statement).",
     [
      "ជាទូទៅ"
     ]
    ],
    [
     "Say in Khmer: \"However\" (opening a sentence that turns against the one before).",
     [
      "ទោះជាយ៉ាងណាក៏ដោយ"
     ]
    ],
    [
     "Say in Khmer: \"Thus / therefore\" (opening a consequence).",
     [
      "ដូច្នេះ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two colleagues read a report aloud",
   "lines": [
    [
     "A",
     "ជាទូទៅ ក្រុមហ៊ុនទាំងនេះផ្តល់កម្រិត​បញ្ជូនខ្ពស់ជាងមុន ​និង​គុណភាពសេវាកម្ម​ល្អ​ជាង​មុន។ សេវាកម្មរបស់ពួកគេត្រូវបាន​អ៊ិនគ្រីប ដូច្នេះមិនងាយនឹង​លួច​ស៊ើបការណ៍​ពី​បានទេ។",
     "cie tuu təv … — They normally offer higher bandwidth and better quality of service. They are encrypted and thus harder to spy on."
    ],
    [
     "B",
     "ជាលទ្ធផល ដំណើរការនៃការធ្វើការជារូបរួមគ្នារបស់អង្គការ ក្នុងការយកជ័យជំនះលើឧបសគ្គ គឺអាចឆ្ពោះទៅការច្នៃប្រឌិតថ្មី ដើម្បីបម្រើសេចក្តី​ត្រូវការរបស់អតិថិជន។",
     "ciə latthĕəʼphɑɑl … — As a result, the process of an organization working together to overcome an obstacle can lead to a new innovative process to serve the customer's need."
    ],
    [
     "A",
     "នៅក្នុងករណីជាច្រើន នេះគ្រាន់តែជាការព្យាបាលតាមរោគសញ្ញាតែប៉ុណ្ណោះ។ ទោះជាយ៉ាងណាក៏ដោយ ប្រសិនបើយើងមិនត្រឹមតែចង់បានដំណោះស្រាយបណ្តោះអាសន្ន នោះយើងគួរតែស្វែងរកឬសគល់នៃបញ្ហា ហើយយើងគួរតែបង្អាក់ដំណើរការពួកគេ។",
     "… tŭəh ciə yaang naa kɑɑ daoy … — This is just like symptomatic treatment in many cases. However, if we do not only want a temporary solution, then we should find the root of the problems, and we should deactivate them."
    ],
    [
     "B",
     "ទិន្នន័យរបស់ប្រព័ន្ធប្រសាទផ្តល់នូវភ័ស្តុតាងរូបវន្តសម្រាប់វិធីសាស្រ្តផ្នែកទ្រឹស្តីក្នុងការស៊ើបអង្កេតនៃញាណ។ ដូច្នេះវាបង្រួមបរិវេណស្រាវជ្រាវនិងធ្វើឱ្យកាន់តែច្បាស់លាស់។",
     "… doucneh … — Neurobiological data provide physical evidence for a theoretical approach to the investigation of cognition. Therefore it narrows the research area and makes it much more exact."
    ],
    [
     "A",
     "សរុបសេចក្ដីមក ការប្រើប្រាស់រថយន្តគឺជាមធ្យោបាយដ៏ល្អមួយក្នុងការធ្វើដំណើរតាមដងផ្លូវ ប៉ុន្តែវាកម្រត្រូវគេបានប្រើប្រាស់ជាមធ្យោបាយក្នុងការធ្វើដំណើរទៅ \"បោះជុំរុំ\" ណាស់។",
     "saʼrop seckdəy mɔɔk … — In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ],
    [
     "B",
     "ជាលទ្ធផល អ្នកសម្ដែងបានជក់បារីកញ្ជានៅលើឆាក ហើយរោងល្ខោននេះផ្ទាល់កំពុងតែលើកទឹកចិត្តឱ្យទស្សនិកជនចូលរួម។",
     "ciə latthĕəʼphɑɑl … — As a result, the performers smoke cannabis joints on stage, and the theatre itself is encouraging the audience to join in."
    ]
   ],
   "qs": [
    {
     "q": "Which connector opens the last line?",
     "a": [
      "ជាលទ្ធផល",
      "as a result"
     ]
    },
    {
     "q": "Which connector does A use to sum up?",
     "a": [
      "សរុបសេចក្ដីមក",
      "in short"
     ]
    },
    {
     "q": "Which connector does A use to open a general statement about companies?",
     "a": [
      "ជាទូទៅ",
      "generally"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report paragraph in Khmer of four to six sentences in which each sentence opens with a different connector from this unit: ជាទូទៅ for a general statement, ជាលទ្ធផល for a result, ទោះជាយ៉ាងណាក៏ដោយ for a contrast and សរុបសេចក្ដីមក for the summing-up. Keep to forms you have met in the examples.",
   "sub": "A good answer puts each connector at the start of its own sentence, in a logical order (general statement, result, contrast, summary).",
   "use": [
    "ជាលទ្ធផល",
    "សរុបសេចក្ដីមក"
   ],
   "model": [
    "ជាទូទៅ ក្រុមហ៊ុនទាំងនេះផ្តល់កម្រិត​បញ្ជូនខ្ពស់ជាងមុន ​និង​គុណភាពសេវាកម្ម​ល្អ​ជាង​មុន។ សេវាកម្មរបស់ពួកគេត្រូវបាន​អ៊ិនគ្រីប ដូច្នេះមិនងាយនឹង​លួច​ស៊ើបការណ៍​ពី​បានទេ។ ជាលទ្ធផល អ្នកសម្ដែងបានជក់បារីកញ្ជានៅលើឆាក ហើយរោងល្ខោននេះផ្ទាល់កំពុងតែលើកទឹកចិត្តឱ្យទស្សនិកជនចូលរួម។ នៅក្នុងករណីជាច្រើន នេះគ្រាន់តែជាការព្យាបាលតាមរោគសញ្ញាតែប៉ុណ្ណោះ។ ទោះជាយ៉ាងណាក៏ដោយ ប្រសិនបើយើងមិនត្រឹមតែចង់បានដំណោះស្រាយបណ្តោះអាសន្ន នោះយើងគួរតែស្វែងរកឬសគល់នៃបញ្ហា ហើយយើងគួរតែបង្អាក់ដំណើរការពួកគេ។ សរុបសេចក្ដីមក ការប្រើប្រាស់រថយន្តគឺជាមធ្យោបាយដ៏ល្អមួយក្នុងការធ្វើដំណើរតាមដងផ្លូវ ប៉ុន្តែវាកម្រត្រូវគេបានប្រើប្រាស់ជាមធ្យោបាយក្នុងការធ្វើដំណើរទៅ \"បោះជុំរុំ\" ណាស់។",
    "The model joins four attested sentences, each opened by its own connector (generally, as a result, however, in short)."
   ]
  }
 }
]);
