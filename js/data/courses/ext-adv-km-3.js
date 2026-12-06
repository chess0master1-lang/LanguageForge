import { advBlock } from './_adv.js';

// Khmer B1–C2 depth block: 11 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KM_3 = advBlock('km', 34, [
 {
  "level": "A1",
  "title": "ម្ហូបនេះផ្អែមណាស់: describing things",
  "goal": "Describe the colour, size and quality of everyday things with an adjective placed after the noun.",
  "can": [
   "Put a describing word after the noun: ឆ្កែនេះ គឺធំជាង, កុលាប ពណ៌ក្រហម",
   "Strengthen a quality with ណាស់: ម្ហូបនេះ ផ្អែមណាស់",
   "Describe a person with ចិត្តល្អ and ខ្ពស់"
  ],
  "words": [
   [
    "ពណ៌",
    "colour",
    "n",
    "pɔə"
   ],
   [
    "ផ្អែម",
    "sweet",
    "adj",
    "phʼaem"
   ],
   [
    "ចង្អៀត",
    "narrow, cramped",
    "adj",
    "cɑɑcɑngʼiət"
   ],
   [
    "ខ្លាំង",
    "strong; strongly",
    "adj",
    "khlang"
   ],
   [
    "ល្អ",
    "good",
    "adj",
    "lʼɑɑ"
   ],
   [
    "ចិត្តល្អ",
    "good-hearted, kind",
    "adj",
    "chet laor"
   ],
   [
    "ជិត",
    "near, close",
    "adj",
    "cɨt"
   ],
   [
    "ស្អុយ",
    "smelly, stinking",
    "adj",
    "sʼoy"
   ],
   [
    "ម្ហូប",
    "food, dish",
    "n",
    "mhoup"
   ],
   [
    "ឆ្កែ",
    "dog",
    "n",
    "chkae"
   ],
   [
    "ឆ្មា",
    "cat",
    "n",
    "chmaa"
   ],
   [
    "កុលាប",
    "rose",
    "n",
    "kolaap"
   ],
   [
    "ខ្ពស់",
    "tall, high",
    "adj",
    "khpŭəh"
   ],
   [
    "ណាស់",
    "very",
    "adv",
    "nah"
   ],
   [
    "ខ្មៅ",
    "black",
    "adj",
    "khmaw"
   ],
   [
    "ពណ៌ស",
    "white (colour)",
    "adj",
    "poa sa"
   ]
  ],
  "grammar": {
   "title": "Describing things: colours, sizes and qualities",
   "summary": "A describing word follows its noun and needs no verb “to be”: ម្ហូបនេះ ផ្អែមណាស់ “this food is very sweet”.",
   "body": [
    "In Khmer the describing word comes **after** the noun it describes (Noun-Adjective order), and no word for “is” is needed: **កុលាប ពណ៌ក្រហម** “the roses are red” is simply “rose red-colour”. Colours are often introduced by **ពណ៌** “colour”: **ពណ៌ក្រហម** red, **ពណ៌ស** white, **ពណ៌ខ្មៅ** black.",
    "The pointing word **នេះ** “this” also follows the noun, and the quality follows that: **ម្ហូបនេះ ផ្អែមណាស់** “this food is very sweet”, **រន្ធនេះតូចចង្អៀត** “this hole is narrow (small and cramped)”. Two qualities can simply stand side by side, as **តូចចង្អៀត** shows.",
    "To strengthen a quality, add **ណាស់** “very” after it: **ផ្អែមណាស់** “very sweet”. The optional **គឺ** can mark the start of the description, as in **ឆ្កែនេះ គឺធំជាង** “this dog is bigger”, where **ជាង** after the adjective means “more, -er”.",
    "People are described the same way. **ថម ចិត្តល្អ** “Tom is good-hearted” uses **ចិត្តល្អ** (literally “heart good”); **នាងខ្ពស់ជាងគាត់** “she is taller than him” places **ខ្ពស់** “tall” after the pronoun and the person compared after **ជាង**."
   ],
   "ex": [
    [
     "កុលាប ពណ៌ក្រហម។",
     "kolap poa krohom — The roses are red."
    ],
    [
     "ម្ហូបនេះ ផ្អែមណាស់ ។",
     "mhoup nih phaem nas — This food is very sweet."
    ],
    [
     "រន្ធនេះតូចចង្អៀត។",
     "ron nih touch chang-iet — The hole is narrow."
    ],
    [
     "ឆ្កែនេះ គឺធំជាង ។",
     "chhkae nih keu thom cheang — This dog is bigger."
    ],
    [
     "ថម ចិត្តល្អ ។",
     "Tom chet laor — Tom is good-hearted."
    ],
    [
     "នាងខ្ពស់ជាងគាត់។",
     "neang khpuos cheang koat — She's taller than him."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: This food is very sweet.",
     [
      "ម្ហូបនេះ ផ្អែមណាស់ ។",
      "ម្ហូបនេះផ្អែមណាស់។"
     ]
    ],
    [
     "Say in Khmer: The roses are red.",
     [
      "កុលាប ពណ៌ក្រហម។",
      "កុលាបពណ៌ក្រហម។"
     ]
    ],
    [
     "Say in Khmer: The hole is narrow.",
     [
      "រន្ធនេះតូចចង្អៀត។"
     ]
    ],
    [
     "Say in Khmer: Tom is good-hearted.",
     [
      "ថម ចិត្តល្អ ។",
      "ថមចិត្តល្អ។"
     ]
    ],
    [
     "Say in Khmer: This dog is bigger.",
     [
      "ឆ្កែនេះ គឺធំជាង ។",
      "ឆ្កែនេះធំជាង។"
     ]
    ],
    [
     "Say in Khmer: She is taller than him.",
     [
      "នាងខ្ពស់ជាងគាត់។"
     ]
    ]
   ],
   "mistake": [
    "ក្រហមកុលាប។",
    "កុលាប ពណ៌ក្រហម។",
    "The describing word follows the noun in Khmer: noun first (កុលាប), then the colour (ពណ៌ក្រហម)."
   ]
  },
  "dialogue": {
   "title": "អ្វីនេះ? At the table",
   "lines": [
    [
     "A",
     "ម្ហូបពណ៍ក្រហមនេះ ឈ្មោះអី ?",
     "mhoup poa krohom nih chhmuoh ei? — What is this red food called?"
    ],
    [
     "B",
     "នេះគឺសម្លការី។ តើរស់ជាតិយ៉ាងម៉េចដែរ?",
     "nih keu samlor kari. tae ruos cheat yang mech dae? — This is curry. Does it taste okay?"
    ],
    [
     "A",
     "ម្ហូបនេះ ផ្អែមណាស់ ។",
     "mhoup nih phaem nas — This food is very sweet."
    ],
    [
     "B",
     "ម៉ាក់ខ្ញុំធ្វើម្ហូបនេះ។ នាង​មាន​ចិត្ត​ល្អ​។",
     "mak khnhom thveu mhoup nih. neang mean chet laor. — My mother made this food. She has a good heart."
    ],
    [
     "A",
     "អរគុណខ្លាំងណាស់ សំរាប់ម្ហូប ។",
     "arkoun khlang nas samrap mhoup — Thanks a whole lot for the food."
    ],
    [
     "B",
     "អត់អីអេ៎។",
     "at ei e — You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the food?",
     "a": [
      "red"
     ]
    },
    {
     "q": "Who made the food?",
     "a": [
      "B's mother",
      "the mother"
     ]
    },
    {
     "q": "How does A find the taste?",
     "a": [
      "very sweet",
      "sweet"
     ]
    }
   ]
  },
  "text": {
   "title": "ឆ្កែខ្ញុំ My dog",
   "kind": "Story",
   "paras": [
    [
     "«អាគី» ឆ្កែខ្ញុំ។ ម្សិលមិញ​ពូ​ខ្ញុំ​ទិញ​ឆ្កែ​។ ឆ្កែនេះ គឺធំជាង ។",
     "Aki chhkae khnhom. msel minh pu khnhom tinh chhkae. chhkae nih keu thom cheang. — Aki is my dog. Yesterday my uncle bought a dog. This dog is bigger."
    ],
    [
     "ខ្ញុំស្រលាញ់ឆ្មា ។ ឆ្មារបស់ខ្ញុំពណ៌ខ្មៅ។ ឆ្មាចាប់កណ្ដុរ ។",
     "khnhom srolanh chhma. chhma robos khnhom poa khmao. chhma chap kandor. — I love cats. My cat is black. Cats catch mice."
    ],
    [
     "ម៉ាក់​ខ្ញុំ​ខឹង​។ ឆ្កែនៅក្នុងផ្ទះបាយ។ ប៉ុន្តែ នាង​មាន​ចិត្ត​ល្អ​។",
     "mak khnhom kheung. chhkae nov knong phteah bay. pontae neang mean chet laor. — My mother is angry. The dog is in the kitchen. But she has a good heart."
    ]
   ],
   "qs": [
    {
     "q": "Whose dog is bigger?",
     "a": [
      "the uncle's",
      "the uncle's dog"
     ]
    },
    {
     "q": "What colour is the cat?",
     "a": [
      "black"
     ]
    },
    {
     "q": "Why is the mother angry?",
     "a": [
      "the dog is in the kitchen"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe an animal or a thing at home in four to six short sentences: say what it is, its colour, its size and one quality. Use describing words after the noun and ណាស់ for “very”.",
   "sub": "A good answer names the thing, puts each colour, size or quality after its noun (ឆ្កែនេះធំ, ពណ៌ខ្មៅ), uses ណាស់ at least once, and needs no word for “is”.",
   "use": [
    "ឆ្កែ",
    "ពណ៌",
    "ណាស់"
   ],
   "model": [
    "«អាគី» ឆ្កែខ្ញុំ។ ឆ្កែនេះ គឺធំជាង ។ វាពណ៌ខ្មៅ។ វាចិត្តល្អ។ ខ្ញុំស្រលាញ់ឆ្កែខ្ញុំណាស់។ ខ្ញុំចូលចិត្តឆ្មាដែរ។",
    "Names the animal, then gives size, colour and a quality each directly after the noun or pronoun, with ណាស់ strengthening the last sentence."
   ]
  }
 },
 {
  "level": "A2",
  "title": "បិទទ្វារ: instructions and requests",
  "goal": "Give simple instructions with a bare verb, soften them with សូម, tell someone to stop, and make a polite request with … បានទេ?",
  "can": [
   "Give an instruction with a bare verb and its object: បិទទ្វារ, លាងមុខអ្នក",
   "Soften an instruction with សូម and tell someone to stop with ឈប់ + verb",
   "Ask for something politely with … បានទេ? / បានអត់?"
  ],
  "words": [
   [
    "បិទ",
    "to close, shut",
    "v",
    "bət"
   ],
   [
    "ទ្វារ",
    "door",
    "n",
    "tviə"
   ],
   [
    "លាង",
    "to wash",
    "v",
    "liəng"
   ],
   [
    "មុខ",
    "face",
    "n",
    "muk"
   ],
   [
    "ស្តាប់",
    "to listen",
    "v",
    "sdap"
   ],
   [
    "រៀបចំ",
    "to prepare, make (a bed), arrange",
    "v",
    "riəp cɑm"
   ],
   [
    "ឈប់",
    "to stop",
    "v",
    "chup"
   ],
   [
    "ជួយ",
    "to help",
    "v",
    "cuə yɔɔ"
   ],
   [
    "បន្តិច",
    "a little, a moment",
    "adv",
    "bɑɑbɑntəc"
   ],
   [
    "ផ្លាស់",
    "to change (clothes)",
    "v",
    "phlah"
   ],
   [
    "ខោអាវ",
    "clothes",
    "n",
    "khao ʼaaw"
   ],
   [
    "បើក",
    "to open; to drive",
    "v",
    "baək"
   ],
   [
    "យឺតៗ",
    "slowly",
    "adv",
    "yɨɨt yɨɨt"
   ],
   [
    "ទិញ",
    "to buy",
    "v",
    "tɨñ"
   ],
   [
    "មាត់",
    "mouth",
    "n",
    "mŏət"
   ],
   [
    "ក៏បានដែរ",
    "that is fine too; is also possible",
    "phrase",
    "kor ban dae"
   ]
  ],
  "grammar": {
   "title": "Instructions and requests: bare verbs, សូម, ឈប់ and … បានទេ?",
   "summary": "An instruction is the bare verb plus its object, as in បិទទ្វារ “close the door”; a polite request ends in បានទេ? as in ទៅជាមួយខ្ញុំបានទេ? “would you come with me?”.",
   "body": [
    "Khmer has no special command form: an instruction is the verb as it is, followed by its object, with the person addressed left out. **បិទទ្វារ** “close the door” and **លាងមុខអ្នក** “wash your face” are simply verb + object; **អ្នក** after **មុខ** means “your”.",
    "To make an instruction polite, put **សូម** “please” in front of it: **សូមរៀបចំគ្រែ** “please make the bed” beside the plain **រៀបចំគ្រែ!** “make your bed!”. **សូមចាំបន្តិច** “please wait a moment” adds **បន្តិច** “a little, a moment” after the verb.",
    "To tell someone to stop doing something, use **ឈប់** “stop” before the verb: **ឈប់វាយថម** “stop hitting Tom”, **ឈប់លេងអត់ប្រយោជន៍!** “stop monkeying around!”. For “don’t” you already know **កុំ**.",
    "A request that asks whether something is possible ends in **បានទេ?** or the everyday **បានអត់?**: **ទៅជាមួយខ្ញុំបានទេ?** “would you come with me?”, **តើខ្ញុំអាចជួយអ្នកបានអត់?** “can I help you?”. The answer **ក៏បានដែរ** means “that is fine too”, as in **សាកមើលក៏បានដែរ** “it’s worth a try”."
   ],
   "ex": [
    [
     "បិទទ្វារ។",
     "bet tvear — Close the door."
    ],
    [
     "លាងមុខអ្នក។",
     "leang muk neak — Wash your face."
    ],
    [
     "សូមរៀបចំគ្រែ។",
     "som riep chom krae — Please make the bed."
    ],
    [
     "ឈប់វាយថម។",
     "chhup vay Tom — Stop hitting Tom."
    ],
    [
     "ទៅ​ជា​មួយ​ខ្ញុំ​បាន​ទេ​?",
     "tov cheamuoy khnhom ban te? — Would you come with me, please?"
    ],
    [
     "តើខ្ញុំអាចជួយអ្នកបានអត់ ?",
     "tae khnhom ach chuoy neak ban at? — Can I help you?"
    ]
   ],
   "drills": [
    [
     "Say in Khmer: Close the door.",
     [
      "បិទទ្វារ។"
     ]
    ],
    [
     "Say in Khmer: Wash your face.",
     [
      "លាងមុខអ្នក។",
      "លាងមុខ។"
     ]
    ],
    [
     "Say in Khmer: Please make the bed.",
     [
      "សូមរៀបចំគ្រែ។"
     ]
    ],
    [
     "Say in Khmer: Stop hitting Tom.",
     [
      "ឈប់វាយថម។"
     ]
    ],
    [
     "Ask in Khmer: Would you come with me, please?",
     [
      "ទៅ​ជា​មួយ​ខ្ញុំ​បាន​ទេ​?"
     ]
    ],
    [
     "Ask in Khmer: Can I help you?",
     [
      "តើខ្ញុំអាចជួយអ្នកបានអត់ ?"
     ]
    ]
   ],
   "mistake": [
    "អ្នកបិទទ្វារ។",
    "បិទទ្វារ។",
    "An instruction leaves out the person addressed: the bare verb and its object are enough. With អ្នក the sentence is a statement, “you close the door”."
   ]
  },
  "dialogue": {
   "title": "នៅផ្ទះ Getting ready",
   "lines": [
    [
     "A",
     "តើខ្ញុំអាចជួយអ្នកបានអត់ ?",
     "tae khnhom ach chuoy neak ban at? — Can I help you?"
    ],
    [
     "B",
     "សូមរៀបចំគ្រែ។ ហើយបិទទ្វារ។",
     "som riep chom krae. haey bet tvear. — Please make the bed. And close the door."
    ],
    [
     "A",
     "ទៅ​ជា​មួយ​ខ្ញុំ​បាន​ទេ​?",
     "tov cheamuoy khnhom ban te? — Would you come with me, please?"
    ],
    [
     "B",
     "ចាំបន្តិច! ខ្ញុំទៅផ្លាស់ខោអាវសិន។",
     "cham bantech! khnhom tov phlas khao av sen. — Hold on! I am going to get changed first."
    ],
    [
     "A",
     "បើក​យឺត​ៗ​។ អ្នក​អាច​មាន​គ្រោះថ្នាក់​បាន​។",
     "baek yeut yeut. neak ach mean krouh thnak ban — Drive slowly. You might have an accident."
    ],
    [
     "B",
     "ស្តាប់ខ្ញុំ។ ខ្ញុំបើកបរបានល្អ។",
     "sdap khnhom. khnhom baek bor ban laor. — Hear me out. I drive well."
    ]
   ],
   "qs": [
    {
     "q": "What two things does B ask A to do first?",
     "a": [
      "make the bed and close the door"
     ]
    },
    {
     "q": "What does B do before leaving?",
     "a": [
      "gets changed",
      "changes clothes"
     ]
    },
    {
     "q": "What does A warn B about?",
     "a": [
      "driving too fast; an accident",
      "an accident"
     ]
    }
   ]
  },
  "text": {
   "title": "កំណត់ចំណាំសម្រាប់ភ្ញៀវ A note for a guest",
   "kind": "Letter",
   "paras": [
    [
     "សូមស្វាគមន៍! សូមរៀបចំគ្រែ។ បិទទ្វារ។",
     "som svakom! som riep chom krae. bet tvear. — Welcome! Please make the bed. Close the door."
    ],
    [
     "ម្ហូបនៅផ្ទះបាយ។ លាយម្សៅជាមួយពងទាពីរ។ ក្រឡុកមុននឹងប្រើ។",
     "mhoup nov phteah bay. leay msav cheamuoy pong tea pi. krolok mun nung prae. — The food is in the kitchen. Mix flour with two eggs. Shake before using."
    ],
    [
     "ឈប់លេងអត់ប្រយោជន៍! ថែរក្សាសុខភាព។ ស្អែកជួបគ្នា !",
     "chhup leng at prayoch! thae reaksa sokhapheap. s-aek chuop knea! — Stop monkeying around! Take care. See you tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "Where is the food?",
     "a": [
      "in the kitchen"
     ]
    },
    {
     "q": "What should be mixed with the flour?",
     "a": [
      "two eggs",
      "eggs"
     ]
    },
    {
     "q": "When will they meet?",
     "a": [
      "tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend will stay in your home while you are away. Write a short note of instructions: tell them what to do in the house (bed, door, food), add one polite request with សូម, and say when you will see them.",
   "sub": "A good answer gives at least three instructions as bare verb + object, softens one with សូម, tells the friend to stop or not do one thing, and closes with a greeting.",
   "use": [
    "រៀបចំ",
    "បិទ",
    "ទ្វារ"
   ],
   "model": [
    "សូមរៀបចំគ្រែ។ បិទទ្វារ។ លាងមុខអ្នក។ ក្រឡុកមុននឹងប្រើ។ ផឹកទឹក។ សូមចាំបន្តិច ។ ស្អែកជួបគ្នា !",
    "Every instruction is a bare verb with its object, សូម softens two of them, and the note ends with a time to meet."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ដំបូង … បន្ទាប់មក … នៅទីបំផុត: narrating in sequence",
  "goal": "Tell what happened in order, setting each step with a time phrase at the front of the sentence and បាន before the verb.",
  "can": [
   "Open a narrative with a time setting: ម្សិលមិញ, ពីរបីថ្ងៃមុន",
   "Order the steps with ដំបូង, បន្ទាប់មក, មិនយូរប៉ុន្មាន and នៅទីបំផុត",
   "Say two events met in time with មុន … and នៅចំពេលដែល …"
  ],
  "words": [
   [
    "ដំបូង",
    "first, at first",
    "adv",
    "dɑmboung"
   ],
   [
    "បន្ទាប់មក",
    "then, after that",
    "adv",
    "bɑntoap mɔɔk"
   ],
   [
    "មិនយូរប៉ុន្មាន",
    "not long after, soon",
    "phrase",
    "min yu ponman"
   ],
   [
    "នៅទីបំផុត",
    "finally, in the end",
    "adv",
    "nov ti bamphot"
   ],
   [
    "ពីរបីថ្ងៃមុន",
    "two or three days ago",
    "phrase",
    "pi bei thngai mun"
   ],
   [
    "ធនាគារ",
    "bank",
    "n",
    "thĕəʼniəkiə"
   ],
   [
    "ថតរូប",
    "to take photos",
    "v",
    "thɑɑt ruup"
   ],
   [
    "ផ្ទុះ",
    "to explode",
    "v",
    "ptuh"
   ],
   [
    "មន្ត្រី",
    "official",
    "n",
    "mŭəntrəy"
   ],
   [
    "ម្តងទៀត",
    "once more, again",
    "adv",
    "mdong tiet"
   ],
   [
    "ចាប់ផ្តើម",
    "to begin",
    "v",
    "chap phdaem"
   ],
   [
    "ចប់",
    "to finish, be over",
    "v",
    "cɑp"
   ],
   [
    "ពន្លត់",
    "to put out (a fire)",
    "v",
    "pɔɔpŭənlŭət"
   ],
   [
    "ភ្លើង",
    "fire",
    "n",
    "phləəng"
   ],
   [
    "ក្រោយមក",
    "later, afterwards",
    "adv",
    "kraoy mɔɔk"
   ],
   [
    "លិចទឹក",
    "to be flooded",
    "v",
    "lich tuk"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: time settings, ដំបូង, បន្ទាប់មក and នៅទីបំផុត",
   "summary": "A story step opens with its time phrase and marks the verb with បាន: មិនយូរប៉ុន្មាន ក្រុមអ្នកជួយសង្គ្រោះ … បានពន្លត់ភ្លើងចប់ “not long after, the rescue crews put the fire out”.",
   "body": [
    "Khmer verbs do not change for the past; the story is placed in time by a phrase at the front of the sentence and, often, by **បាន** before the verb. **ម្សិលមិញពូខ្ញុំទិញឆ្កែ** “yesterday my uncle bought a dog” and **ពីរបីថ្ងៃមុនភ្នំពេញលិចទឹកខ្លាំង** “two or three days ago Phnom Penh was badly flooded” both start with the time setting; **ថមបានដើរទៅធនាគារ** “Tom walked into the bank” shows **បាន** marking a completed action.",
    "The steps of a narrative are ordered with front-placed adverbs: **ដំបូង** “at first”, **បន្ទាប់មក** “after that”, **មិនយូរប៉ុន្មាន** “not long after” and **នៅទីបំផុត** “in the end”. The attested **បំបែកនុយក្លេអ៊ែរម្តងទៀត បន្ទាប់មកបញ្ចេញថាមពលនោះខ្លះ** “split the nucleus again, then release some of that energy” shows **បន្ទាប់មក** opening the next step, and **នៅទីបំផុត កង់ឈើត្រូវបានជំនួសដោយកង់ដែក** “in the end wooden wheels were replaced by iron wheels” closes a sequence.",
    "A step can carry its clock time at the end: **… បានពន្លត់ភ្លើងចប់នៅម៉ោង 11 និង 35 នាទី យប់** “put the fire out by 11:35 at night”, where **ចប់** after the verb means the action was completed. A year works the same way: **នៅឆ្នាំ 1767 ផ្លូវដែកពេញលេញដំបូងគេ ត្រូវបានដាក់ឲ្យដំណើរការ** “in 1767 the first full iron rails were introduced”.",
    "Two events are related in time with **មុន** “before” and **នៅចំពេលដែល** “just when”: **ឯងមកដល់មុនពួកគេ** “you arrived before they did” and **ផ្ទះល្វែងបានផ្ទុះឡើង នៅចំពេលដែលមន្ត្រីបានមកដល់** “the apartment exploded just as the official arrived”. Both clauses keep **បាន** + verb with no change of form."
   ],
   "ex": [
    [
     "ឯងមកដល់មុនពួកគេ។",
     "eng mok dol mun puok ke — You arrived there before they did."
    ],
    [
     "ថមបានដើរទៅធនាគារ។",
     "Tom ban daeu tov thonakea — Tom walked into the bank."
    ],
    [
     "ពីរបីថ្ងៃមុនភ្នំពេញលិចទឹកខ្លាំង ។",
     "pi bei thngai mun Phnom Penh lich tuk khlang — Phnom Penh was flooded two or three days ago."
    ],
    [
     "ផ្ទះល្វែងបានផ្ទុះឡើង នៅចំពេល​ដែល​មន្ត្រីបានមកដល់។",
     "phteah lveng ban phtuh laeng nov cham pel dael montrei ban mok dol — When the official arrived, the apartment exploded."
    ],
    [
     "មិនយូរប៉ុន្មាន ក្រុម​អ្នក​ជួយសង្គ្រោះពន្លត់អគ្គីភ័យបានពន្លត់ភ្លើងចប់នៅម៉ោង 11 និង 35 នាទី យប់។",
     "min yu ponman … ban ponlot phleung chop nov maong 11 ning 35 neati yup — Fire rescue crews eventually doused the fire by 11:35 pm."
    ],
    [
     "នៅទីបំផុត កង់ឈើត្រូវបាន​ជំនួសដោយកង់ដែក។ នៅឆ្នាំ 1767 ផ្លូវដែកពេញលេញដំបូងគេ ត្រូវបានដាក់​ឲ្យ​ដំណើរ​ការ​។",
     "nov ti bamphot … nov chhnam 1767 … — Eventually, wooden wheels were replaced by iron wheels. In 1767, the first full-iron rails were introduced."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “then / after that” (the word that opens the next step of a story).",
     [
      "បន្ទាប់មក"
     ]
    ],
    [
     "Say in Khmer: “in the end / finally” (opening the last step).",
     [
      "នៅទីបំផុត"
     ]
    ],
    [
     "Say in Khmer: “not long after” (opening a step that followed quickly).",
     [
      "មិនយូរប៉ុន្មាន"
     ]
    ],
    [
     "Say in Khmer: Tom walked into the bank.",
     [
      "ថមបានដើរទៅធនាគារ។"
     ]
    ],
    [
     "Say in Khmer: You arrived before they did.",
     [
      "ឯងមកដល់មុនពួកគេ។"
     ]
    ],
    [
     "Say in Khmer: “two or three days ago” (the time phrase that opens the sentence).",
     [
      "ពីរបីថ្ងៃមុន"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ម្សិលមិញអ្នកបានធ្វើអ្វី? What did you do yesterday?",
   "lines": [
    [
     "A",
     "ម្សិលមិញ អ្នកបានធ្វើអ្វី?",
     "msel minh neak ban thveu avei? — What did you do yesterday?"
    ],
    [
     "B",
     "ដំបូង ខ្ញុំបានដើរទៅធនាគារ។ បន្ទាប់មក ខ្ញុំបានលេងជាមួយថម។",
     "dambong khnhom ban daeu tov thonakea. banteap mok khnhom ban leng cheamuoy Tom. — First I walked to the bank. Then I played with Tom."
    ],
    [
     "A",
     "ហើយបន្ទាប់មក?",
     "haey banteap mok? — And after that?"
    ],
    [
     "B",
     "មិនយូរប៉ុន្មាន ម៉ាក់ខ្ញុំខឹង ព្រោះយើងមកដល់ផ្ទះយឺត។",
     "min yu ponman mak khnhom kheung pruoh yeung mok dol phteah yeut. — Not long after, my mother was angry because we got home late."
    ],
    [
     "A",
     "ហើយនៅទីបំផុត?",
     "haey nov ti bamphot? — And in the end?"
    ],
    [
     "B",
     "នៅទីបំផុត យើងបានញ៉ាំម្ហូបក្រិច ហើយទៅគេង។",
     "nov ti bamphot yeung ban nham mhoup krech haey tov keng. — In the end we ate Greek food and went to bed."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first?",
     "a": [
      "to the bank",
      "the bank"
     ]
    },
    {
     "q": "Why was B's mother angry?",
     "a": [
      "they got home late",
      "they came home late"
     ]
    },
    {
     "q": "What did they eat in the end?",
     "a": [
      "Greek food"
     ]
    }
   ]
  },
  "text": {
   "title": "ភ្លើងនៅផ្ទះល្វែង The fire in the apartment",
   "kind": "Story",
   "paras": [
    [
     "ពីរបីថ្ងៃមុនភ្នំពេញលិចទឹកខ្លាំង ។ ដំបូង យើងនៅផ្ទះ។ បន្ទាប់មក ភ្លើងបានផ្ទុះឡើងនៅផ្ទះល្វែងមួយ។",
     "pi bei thngai mun Phnom Penh lich tuk khlang. dambong yeung nov phteah. banteap mok phleung ban phtuh laeng nov phteah lveng muoy. — Two or three days ago Phnom Penh was badly flooded. At first we stayed home. Then a fire broke out in an apartment."
    ],
    [
     "មិនយូរប៉ុន្មាន ក្រុម​អ្នក​ជួយសង្គ្រោះពន្លត់អគ្គីភ័យបានពន្លត់ភ្លើងចប់នៅម៉ោង 11 និង 35 នាទី យប់។ ផ្ទះល្វែងបានផ្ទុះឡើង នៅចំពេល​ដែល​មន្ត្រីបានមកដល់។",
     "min yu ponman … nov cham pel dael montrei ban mok dol. — Not long after, the fire rescue crews put the fire out by 11:35 at night. When the official arrived, the apartment exploded."
    ],
    [
     "នៅទីបំផុត មន្ត្រីបានថតរូបជាច្រើន។ ម្តងទៀត យើងបានត្រលប់មកផ្ទះវិញ។ ក្រោយមក ថមបានប្រាប់ខ្ញុំថា គាត់បានឃើញវាទាំងអស់។",
     "nov ti bamphot montrei ban thot rup chea chraeun. mdong tiet yeung ban trolop mok phteah vinh. kraoy mok Tom ban prap khnhom tha koat ban kheunh vea teang os. — In the end the official took many photos. Once more we went back home. Later Tom told me that he had seen it all."
    ]
   ],
   "qs": [
    {
     "q": "What happened two or three days ago?",
     "a": [
      "Phnom Penh was flooded",
      "a flood"
     ]
    },
    {
     "q": "When was the fire put out?",
     "a": [
      "at 11:35 at night",
      "11:35 pm"
     ]
    },
    {
     "q": "What did the official do in the end?",
     "a": [
      "took many photos",
      "took photos"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "គួរតែ, ត្រូវតែ, មិនចាំបាច់: advice and necessity",
  "goal": "Give advice and say what is necessary or unnecessary with គួរតែ, ត្រូវតែ, គប្បី, ចាំបាច់ and មិនចាំបាច់ … ទេ.",
  "can": [
   "Advise with គួរតែ + verb and the formal គប្បី",
   "Insist with ត្រូវតែ + verb and say what is required with ចាំបាច់ត្រូវ",
   "Say something is not needed with មិនចាំបាច់ … ទេ"
  ],
  "words": [
   [
    "គួរតែ",
    "should, ought to",
    "particle",
    "kuə tae"
   ],
   [
    "ត្រូវតែ",
    "must, have to",
    "particle",
    "trəw tae"
   ],
   [
    "ចាំបាច់",
    "necessary; necessarily",
    "adj",
    "cambac"
   ],
   [
    "មិនចាំបាច់",
    "not necessary, need not",
    "phrase",
    "min chambach"
   ],
   [
    "គប្បី",
    "ought to (formal)",
    "particle",
    "kuppei"
   ],
   [
    "វេជ្ជបញ្ជា",
    "prescription, doctor's direction",
    "n",
    "vɨccĕəʼ bɑɑbɑñciə"
   ],
   [
    "ជ្រើសរើស",
    "to choose, select",
    "v",
    "chreus reus"
   ],
   [
    "ប្រុងប្រយ័ត្ន",
    "careful, cautious",
    "adj",
    "prong prayat"
   ],
   [
    "កក់",
    "to book, reserve",
    "v",
    "kɑk"
   ],
   [
    "ជើងហោះហើរ",
    "flight",
    "n",
    "cheung hoh haeu"
   ],
   [
    "ក្រុមហ៊ុនអាកាសចរណ៍",
    "airline",
    "n",
    "krom hun akascharan"
   ],
   [
    "ឲ្យបានឆាប់",
    "as early as possible, quickly",
    "phrase",
    "aoy ban chhap"
   ],
   [
    "ត្រូវការ",
    "to need",
    "v",
    "trəvkaa"
   ],
   [
    "ករណី",
    "case",
    "n",
    "kaʼraʼnəy"
   ],
   [
    "ដោយផ្ទាល់",
    "directly",
    "adv",
    "daoy phtoal"
   ],
   [
    "តាមរយៈ",
    "via, by means of",
    "prep",
    "taam rea’yea’"
   ]
  ],
  "grammar": {
   "title": "Advice and necessity: គួរតែ, ត្រូវតែ, គប្បី and មិនចាំបាច់",
   "summary": "គួរតែ before the verb gives advice and ត្រូវតែ insists: ត្រូវតែញ៉ាំថ្នាំតាមវេជ្ជបញ្ជាពេទ្យ “medicine must be taken as the doctor directs”.",
   "body": [
    "You know **ត្រូវ** “must”: **អ្នកត្រូវទៅមន្ទីរពេទ្យ** “you have to go to the hospital”. Adding **តែ** makes it insistent, **ត្រូវតែ** “must, have to (no way round it)”: **ត្រូវតែញ៉ាំថ្នាំតាមវេជ្ជបញ្ជាពេទ្យ** “drugs must be taken only at the doctor’s direction”. As in that example, the subject can be left out when it is general.",
    "Advice is softer: **គួរតែ** “should, ought to” goes before the verb, as in **… គួរតែទៅកន្លែងប្រគំតន្ត្រីឲ្យបានឆាប់** “(you) should get to the concert early”, where **ឲ្យបានឆាប់** “so as to be quick” closes the clause. The formal **គប្បី** says the same in written advice: **អ្នកគប្បីត្រូវជ្រើសរើស … ដោយប្រុងប្រយ័ត្ន** “you should choose … carefully”.",
    "What is required is stated with **ត្រូវ** after a scope phrase such as **នៅគ្រប់ករណីទាំងអស់** “in all cases”: **អ្នកត្រូវកក់ជើងហោះហើរដោយផ្ទាល់ជាមួយក្រុមហ៊ុនអាកាសចរណ៍ តាមរយៈទូរសព្ទ** “you must book directly with the airline by phone”. **ចាំបាច់ត្រូវ** “it is essential to” strengthens it: **អ្នកចាំបាច់ត្រូវយកសម្លៀកបំពាក់ក្រាស់ៗទៅជាមួយ** “it is essential to bring thick clothing”.",
    "To say something is not needed, negate **ចាំបាច់** with **មិន … ទេ**: **សាមីមិនចាំបាច់ធ្វើការងារអ្វីនោះទេ** “Sami did not need to do any work”. Plain need is **ត្រូវការ**: **ខ្ញុំ ត្រូវការដេក** “I have to sleep”, **ខ្ញុំត្រូវការនៅម្នាក់ឯង** “I need to be alone”."
   ],
   "ex": [
    [
     "ត្រូវតែ​ញ៉ាំ​ថ្នាំតាម​វេជ្ជបញ្ជា​ពេទ្យ ។",
     "trov tae nham thnam tam vech banhchea pet — Drugs should be used only at the direction of a doctor."
    ],
    [
     "ខ្ញុំគិតថា ខ្ញុំបានប្រាប់អ្នកហើយ គួរតែទៅកន្លែងប្រគំតន្ត្រីឲ្យបានឆាប់ ។",
     "khnhom kit tha … kuo tae tov kanlaeng prokum tontrei aoy ban chhap — I thought I told you that you should get to the concert early."
    ],
    [
     "អ្នក​គប្បី​ត្រូវ​ជ្រើស​រើសខិត្តប័ណ្ណ​​​ជើង​ហោះ​ហើរ​ឲ្យ​បាន​ញឹកញាប់​​​នៅ​ក្នុង​សម្ព័ន្ធ​មិត្ត​ដោយ​ប្រុង​ប្រយ័ត្ន។",
     "neak kuppei trov chreus reus … daoy prong prayat — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "សាមីមិនចាំបាច់ធ្វើការងារអ្វីនោះទេ។",
     "Sami min chambach thveu ka ngea avei nuh te — Sami didn't have the need to work."
    ],
    [
     "អ្នក​ត្រូវ​ទៅ​មន្ទីរពេទ្យ​។",
     "neak trov tov monti pet — You have to go to the hospital."
    ],
    [
     "នៅ​គ្រប់​​ករណីទាំងអស់ អ្នកត្រូវ​​​កក់​ជើង​ហោះ​ហើរដោយ​ផ្ទាល់​​​ជាមួយ​ក្រុមហ៊ុន​អាកាសចរណ៍ តាម​រយៈ​ទូរសព្ទ​។",
     "nov krup korani teang os neak trov kok cheung hoh haeu daoy phtoal … — In all cases, you must book by phone directly with the airline."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “should / ought to” (the advice particle placed before the verb).",
     [
      "គួរតែ"
     ]
    ],
    [
     "Say in Khmer: “must, have to” (the insistent form with តែ).",
     [
      "ត្រូវតែ"
     ]
    ],
    [
     "Say in Khmer: Sami did not need to do any work.",
     [
      "សាមីមិនចាំបាច់ធ្វើការងារអ្វីនោះទេ។"
     ]
    ],
    [
     "Say in Khmer: You have to go to the hospital.",
     [
      "អ្នក​ត្រូវ​ទៅ​មន្ទីរពេទ្យ​។"
     ]
    ],
    [
     "Say in Khmer: “not necessary / need not” (the negated word, without the final ទេ).",
     [
      "មិនចាំបាច់"
     ]
    ],
    [
     "Say in Khmer: Medicine must be taken as the doctor directs.",
     [
      "ត្រូវតែ​ញ៉ាំ​ថ្នាំតាម​វេជ្ជបញ្ជា​ពេទ្យ ។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "អ្នកត្រូវទៅមន្ទីរពេទ្យ You have to see a doctor",
   "lines": [
    [
     "A",
     "ខ្ញុំឈឺក្បាល ហើយខ្ញុំអស់កម្លាំងណាស់។",
     "khnhom chheu kbal haey khnhom os kamlang nas. — I have a headache and I am very tired."
    ],
    [
     "B",
     "អ្នក​ត្រូវ​ទៅ​មន្ទីរពេទ្យ​។",
     "neak trov tov monti pet — You have to go to the hospital."
    ],
    [
     "A",
     "មិនចាំបាច់ទេ។ ខ្ញុំ ត្រូវការដេក ។",
     "min chambach te. khnhom trov ka dek. — No need. I have to sleep."
    ],
    [
     "B",
     "ត្រូវតែ​ញ៉ាំ​ថ្នាំតាម​វេជ្ជបញ្ជា​ពេទ្យ ។",
     "trov tae nham thnam tam vech banhchea pet — Drugs should be used only at the direction of a doctor."
    ],
    [
     "A",
     "ខ្ញុំគួរតែទៅពេទ្យឲ្យបានឆាប់ឬ?",
     "khnhom kuo tae tov pet aoy ban chhap reu? — Should I go to the doctor as soon as possible?"
    ],
    [
     "B",
     "បាទ។ អ្នកគប្បីប្រុងប្រយ័ត្ន។ ថែរក្សាសុខភាព។",
     "bat. neak kuppei prong prayat. thae reaksa sokhapheap. — Yes. You ought to be careful. Take care."
    ]
   ],
   "qs": [
    {
     "q": "What does B tell A to do?",
     "a": [
      "go to the hospital",
      "see a doctor"
     ]
    },
    {
     "q": "What does A want to do instead?",
     "a": [
      "sleep"
     ]
    },
    {
     "q": "How should medicine be taken?",
     "a": [
      "as the doctor directs",
      "by prescription"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is flying abroad for the first time and asks for advice. Write a short message: say two things they should do (គួរតែ), one thing they must do (ត្រូវតែ or ចាំបាច់ត្រូវ) and one thing they do not need to do (មិនចាំបាច់ … ទេ).",
   "sub": "A good answer uses គួរតែ for advice, ត្រូវតែ or ចាំបាច់ត្រូវ for what is required, មិនចាំបាច់ … ទេ for what can be skipped, and mentions booking the flight.",
   "use": [
    "គួរតែ",
    "ត្រូវតែ",
    "កក់"
   ],
   "model": [
    "អ្នកគួរតែកក់ជើងហោះហើរឲ្យបានឆាប់។ នៅ​គ្រប់​​ករណីទាំងអស់ អ្នកត្រូវ​​​កក់​ជើង​ហោះ​ហើរដោយ​ផ្ទាល់​​​ជាមួយ​ក្រុមហ៊ុន​អាកាសចរណ៍ តាម​រយៈ​ទូរសព្ទ​។ អ្នក​គប្បី​ត្រូវ​ជ្រើស​រើសខិត្តប័ណ្ណ​​​ជើង​ហោះ​ហើរ​ឲ្យ​បាន​ញឹកញាប់​​​នៅ​ក្នុង​សម្ព័ន្ធ​មិត្ត​ដោយ​ប្រុង​ប្រយ័ត្ន។ អ្នកមិនចាំបាច់យកលុយច្រើនទេ។ ត្រូវតែថែរក្សាសុខភាព។",
    "Opens with advice (គួរតែ), states the requirement with ត្រូវ, adds formal advice with គប្បី, releases the friend from one task with មិនចាំបាច់ … ទេ and closes with ត្រូវតែ."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ប្រាកដជា, អាចនឹង, ទំនងជា: deduction and speculation",
  "goal": "Say how sure you are about what happened or will happen, from confident deduction (ប្រាកដជា) to mere possibility (អាចនឹង), and report what is believed (ត្រូវបានគេជឿថា).",
  "can": [
   "Deduce confidently with ប្រាកដជា … ហើយ",
   "Allow a possibility with អាចនឹង and ទំនងជា",
   "Report a shared belief with ត្រូវបានគេជឿថា and a past possibility with អាចធ្លាប់"
  ],
  "words": [
   [
    "ប្រាកដជា",
    "must be, certainly (deduction)",
    "particle",
    "prakod chea"
   ],
   [
    "អាចនឹង",
    "may, might",
    "particle",
    "ach nung"
   ],
   [
    "ទំនងជា",
    "likely, probably",
    "particle",
    "tumnorng chea"
   ],
   [
    "ប្រហែលជា",
    "probably, perhaps",
    "particle",
    "prohael chea"
   ],
   [
    "ត្រូវបានគេជឿថា",
    "is believed to",
    "phrase",
    "trov ban ke chuo tha"
   ],
   [
    "អាចធ្លាប់",
    "may have (in the past)",
    "phrase",
    "ach thloap"
   ],
   [
    "សង្ស័យ",
    "to suspect",
    "v",
    "sɑɑsɑngsay"
   ],
   [
    "គេងជ្រុល",
    "to oversleep",
    "v",
    "keng chrul"
   ],
   [
    "រំពឹង",
    "to expect",
    "v",
    "rumpɨng"
   ],
   [
    "ភ័ស្តុតាង",
    "evidence",
    "n",
    "pheastotang"
   ],
   [
    "បង្កឡើងដោយ",
    "caused by",
    "phrase",
    "bɑngkɑɑ laəng daoy"
   ],
   [
    "មិនច្បាស់",
    "unsure, not clear",
    "adj",
    "min chbas"
   ],
   [
    "សភាព",
    "state, condition",
    "n",
    "saʼphiəp"
   ],
   [
    "ដេក",
    "to sleep, lie down",
    "v",
    "deek"
   ],
   [
    "បែក",
    "to break",
    "v",
    "baek"
   ],
   [
    "ជួប",
    "to meet, encounter",
    "v",
    "cuəp"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: ប្រាកដជា, អាចនឹង, ទំនងជា and ត្រូវបានគេជឿថា",
   "summary": "A particle before the verb grades the speaker’s certainty: ថមប្រាកដជាគេងជ្រុលហើយ “Tom must be sleeping in” versus វាអាចនឹងបែក “it may break”.",
   "body": [
    "Khmer verbs carry no tense, so certainty is expressed by a particle placed between subject and verb. The strongest is **ប្រាកដជា** “must be, certainly”: **ថមប្រាកដជាគេងជ្រុលហើយ** “Tom must be sleeping in”, where the final **ហើយ** adds “already, by now”. Compare the weaker **គាត់ ប្រហែលកំពុងដេក** “he is probably sleeping”, which you know from hedging.",
    "A possibility is **អាចនឹង** “may, might”, built from **អាច** “can” and the future marker **នឹង**: **វាអាចនឹងបែក** “it may break”; **ពួកអ្នកធ្វើដំណើរខ្លះអាចនឹងជួបសត្វចង្រៃមួយចំនួន** “some travellers may encounter a number of pests”. The same particle appears in **អ្នកអាចនឹងជួបនឹងស្ថានការណ៍ពិបាកបន្តិច** “you may have a tricky situation”.",
    "**ទំនងជា** “is likely to be” sits between the two: **… ការផ្ទុះឡើង គឺទំនងជាបង្កឡើងដោយកងថែរក្សាសន្តិភាព** “the outbreak was likely caused by the peacekeepers”. Here **បង្កឡើងដោយ** “caused by” names the suspected cause.",
    "What is generally believed is reported with the passive-like **ត្រូវបានគេជឿថា** “is believed (by people) that”: **… ត្រូវបានគេជឿថាវាជាលទ្ធផលនៃការបាញ់ទម្លាក់របស់សត្រូវ** “is believed to have been the result of hostile fire”. A past possibility uses **អាចធ្លាប់** or **ប្រហែលបាន**: **កុមារអនាថាអាចធ្លាប់ទទួលរងនូវការរំលោភបំពាន …** “feral children may have experienced abuse”, **អ្នកជំងឺមួយចំនួនប្រហែលបានឆ្លង …** “some patients may have contracted …”."
   ],
   "ex": [
    [
     "ថមប្រាកដជាគេងជ្រុលហើយ។",
     "Tom prakod chea keng chrul haey — Tom must be sleeping in."
    ],
    [
     "គាត់ ប្រហែលកំពុងដេក ។",
     "koat prohael kampong dek — He's probably sleeping."
    ],
    [
     "វាអាចនឹងបែក។",
     "vea ach nung baek — It may break."
    ],
    [
     "ពួកអ្នក​ធ្វើដំណើរ​ខ្លះអាចនឹងជួបសត្វ​ចង្រៃ​មួយ​ចំនួន ដែល​ពួក​គេ​មិនធ្លាប់​ឃើញ​នៅ​ក្នុង​តំបន់​របស់​ពួកគេ។",
     "puok neak thveu damnae khlah ach nung chuop sat changrai … — Travellers may encounter animal pests that they are not familiar with in their home regions."
    ],
    [
     "ការបុកឬធ្លាក់នេះកើតឡើងនៅទីខ្ពស់នៃតំបន់ភ្នំ ហើយត្រូវបានគេជឿថាវាជាលទ្ធផលនៃការបាញ់ទម្លាក់របស់សត្រូវ។",
     "… trov ban ke chuo tha vea chea latthaphal nei … — The crash occurred high up in mountainous terrain, and is believed to have been the result of hostile fire."
    ],
    [
     "លោក Danielle Langtagne ដែលជាអ្នកជំនាញខាងជំងឺរបស់​អង្គការ​សហប្រជាជាតិបានថ្លែងថា ការផ្ទុះឡើង គឺទំនងជាបង្ក​ឡើង​ដោយកងថែរក្សាសន្តិភាព។",
     "… keu tumnorng chea bangka laeng daoy … — Danielle Lantagne, a UN expert on the disease, stated the outbreak was likely caused by the peacekeepers."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “must be / certainly” (the confident-deduction particle before the verb).",
     [
      "ប្រាកដជា"
     ]
    ],
    [
     "Say in Khmer: “may / might” (the possibility particle built from អាច and នឹង).",
     [
      "អាចនឹង"
     ]
    ],
    [
     "Say in Khmer: “is likely to” (the particle between certain and possible).",
     [
      "ទំនងជា"
     ]
    ],
    [
     "Say in Khmer: Tom must be sleeping in.",
     [
      "ថមប្រាកដជាគេងជ្រុលហើយ។"
     ]
    ],
    [
     "Say in Khmer: It may break.",
     [
      "វាអាចនឹងបែក។"
     ]
    ],
    [
     "Say in Khmer: He is probably sleeping.",
     [
      "គាត់ ប្រហែលកំពុងដេក ។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ថមនៅឯណា? Where is Tom?",
   "lines": [
    [
     "A",
     "ថមនៅឯណា? ការប្រជុំចាប់ផ្តើមហើយ។",
     "Tom nov ae na? ka prochum chap phdaem haey. — Where is Tom? The meeting has started."
    ],
    [
     "B",
     "ថមប្រាកដជាគេងជ្រុលហើយ។",
     "Tom prakod chea keng chrul haey — Tom must be sleeping in."
    ],
    [
     "A",
     "គាត់ ប្រហែលកំពុងដេក ។ ឬគាត់អាចនឹងឈឺ។",
     "koat prohael kampong dek. reu koat ach nung chheu. — He is probably sleeping. Or he may be ill."
    ],
    [
     "B",
     "ទំនងជាគាត់ភ្លេចការប្រជុំ។",
     "tumnorng chea koat phlech ka prochum. — He has probably forgotten the meeting."
    ],
    [
     "A",
     "ពួកយើងមិនច្បាស់ដែរ។ ខ្ញុំនឹងទូរស័ព្ទទៅគាត់។",
     "puok yeung min chbas dae. khnhom nung turasap tov koat. — We are not sure either. I will phone him."
    ],
    [
     "B",
     "ខ្ញុំសង្ឃឹមថាគាត់មិនឈឺ។",
     "khnhom sangkheum tha koat min chheu. — I hope he is not ill."
    ]
   ],
   "qs": [
    {
     "q": "What does B think Tom is doing?",
     "a": [
      "sleeping in",
      "oversleeping"
     ]
    },
    {
     "q": "What does A decide to do?",
     "a": [
      "phone Tom",
      "call him"
     ]
    },
    {
     "q": "What does B hope?",
     "a": [
      "that Tom is not ill"
     ]
    }
   ]
  },
  "text": {
   "title": "អ្វីដែលអ្នកជំនាញគិត What the experts think happened",
   "kind": "Article",
   "paras": [
    [
     "ការបុកឬធ្លាក់នេះកើតឡើងនៅទីខ្ពស់នៃតំបន់ភ្នំ ហើយត្រូវបានគេជឿថាវាជាលទ្ធផលនៃការបាញ់ទម្លាក់របស់សត្រូវ។",
     "ka bok reu thleak nih kaet laeng nov ti khpuos … trov ban ke chuo tha … — The crash occurred high up in mountainous terrain, and is believed to have been the result of hostile fire."
    ],
    [
     "លោក​វេជ្ជបណ្ឌិត (Moll) គិត​ថា​ អ្នក​ជំងឺ​មួយ​ចំនួន​ប្រហែល​បាន​ឆ្លង​ពួកសត្វ​ល្អិត​នៅ​ក្នុង​មន្ទីរ​ពេទ្យ​ ហើយ​យ៉ាង​ហោច​ក្នុង​នោះ​ ក៏​មាន​បុគ្គលិក​សុខាភិបាលពីរ​នាក់​នៅ​ក្នុង​មន្ទីរ​ពេទ្យដែរ​ដែលបាន​ឆ្លង​ជំងឺ។​",
     "lok vech bandet (Moll) kit tha neak chomngeu muoy chamnuon prohael ban chhlong … — Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ],
    [
     "ពួកយើងមិនច្បាស់ដែរ ប៉ុន្តែវាប្រហែលជាមានពងបែកនៅអណ្តាត។ ចំនីរបស់វាជាសត្វអណ្តើក ត្រីធំៗ សត្វ mosasaurs ផ្សេងទៀត ហើយពេលខ្លះវាស៊ីគ្នាវាផងដែរ។",
     "puok yeung min chbas dae pontae vea prohael chea mean … — We don't know for sure, but it may have had a forked tongue. Its diet included turtles, large fish, other mosasaurs, and it may even have been a cannibal."
    ]
   ],
   "qs": [
    {
     "q": "What is the crash believed to have been caused by?",
     "a": [
      "hostile fire",
      "enemy fire"
     ]
    },
    {
     "q": "Where does Dr Moll think some patients caught the bug?",
     "a": [
      "in the hospital"
     ]
    },
    {
     "q": "What might the animal have had?",
     "a": [
      "a forked tongue"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague did not come to work today and has not called. Write a short message to another colleague speculating about the reasons: give one confident deduction (ប្រាកដជា), two possibilities (អាចនឹង, ទំនងជា) and say what you will do.",
   "sub": "A good answer grades its certainty with ប្រាកដជា, អាចនឹង and ទំនងជា in the right order of strength, uses ហើយ with the confident deduction, and ends with an action.",
   "use": [
    "ប្រាកដជា",
    "អាចនឹង",
    "ទំនងជា"
   ],
   "model": [
    "ថមមិនបានមកធ្វើការថ្ងៃនេះទេ។ ថមប្រាកដជាគេងជ្រុលហើយ។ ឬគាត់អាចនឹងឈឺ។ ទំនងជាគាត់ភ្លេចការប្រជុំ។ ពួកយើងមិនច្បាស់ដែរ ប៉ុន្តែខ្ញុំនឹងទូរស័ព្ទទៅគាត់ឲ្យបានឆាប់។",
    "States the fact, then moves from the confident ប្រាកដជា … ហើយ through អាចនឹង to ទំនងជា, admits uncertainty with មិនច្បាស់ and closes with a plan."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ប្រសិនបើ … មែននោះ: unreal and hypothetical conditions",
  "goal": "Talk about what would or could have happened under other circumstances, using ប្រសិនបើ … (មែននោះ) with modal words in the consequence.",
  "can": [
   "Open an unreal condition with ប្រសិនបើ … មែននោះ",
   "Mark the imagined result with ប្រហែលជាអាចបាន, នឹងអាច or អាច … បាន",
   "Deny a past possibility with មិនអាច … បានទេ / នោះទេ"
  ],
  "words": [
   [
    "ប្រសិនបើ",
    "if (formal)",
    "conj",
    "prasen bae"
   ],
   [
    "មែននោះ",
    "if that is so, in that case",
    "phrase",
    "maen nuh"
   ],
   [
    "យកឈ្នះ",
    "to conquer, defeat",
    "v",
    "yok chhneah"
   ],
   [
    "បរាជ័យ",
    "to fail; defeat",
    "v",
    "paʼraacɨy"
   ],
   [
    "សម្ព័ន្ធមិត្ត",
    "ally, allies",
    "n",
    "sampoan mit"
   ],
   [
    "ចក្រភព",
    "empire",
    "n",
    "cakkraʼphup"
   ],
   [
    "ចំពុះ",
    "beak",
    "n",
    "cɑmpuh"
   ],
   [
    "កំទេច",
    "to crush",
    "v",
    "kɑmtɨc"
   ],
   [
    "ស្លឹក",
    "leaf",
    "n",
    "slək"
   ],
   [
    "មើម",
    "tuber, root",
    "n",
    "meum"
   ],
   [
    "ផ្ទុយ",
    "contrary, opposite",
    "adj",
    "phtuy"
   ],
   [
    "រដ្ឋធម្មនុញ្ញ",
    "constitution",
    "n",
    "rŏət thŏəmmĕəʼnuñ"
   ],
   [
    "លុបចោល",
    "to cancel",
    "v",
    "lup chaol"
   ],
   [
    "គ្រោះថ្នាក់",
    "accident, danger",
    "n",
    "krŭəh thnak"
   ],
   [
    "ម្នាក់ឯង",
    "alone, by oneself",
    "adv",
    "mneak aeng"
   ],
   [
    "រឹងមាំ",
    "strong, sturdy",
    "adj",
    "rung moam"
   ]
  ],
  "grammar": {
   "title": "Unreal and hypothetical conditions: ប្រសិនបើ … មែននោះ with ប្រហែលជាអាចបាន, នឹងអាច and មិនអាច … បានទេ",
   "summary": "An unreal condition keeps ប្រសិនបើ and adds modal words to the result: ប្រសិនបើពួកសម្ព័ន្ធមិត្តបានបរាជ័យមែននោះ ប្រទេសអាឡឺម៉ង់ប្រហែលជាអាចបានយកឈ្នះ … “had the Allies failed, Germany would probably have been able to conquer …”.",
   "body": [
    "Khmer has no verb form for “would have”; a condition that did not come true uses the same **ប្រសិនបើ** “if” as a real one and shows that it is unreal through context and through modal words in the result. **ប្រសិនបើពួកសម្ព័ន្ធមិត្តបានបរាជ័យមែននោះ ប្រទេសអាឡឺម៉ង់ប្រហែលជាអាចបានយកឈ្នះចក្រភពអង់គ្លេស** “had the Allies failed, Germany would probably have been able to conquer Britain” closes the if-clause with **មែននោះ** “if that were so” and marks the result with **ប្រហែលជាអាចបាន** “probably could have”.",
    "The imagined ability is **អាច … (បាន)** or **នឹងអាច**: **សត្វដាយណូស័រ ត្រាយស៊ើរ៉ាថប អាចប្រើចំពុះដ៏រឹងមាំរបស់វាកាត់ស្លឹកឈើចេញ** “a Triceratops could have used its strong beak to strip off leaves” and **ធ្មេញ Triceratops មួយ នឹងអាចកំទេចមិនត្រឹមតែស្លឹកបន្លែនោះទេ ប៉ុន្តែសូម្បីរបស់ស្វិតនិងមើមក៏អាចបានដែរ** “a Triceratops’ teeth would have been able to crush not only leaves but even tough branches and roots”.",
    "To say something could not have happened, negate the ability: **Layla មិនអាចធ្វើឃាតគេតែម្នាក់ឯងនោះទេ** “Layla could not have carried out this murder alone”, with **មិនអាច … នោះទេ** framing the verb and **តែម្នាក់ឯង** “alone”.",
    "A hypothetical judgement is reported the same way: **… ដែលនិយាយថាការលុបចោលការបោះឆ្នោតប្រកួតប្រជែងគឺវាប្រឆាំងនឹងរដ្ឋធម្មនុញ្ញ** “which said that cancelling the runoff would have been against the constitution”. A warning about a possible result pairs an instruction with **អាច … បាន**: **បើកយឺតៗ។ អ្នកអាចមានគ្រោះថ្នាក់បាន** “drive slowly; you might have an accident”."
   ],
   "ex": [
    [
     "ប្រសិន​បើ​ពួក​សម្ព័ន្ធ​មិត្ត​បាន​បរាជ័យមែននោះ ប្រទេស​អាឡឺម៉ង់​ប្រហែល​ជាអាចបានយកឈ្នះចក្រភពអង់គ្លេស ដូចដែលខ្លួនបានយកឈ្នះអឺរ៉ុបដែរ។",
     "prasen bae puok sampoan mit ban borachey maen nuh … prohael chea ach ban yok chhneah … — Had the Allies failed, Germany probably would have been able to conquer Britain as it had the rest of Europe."
    ],
    [
     "សត្វដាយណូស័រ ត្រាយស៊ើរ៉ាថប អាចប្រើចំពុះដ៏រឹងមាំរបស់វាកាត់ស្លឹកឈើចេញ មុននឹងវាស៊ីដើមឈើ។",
     "sat dinosaur Triceratops ach prae champuh da rung moam robos vea … — A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ],
    [
     "ធ្មេញTriceratopsមួយ នឹងអាចកំទេចមិនត្រឹមតែស្លឹកបន្លែនោះទេប៉ុន្តែសូម្បីរបស់ស្វិតនិងមើមក៏អាចបានដែរ។",
     "thmenh Triceratops muoy nung ach kamtech … — A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "Layla មិនអាចធ្វើឃាតគេតែម្នាក់ឯងនោះទេ។",
     "Layla min ach thveu kheat ke tae mneak aeng nuh te — Layla couldn't have carried this murder alone."
    ],
    [
     "ការនេះ គឺវាផ្ទុយនឹងរបាយការណ៍មុនៗ ដែលនិយាយថាការលុបចោលការបោះឆ្នោតប្រកួតប្រជែងគឺវាប្រឆាំងនឹងរដ្ឋធម្មនុញ្ញ​។",
     "ka nih keu vea phtuy nung … reat thoammanunh — This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution."
    ],
    [
     "បើក​យឺត​ៗ​។ អ្នក​អាច​មាន​គ្រោះថ្នាក់​បាន​។",
     "baek yeut yeut. neak ach mean krouh thnak ban — Drive slowly. You might have an accident."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “if” (the formal conditional conjunction used for unreal conditions).",
     [
      "ប្រសិនបើ"
     ]
    ],
    [
     "Say in Khmer: Had the Allies failed, Germany would probably have been able to conquer Britain as it had the rest of Europe.",
     [
      "ប្រសិន​បើ​ពួក​សម្ព័ន្ធ​មិត្ត​បាន​បរាជ័យមែននោះ ប្រទេស​អាឡឺម៉ង់​ប្រហែល​ជាអាចបានយកឈ្នះចក្រភពអង់គ្លេស ដូចដែលខ្លួនបានយកឈ្នះអឺរ៉ុបដែរ។"
     ]
    ],
    [
     "Say in Khmer: Layla could not have carried out this murder alone.",
     [
      "Layla មិនអាចធ្វើឃាតគេតែម្នាក់ឯងនោះទេ។",
      "Layla មិនអាចធ្វើសម្លាប់គេតែម្នាក់ឯងនោះទេ។"
     ]
    ],
    [
     "Say in Khmer: “would have been able to” (future marker + ability verb).",
     [
      "នឹងអាច"
     ]
    ],
    [
     "Say in Khmer: “would probably have been able to” (hedge + ability + បាន).",
     [
      "ប្រហែលជាអាចបាន"
     ]
    ],
    [
     "Say in Khmer: Drive slowly. You might have an accident.",
     [
      "បើក​យឺត​ៗ​។ អ្នក​អាច​មាន​គ្រោះថ្នាក់​បាន​។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ប្រសិនបើអ្នកមានលុយច្រើន If you had a lot of money",
   "lines": [
    [
     "A",
     "ប្រសិនបើអ្នកមានលុយច្រើន អ្នកនឹងធ្វើអ្វី?",
     "prasen bae neak mean luy chraeun neak nung thveu avei? — If you had a lot of money, what would you do?"
    ],
    [
     "B",
     "ខ្ញុំប្រហែលជាទៅសិក្សានៅបរទេស។",
     "khnhom prohael chea tov seksa nov borotes. — I would probably go and study abroad."
    ],
    [
     "A",
     "ប្រសិនបើខ្ញុំជាអ្នក ខ្ញុំនឹងទិញផ្ទះមួយ។",
     "prasen bae khnhom chea neak khnhom nung tinh phteah muoy. — If I were you, I would buy a house."
    ],
    [
     "B",
     "ប៉ុន្តែអ្នកមិនអាចធ្វើវាតែម្នាក់ឯងនោះទេ។",
     "pontae neak min ach thveu vea tae mneak aeng nuh te. — But you could not do it alone."
    ],
    [
     "A",
     "អញ្ចឹង ខ្ញុំត្រូវការជំនួយពីអ្នក។",
     "anhcheung khnhom trov ka chumnuoy pi neak. — Then I would need your help."
    ],
    [
     "B",
     "សាកមើលក៏បានដែរ ។",
     "sak meul kor ban dae — It's worth a try."
    ]
   ],
   "qs": [
    {
     "q": "What would B probably do with a lot of money?",
     "a": [
      "study abroad"
     ]
    },
    {
     "q": "What would A buy?",
     "a": [
      "a house"
     ]
    },
    {
     "q": "Why does B doubt A's plan?",
     "a": [
      "A could not do it alone"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ធ្វើឱ្យ, នាំឱ្យមាន, ដោយសារ: cause and effect across sentences",
  "goal": "Link causes and effects across clauses and sentences with causative verbs (ធ្វើឱ្យ, នាំឱ្យមាន, បង្ក), cause phrases (ដោយសារ) and the result opener ហេតុដូច្នេះហើយ.",
  "can": [
   "Make something happen with ធ្វើឱ្យ + noun + state",
   "Say one thing leads to another with នាំឱ្យមាន and បង្កឡើង",
   "Name a cause with ដោយសារ + noun and open a result sentence with ហេតុដូច្នេះហើយ"
  ],
  "words": [
   [
    "ធ្វើឱ្យ",
    "to make, cause (something to be)",
    "v",
    "thveu aoy"
   ],
   [
    "នាំឱ្យមាន",
    "to lead to (there being)",
    "v",
    "noam aoy mean"
   ],
   [
    "បង្ក",
    "to cause, bring about",
    "v",
    "bɑɑbɑngkɑɑ"
   ],
   [
    "ដោយសារ",
    "because of, owing to",
    "prep",
    "daoy saa"
   ],
   [
    "កង្វះ",
    "lack, shortage",
    "n",
    "kɑɑngvah"
   ],
   [
    "ថវិកា",
    "budget, funds",
    "n",
    "thaʼvikaa"
   ],
   [
    "ពន្យារពេល",
    "to postpone, delay",
    "v",
    "ponyea pel"
   ],
   [
    "លទ្ធផល",
    "result",
    "n",
    "latthĕəʼphɑɑl"
   ],
   [
    "ផលវិបាក",
    "consequences",
    "n",
    "phal vibak"
   ],
   [
    "ហេតុដូច្នេះហើយ",
    "for this reason, thus",
    "phrase",
    "haet douchneh haey"
   ],
   [
    "ការផ្លាស់ប្តូរ",
    "change",
    "n",
    "ka phlas bdo"
   ],
   [
    "ទាក់ទាញ",
    "to attract",
    "v",
    "teak tanh"
   ],
   [
    "បែកបាក់",
    "to split, break apart; rift",
    "v",
    "baek bak"
   ],
   [
    "ធ្ងន់ធ្ងរ",
    "serious, severe",
    "adj",
    "thngŭən thngɔɔ"
   ],
   [
    "ឧប្បត្តិហេតុ",
    "incident",
    "n",
    "ʼupbat haet"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences: ធ្វើឱ្យ, នាំឱ្យមាន, ដោយសារ and ហេតុដូច្នេះហើយ",
   "summary": "A cause acts through a causative verb: កង់បានធ្វើឲ្យពិភពលោកទាំងមូលមានការផ្លាស់ប្តូរយ៉ាងខ្លាំង “the wheel has made the whole world change enormously”.",
   "body": [
    "The commonest causative is **ធ្វើឱ្យ** (also spelt **ធ្វើឲ្យ**) “make, cause”: the cause is the subject, the thing affected follows **ឱ្យ**, then comes its new state. **កង់បានធ្វើឲ្យពិភពលោកទាំងមូលមានការផ្លាស់ប្តូរយ៉ាងខ្លាំង** “the wheel has made the whole world change enormously”; **ការនេះធ្វើឱ្យកែវពង្រីកដែលមានតម្លៃថោកពិបាកប្រើ** “this makes cheap zoom lenses hard to use”.",
    "**នាំឱ្យមាន** “lead to (there being)” introduces a resulting situation as a noun: **អាកប្បកិរិយានេះច្រើនតែនាំឱ្យមានការបែកបាក់គ្នារវាងអ្នកដឹកនាំនិងសមាជិកក្រុមដទៃទៀត** “this behaviour often leads to rifts between the leaders and the rest of the team”. The attested chain **… ក៏វានាំឱ្យមានឧប្បត្តិហេតុ … ដែលនាំឱ្យមានការបង្កើត …** “also leads to more incidents, which leads to the invention of …” shows how one result becomes the next cause.",
    "A cause is named with **ដោយសារ** + noun, which you know from **ដោយសារតែ** + clause: **ផែនការ … ត្រូវបានពន្យារពេល ដោយសារកង្វះថវិកា** “the plans were delayed owing to a lack of funds”; **ការតវ៉ាបែបហឹង្សាខ្លះៗកើតឡើងដោយសារការបរាជ័យក្នុងការរៀបចំបោះឆ្នោត** “the sometimes-violent protests arose because of the failure to hold elections”. **នេះ គឺដោយសារតែ …** “this is because …” opens an explanation of the previous sentence.",
    "A result can open the next sentence: **ហេតុដូច្នេះហើយ បានជា …** “for this reason, …”, and consequences are **ផលវិបាក**: **ជាងនេះទៀតនោះ ការខកខានមិនបានធ្វើបែបនេះ មានផលវិបាកយ៉ាងធ្ងន់ធ្ងរដូចជា៖ …** “moreover, failure to do so has serious consequences such as …”. The verb **បង្ក** “cause” appears in **បង្កឡើងដោយ** “caused by”, learned with deduction."
   ],
   "ex": [
    [
     "កង់បានធ្វើឲ្យពិភពលោកទាំងមូលមានការផ្លាស់ប្តូរ​យ៉ាងខ្លាំង។ ការផ្លាស់ប្តូរដ៏ធំដែលវានាំមកឲ្យពួកយើងគឺ មធ្យោបាយធ្វើដំណើរដ៏ងាយស្រួលនិងរហ័សបំផុត។",
     "kong ban thveu aoy piphop lok teang mul mean ka phlas bdo yang khlang … — The wheel has changed the world in incredible ways. The biggest thing that the wheel has done for us is given us much easier and faster transportation."
    ],
    [
     "អាកប្បកិរិយានេះច្រើនតែនាំឱ្យ​មានការ​បែក​បាក់​គ្នា​​រវាងអ្នកដឹកនាំនិងសមាជិក​​ក្រុមដទៃទៀត។",
     "akappakeriya nih chraeun tae noam aoy mean ka baek bak knea … — This behavior oftentimes results in rifts between the leaders and the rest of the team."
    ],
    [
     "ផែនការសម្រាប់ការបញ្ជូនចាក់វ៉ាក់សាំងទៅតំបន់ ដែលរងផលប៉ះពាល់​ជា​ប្រវត្តិ​សាស្ត្រ​នៅឆ្នាំ​នេះត្រូវបានពន្យារពេល ដោយសារកង្វះថវិកា និងការ​ពុំសូវ​ផ្តល់អាទិភាព​លើ​ជំងឺ​នេះ បើប្រៀបធៀបនឹងជំងឺដទៃទៀត។",
     "phaenka … trov ban ponyea pel daoy sa kangveah thavika … — Plans for vaccines to be delivered to the historically most affected areas this year were delayed due to lack of funds and low prioritisation relative to other diseases."
    ],
    [
     "នេះ គឺ​ដោយសារ​តែ​ចរន្ត​អគ្គិសនី​ហូរ​ចូល​ទៅ​ក្នុង​ឌូយ​ជា​ទីតាំង ដែល​ផ្នែក​លោហៈ​នៃ​អំពូល អាច​ធ្វើ​ឱ្យ​អ្នក ឆក់​ចរន្ត​អគ្គិសនី​យ៉ាង​ធ្ងន់ធ្ងរ ប្រសិន​បើ​អ្នក​ប៉ះ​ផ្នែក​ខាង​ក្នុង​ឌូយ ឬ​មូលដ្ឋាន​លោហៈ​របស់​អំពូល នៅ​ខណៈ​ពេល​ដែល​វា​នៅ​តែ​មាន​នៅ​ក្នុង​ឌូយ។",
     "nih keu daoy sa tae … — This is because electricity flowing into the socket where the metallic part of bulb sits can give you a severe electric shock if you touch the inside of the socket or the metal base of the bulb while it is still partly in the socket."
    ],
    [
     "ការតវ៉ាបែបហឹង្សាខ្លះៗកើតឡើងដោយសារការបរាជ័យក្នុង​ការ​រៀប​ចំបោះឆ្នោត ដែល​គ្រោងធ្វើតាំងពីឆ្នាំ 2011មកនោះ។",
     "ka tavea baep hengsa khlah khlah kaet laeng daoy sa ka borachey … — The sometimes-violent protests were triggered by failure to hold elections, some due since 2011."
    ],
    [
     "ជាងនេះ​ទៀតនោះ ការ​ខកខាន​មិន​បាន​ធ្វើ​បែប​នេះ​ មាន​ផលវិបាកយ៉ាងធ្ងន់ធ្ងរដូចជា៖ ភាព​រំខាន​ដល់​ការ​លូតលាស់​ធំធាត់​ កង្វះ​អាហារូបត្ថម្ភ​ និង​ចុងក្រោយ អាច​ដល់​ស្លាប់​បាត់​បង់ជីវិត​។",
     "cheang nih tiet nuh … mean phal vibak yang thngon thngo … — Moreover, failure to do so has serious consequences: growth depression, malnutrition, and ultimately death."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “to make / cause (something to be …)” (the causative verb with ឱ្យ).",
     [
      "ធ្វើឱ្យ",
      "ធ្វើឲ្យ"
     ]
    ],
    [
     "Say in Khmer: “to lead to (there being …)”.",
     [
      "នាំឱ្យមាន"
     ]
    ],
    [
     "Say in Khmer: “because of / owing to” (one word placed before a noun, without តែ).",
     [
      "ដោយសារ"
     ]
    ],
    [
     "Say in Khmer: “for this reason” (the phrase that opens a result sentence).",
     [
      "ហេតុដូច្នេះហើយ"
     ]
    ],
    [
     "Say in Khmer: “consequences”.",
     [
      "ផលវិបាក"
     ]
    ],
    [
     "Say in Khmer: The wheel has changed the whole world enormously. The biggest change it brought us is the easiest and fastest means of travel.",
     [
      "កង់បានធ្វើឲ្យពិភពលោកទាំងមូលមានការផ្លាស់ប្តូរ​យ៉ាងខ្លាំង។ ការផ្លាស់ប្តូរដ៏ធំដែលវានាំមកឲ្យពួកយើងគឺ មធ្យោបាយធ្វើដំណើរដ៏ងាយស្រួលនិងរហ័សបំផុត។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ហេតុអ្វីបានជាផែនការត្រូវបានពន្យារពេល? Why was the plan delayed?",
   "lines": [
    [
     "A",
     "ហេតុអ្វីបានជាផែនការត្រូវបានពន្យារពេល?",
     "haet avei ban chea phaenka trov ban ponyea pel? — Why was the plan postponed?"
    ],
    [
     "B",
     "ដោយសារកង្វះថវិកា។",
     "daoy sa kangveah thavika. — Because of a lack of funds."
    ],
    [
     "A",
     "ការនេះនាំឱ្យមានបញ្ហាអ្វីខ្លះ?",
     "ka nih noam aoy mean panha avei khlah? — What problems does this lead to?"
    ],
    [
     "B",
     "វាធ្វើឱ្យការងារយឺត ហើយនាំឱ្យមានការបែកបាក់គ្នាក្នុងក្រុម។",
     "vea thveu aoy ka ngea yeut haey noam aoy mean ka baek bak knea knong krom. — It makes the work slow and leads to rifts in the team."
    ],
    [
     "A",
     "ហេតុដូច្នេះហើយ យើងត្រូវការដំណោះស្រាយឲ្យបានឆាប់។",
     "haet douchneh haey yeung trov ka damnoh sray aoy ban chhap. — For this reason we need a solution quickly."
    ],
    [
     "B",
     "ខ្ញុំយល់ស្រប។ ផលវិបាកអាចនឹងធ្ងន់ធ្ងរ។",
     "khnhom yol srop. phal vibak ach nung thngon thngo. — I agree. The consequences may be serious."
    ]
   ],
   "qs": [
    {
     "q": "Why was the plan postponed?",
     "a": [
      "a lack of funds",
      "no budget"
     ]
    },
    {
     "q": "What two effects does B name?",
     "a": [
      "slow work and rifts in the team"
     ]
    },
    {
     "q": "What does A say they need?",
     "a": [
      "a solution quickly",
      "a solution"
     ]
    }
   ]
  },
  "text": {
   "title": "កង់ The wheel",
   "kind": "Article",
   "paras": [
    [
     "កង់បានធ្វើឲ្យពិភពលោកទាំងមូលមានការផ្លាស់ប្តូរ​យ៉ាងខ្លាំង។ ការផ្លាស់ប្តូរដ៏ធំដែលវានាំមកឲ្យពួកយើងគឺ មធ្យោបាយធ្វើដំណើរដ៏ងាយស្រួលនិងរហ័សបំផុត។",
     "kong ban thveu aoy piphop lok teang mul mean ka phlas bdo yang khlang … — The wheel has changed the world in incredible ways. The biggest thing that the wheel has done for us is given us much easier and faster transportation."
    ],
    [
     "នេះបានក្លាយជាទម្លាប់ធម្មតាប៉ុន្តែដែកបានបំផ្លាញដោយវាជ្រេសស៊ីកង់ឈើរបស់រទេះ។",
     "nih ban klay chea tumloap thoammada pontae daek ban bamphlanh … — This became common practice, but the iron caused more wear on the wooden wheels of the wagons."
    ],
    [
     "នៅទីបំផុត កង់ឈើត្រូវបាន​ជំនួសដោយកង់ដែក។ នៅឆ្នាំ 1767 ផ្លូវដែកពេញលេញដំបូងគេ ត្រូវបានដាក់​ឲ្យ​ដំណើរ​ការ​។",
     "nov ti bamphot kong chheu trov ban chumnuos daoy kong daek … — Eventually, wooden wheels were replaced by iron wheels. In 1767, the first full-iron rails were introduced."
    ]
   ],
   "qs": [
    {
     "q": "What is the biggest thing the wheel has given us?",
     "a": [
      "easier and faster transport",
      "transport"
     ]
    },
    {
     "q": "What did the iron cause?",
     "a": [
      "more wear on the wooden wheels"
     ]
    },
    {
     "q": "What replaced wooden wheels in the end?",
     "a": [
      "iron wheels"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "មានតែ … ប៉ុណ្ណោះ, សូម្បីតែ, អ្វីដែល: emphasis and focus",
  "goal": "Put the spotlight on one part of a sentence with ជាអ្នក …, មានតែ … ប៉ុណ្ណោះ, សូម្បីតែ … ក៏, ទាល់តែសោះ and the cleft head អ្វីដែល.",
  "can": [
   "Focus on the doer with ជាអ្នក + verb and on a thing with គឺ / នេះគឺជាអ្វីដែល …",
   "Restrict with មានតែ … (តែ)ប៉ុណ្ណោះ and តែមួយគត់",
   "Intensify with សូម្បីតែ … ក៏ … ដែរ and ទាល់តែសោះ"
  ],
  "words": [
   [
    "មានតែ",
    "only, there is only",
    "adv",
    "mean tae"
   ],
   [
    "ប៉ុណ្ណោះ",
    "only, just that (final)",
    "particle",
    "ponnɑh"
   ],
   [
    "សូម្បីតែ",
    "even",
    "adv",
    "sombei tae"
   ],
   [
    "ទាល់តែសោះ",
    "(not) at all",
    "phrase",
    "toal tae sas"
   ],
   [
    "តែម្តង",
    "completely, outright",
    "adv",
    "tae mdong"
   ],
   [
    "អ្វីដែល",
    "what, that which",
    "pron",
    "avei dael"
   ],
   [
    "ជាអ្នក",
    "to be the one who",
    "phrase",
    "chea neak"
   ],
   [
    "ពិតជា",
    "really, truly",
    "adv",
    "pɨt ciə"
   ],
   [
    "ទាំងស្រុង",
    "entirely, totally",
    "adv",
    "teang srong"
   ],
   [
    "តែមួយគត់",
    "the only one",
    "adj",
    "tae muoy kot"
   ],
   [
    "ជានិច្ច",
    "always, at all times",
    "adv",
    "jie nɨch"
   ],
   [
    "ផ្ទាល់",
    "itself, in person, directly",
    "adv",
    "phtŏəl"
   ],
   [
    "ដ៏",
    "emphatic adjective linker",
    "particle",
    "dɑɑ"
   ],
   [
    "ទាំងមូល",
    "whole, entire",
    "adj",
    "tĕəng muul"
   ],
   [
    "ជម្រើស",
    "option, choice",
    "n",
    "cɔɔcumrəəh"
   ],
   [
    "ចងចាំ",
    "to remember, keep in mind",
    "v",
    "cɑɑng cam"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: ជាអ្នក, មានតែ … ប៉ុណ្ណោះ, សូម្បីតែ … ក៏ and clefts with អ្វីដែល",
   "summary": "The doer is spotlighted with ជាអ្នក: តើឯងជាអ្នកទិញម្ហូប? “is it you who will buy the food?”; a restriction closes with ប៉ុណ្ណោះ: មានតែ 34 ដុំតែប៉ុណ្ណោះ “only 34 pieces”.",
   "body": [
    "To single out who does something, say that the person **is the one who** does it: **តើឯងជាអ្នកទិញម្ហូប?** “is it you who will buy the food?” — **ជាអ្នក** + verb. A thing is singled out with **គឺ** before it, as in **គឺសម្រាប់ភ្ញៀវទេសចរណ៍** “it is for tourists” and **ពាក្យសំងាត់ គឺ « មុយរាល »** “the password is ‘Muiriel’”.",
    "A cleft puts the focus first and the rest in a relative clause headed by **អ្វីដែល** “what, that which”: **នេះគឺជាអ្វីដែលអ្នកត្រូវចងចាំជានិច្ច** “this is what you always need to keep in mind”; **ប្រហែលជាប្រភេទទេសចរណ៍ដែលសាមញ្ញបំផុត គឺជាអ្វីដែលមនុស្សភាគច្រើនភ្ជាប់ជាមួយការធ្វើដំណើរ** “perhaps the most common type of tourism is what most people associate with travel”.",
    "Restriction uses **មានតែ … (តែ)ប៉ុណ្ណោះ** “only …, no more”: **ក្នុងចំណោមអាចម៍ផ្កាយប្រមាណ 24000 ដុំ … មានតែ 34 ដុំតែប៉ុណ្ណោះដែលត្រូវបានបញ្ជាក់ …** “out of about 24,000 meteorites, only 34 have been verified …”, and **… អាចជាជម្រើសតែមួយគត់របស់អ្នក** “may be your only option” with **តែមួយគត់** “the only one”.",
    "Intensifying emphasis: **សូម្បីតែ … ក៏ …** “even … also”: **សូម្បីតែនៅក្នុងទីក្រុងនានា ក៏ពុំមាន “តំបន់គ្រោះថ្នាក់” ដែរ** “even in the towns there are no rough areas”. A negative is strengthened with **ទាល់តែសោះ** “at all” or **ទាំងស្រុង** “entirely”: **វាមិនងាយស្រួលទេ ក្នុងការស្វែងរកទាល់តែសោះ** “it is not easy to find at all”; **… វានៅដាច់ពីគ្នាទាំងស្រុង** “it is a total isolation”. **ដ៏** before an adjective gives it weight: **មធ្យោបាយធ្វើដំណើរដ៏ងាយស្រួលនិងរហ័សបំផុត** “the easiest and fastest means of travel”."
   ],
   "ex": [
    [
     "តើឯងជាអ្នកទិញម្ហូប ?",
     "tae eng chea neak tinh mhoup? — Is it you who'll buy the food?"
    ],
    [
     "នេះគឺជាអ្វីដែលអ្នកត្រូវចងចាំជានិច្ច​ដើម្បីជៀសវាងពីការខកចិត្ត ​ឬប្រហែលសូម្បីតែមិន​ចូលចិត្តពី​របៀប​អ្នក​នៅក្នុង​តំបន់​ធ្វើ​រឿងរ៉ាវ​នានា។",
     "nih keu chea avei dael neak trov chong cham chea nich … — This is something you always need to keep in mind, to avoid disappointment or perhaps even distaste over local ways to do things."
    ],
    [
     "ក្នុងចំណោមអាចម៍ផ្កាយប្រមាណ 24000 ដុំដែលបានធ្លាក់មកផែនដី មានតែ 34 ដុំតែប៉ុណ្ណោះដែលត្រូវបានបញ្ជាក់ថាមានប្រភពមកពីភពអង្គារ។",
     "knong chamnaom … mean tae 34 dom tae ponnoh dael … — Out of the approximately 24,000 known meteorites to have fallen to Earth, only about 34 have been verified to be martian in origin."
    ],
    [
     "នៅក្នុងប្រទេស ហ្គ្រីនឡែន ជាទូទៅ​ឧក្រិដ្ឋកម្ម និងអំពើមិន​គប្បី​ចំពោះជនបរទេសសឹងតែគ្មានឡើយ​។ សូម្បីតែនៅក្នុង​ទីក្រុងនានា ក៏ពុំមាន \"តំបន់គ្រោះថ្នាក់\" ដែរ។",
     "… sombei tae nov knong tikrong nana kor pum mean … dae — Crime, and ill-will toward foreigners in general, is virtually unknown in Greenland. Even in the towns, there are no \"rough areas.\""
    ],
    [
     "តាមការពិត វាមិនងាយស្រួលទេ ក្នុងការស្វែងរកទាល់តែសោះ ទោះ​បី​ជា​អ្នក​ណាម្នាក់ដឹងថា វាមានក៏ដោយ។ នៅពេល​ទៅ​ខាង​ក្នុងល្អាង វានៅ​ដាច់​ពី​គ្នា​ទាំង​ស្រុង។",
     "tam ka pit vea min ngeay sruol te knong ka svaeng rok toal tae sas … teang srong — In fact, it is not easy to find at all even if one knew it existed. Once inside the cave, it is a total isolation."
    ],
    [
     "នៅតំបន់ដាច់ស្រយាលដោយគ្មានសេវាទូរស័ព្ទដៃគ្របដណ្តប់ ទូរស័ព្ទប្រើប្រព័ន្ធផ្កាយរណបអាចជាជម្រើសតែមួយគត់របស់អ្នក។",
     "… ach chea chomreus tae muoy kot robos neak — In remote locations, without cell phone coverage, a satellite phone may be your only option."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “only, just that” (the particle that closes a restriction after មានតែ …).",
     [
      "ប៉ុណ្ណោះ",
      "តែប៉ុណ្ណោះ"
     ]
    ],
    [
     "Say in Khmer: “even” (the word that opens an emphatic “even …” phrase).",
     [
      "សូម្បីតែ"
     ]
    ],
    [
     "Ask in Khmer: Is it you who will buy the food?",
     [
      "តើឯងជាអ្នកទិញម្ហូប ?"
     ]
    ],
    [
     "Say in Khmer: “the only one”.",
     [
      "តែមួយគត់"
     ]
    ],
    [
     "Say in Khmer: “(not) … at all” (the phrase that strengthens a negative).",
     [
      "ទាល់តែសោះ"
     ]
    ],
    [
     "Say in Khmer: “what / that which” (the head of a cleft sentence).",
     [
      "អ្វីដែល"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "អ្នកណាទិញម្ហូប? Who is buying the food?",
   "lines": [
    [
     "A",
     "តើឯងជាអ្នកទិញម្ហូប ?",
     "tae eng chea neak tinh mhoup? — Is it you who'll buy the food?"
    ],
    [
     "B",
     "បាទ។ មានតែខ្ញុំប៉ុណ្ណោះដែលមានលុយ។",
     "bat. mean tae khnhom ponnoh dael mean luy. — Yes. I am the only one who has money."
    ],
    [
     "A",
     "សូម្បីតែថមក៏អត់មានលុយដែរ?",
     "sombei tae Tom kor at mean luy dae? — Even Tom has no money?"
    ],
    [
     "B",
     "គាត់អត់មានលុយទាល់តែសោះ។",
     "koat at mean luy toal tae sas. — He has no money at all."
    ],
    [
     "A",
     "នេះគឺជាអ្វីដែលខ្ញុំខ្លាច។",
     "nih keu chea avei dael khnhom khlach. — This is what I was afraid of."
    ],
    [
     "B",
     "កុំបារម្ភ។ នេះជាបញ្ហាតែមួយគត់។",
     "kom barom. nih chea panha tae muoy kot. — Do not worry. This is the only problem."
    ]
   ],
   "qs": [
    {
     "q": "Who is the only one with money?",
     "a": [
      "B"
     ]
    },
    {
     "q": "How much money does Tom have?",
     "a": [
      "none at all",
      "none"
     ]
    },
    {
     "q": "What does B say about the problem?",
     "a": [
      "it is the only one",
      "the only problem"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "កើនឡើង, យ៉ាងហោចណាស់, ក្នុងចំណោម: describing data and trends",
  "goal": "Report figures, proportions and changes precisely: increases and declines, approximations, minimums and “x out of y”.",
  "can": [
   "Describe a change over a period with ក្នុងរយៈពេល … កន្លងមក and បានកើនឡើង / បានចុះខ្សោយ",
   "Qualify a figure with ប្រហែលជា, ប្រមាណ, ស្ទើរតែ and យ៉ាងហោចណាស់",
   "Relate a part to a whole with ក្នុងចំណោម … មានតែ … ប៉ុណ្ណោះ and compare scores with ច្រើនជាង and តាមពីក្រោយ"
  ],
  "words": [
   [
    "កើនឡើង",
    "to increase, rise",
    "v",
    "kaənlaəng"
   ],
   [
    "ចុះខ្សោយ",
    "to weaken, decline",
    "v",
    "chuh khsaoy"
   ],
   [
    "តួលេខ",
    "figure, number",
    "n",
    "tuo lek"
   ],
   [
    "ប្រមាណ",
    "approximately",
    "adv",
    "prɑɑmaan"
   ],
   [
    "ស្ទើរតែ",
    "almost, nearly",
    "adv",
    "stəə tae"
   ],
   [
    "ក្នុងចំណោម",
    "among, out of",
    "prep",
    "knong chamnaom"
   ],
   [
    "យ៉ាងហោចណាស់",
    "at least",
    "adv",
    "yang haoch nas"
   ],
   [
    "សរុប",
    "total, in total",
    "adj",
    "saʼrop"
   ],
   [
    "ស្មើ",
    "equal",
    "adj",
    "smaə"
   ],
   [
    "កម្រាស់",
    "thickness",
    "n",
    "kamras"
   ],
   [
    "កន្លងមក",
    "past, elapsed (of a period)",
    "adv",
    "kɑɑkɑnlɔɔng mɔɔk"
   ],
   [
    "យ៉ាងគំហុក",
    "sharply, exponentially",
    "adv",
    "yang kumhok"
   ],
   [
    "ចំណាត់ថ្នាក់",
    "ranking, place",
    "n",
    "chamnat thnak"
   ],
   [
    "ម្ភៃ",
    "twenty",
    "num",
    "mpʰey"
   ],
   [
    "រយៈពេល",
    "period of time",
    "n",
    "royeak pel"
   ],
   [
    "តាមពីក្រោយ",
    "behind, trailing",
    "prep",
    "tam pi kraoy"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends: កើនឡើង, ចុះខ្សោយ, ប្រមាណ, ស្ទើរតែ, យ៉ាងហោចណាស់ and ក្នុងចំណោម",
   "summary": "A trend names its period, subject and direction: ក្នុងរយៈពេល 20 ឆ្នាំកន្លងមកចំនួននៃជម្រើស … បានកើនឡើងយ៉ាងគំហុក “in the past 20 years the number of options … has grown exponentially”.",
   "body": [
    "A change over time opens with the period, **ក្នុងរយៈពេល … កន្លងមក** “in the past …”, names the quantity with **ចំនួននៃ …** “the number of …”, and ends with the direction and its degree: **បានកើនឡើងយ៉ាងគំហុក** “has grown exponentially”. A decline is **ចុះខ្សោយ** “weaken”, followed by **ទៅជា** and the new state: **ហ្វឺលីស្ហឺ … បានចុះខ្សោយទៅជាព្យុះស៊ីក្លូនត្រូពិច** “Felicia weakened to a tropical depression”.",
    "Figures are hedged with **ប្រហែលជា** or **ប្រមាណ** “approximately” before the number: **សំបករបស់វាមានកម្រាស់ប្រហែលជា 70 គីឡូម៉ែត្រនៅផ្នែកជិត និង 100 គីឡូម៉ែត្រនៅផ្នែកឆ្ងាយ** “its crust is about 70 km thick on the near side and 100 km on the far side”; **ស្ទើរតែ** “almost” gives a multiple: **ស្ទើរតែបួនដងនៃ …** “almost four times that of …”. A floor is **យ៉ាងហោចណាស់** “at least”: **មានមនុស្សស្លាប់យ៉ាងហោចណាស់ 15 នាក់ ដែលតួលេខនេះត្រូវបានគេរំពឹងថានឹងមានការកើនឡើង** “at least 15 people died, a figure expected to rise”.",
    "A part is related to its whole with **ក្នុងចំណោម** “among, out of”: **ក្នុងចំណោមអាចម៍ផ្កាយប្រមាណ 24000 ដុំ … មានតែ 34 ដុំតែប៉ុណ្ណោះ** “of about 24,000 meteorites, only 34”; **អ្នកជិះស្គីសរុបចំនួន ៤៥នាក់ ក្នុងចំណោម ១១៧នាក់** “45 skiers in total out of 117”, with **សរុបចំនួន** “a total of” before the figure and the classifier **នាក់** after it.",
    "Scores and rankings use comparison words: **Hamlin មានពិន្ទុតាមពីក្រោយម្ភៃពិន្ទូ ប៉ុន្តែមានប្រាំពិន្ទុច្រើនជាង Bowyer** “Hamlin is twenty points behind, but five ahead of Bowyer”; **… មានចំណាត់ថ្នាក់ទីប្រាំនិងទីប្រាំមួយរៀងគ្នា ដោយមានពិន្ទុ 2,220 និង 2,207** “are fifth and sixth respectively with 2,220 and 2,207 points”. Equality is **ស្មើទៅនឹង**: **… នឹងមានចំនួនស្មើទៅនឹងអតិថិជនរបស់ AOL** “will equal the number of AOL’s customers”."
   ],
   "ex": [
    [
     "ក្នុងរយៈពេល 20 ឆ្នាំកន្លងមកចំនួននៃជម្រើសបែបកុមារមេត្រីនៅ Uptown Charlotte បាន​កើនឡើងយ៉ាង​គំហុក​។",
     "knong royeak pel 20 chhnam kanlong mok chamnuon nei … ban kaen laeng yang kumhok — In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially."
    ],
    [
     "មានមនុស្សស្លាប់យ៉ាងហោចណាស់ 15 នាក់ ​ដែលតួលេខ​នេះ​ត្រូវ​បាន​គេ​រំពឹង​ថា​នឹង​មាន​ការ​កើន​ឡើង​។",
     "mean mnus slap yang haoch nas 15 neak dael tuo lek nih … — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "ក្នុងចំណោមអាចម៍ផ្កាយប្រមាណ 24000 ដុំដែលបានធ្លាក់មកផែនដី មានតែ 34 ដុំតែប៉ុណ្ណោះដែលត្រូវបានបញ្ជាក់ថាមានប្រភពមកពីភពអង្គារ។",
     "knong chamnaom … praman 24000 dom … mean tae 34 dom tae ponnoh … — Out of the approximately 24,000 known meteorites to have fallen to Earth, only about 34 have been verified to be martian in origin."
    ],
    [
     "នៅ​ក្នុង​ជុំ​ទីបី Hamlin មាន​ពិន្ទុ​តាម​ពីក្រោយ​ម្ភៃ​ពិន្ទូ​ ប៉ុន្តែ​មាន​ប្រាំ​ពិន្ទុ​ច្រើន​ជាង​ Bowyer។ Kahne និង Truex, Jr. មាន​ចំណាត់​ថ្នាក់​ទី​ប្រាំ​និង​ទី​ប្រាំមួយរៀង​គ្នា​ ដោយ​មាន​ពិន្ទុ​ 2,220 និង 2,207។",
     "nov knong chum ti bei Hamlin mean pintu tam pi kraoy mphei pintu pontae mean pram pintu chraeun cheang Bowyer … — In third, Hamlin is twenty points behind, but five ahead of Bowyer. Kahne and Truex, Jr. are fifth and sixth respectively with 2,220 and 2,207 points."
    ],
    [
     "សំបករបស់វាមានកម្រាស់ប្រហែលជា 70 គីឡូម៉ែត្រនៅផ្នែកជិត និង 100គីឡូម៉ែត្រនៅផ្នែកឆ្ងាយ។",
     "sambok robos vea mean kamras prohael chea 70 kilomaet … — The crust is about 70 km thick on the near side and 100 km thick on the far side."
    ],
    [
     "ហ្វឺលីស្ហឺ (Felicia) ដែលធ្លាប់ជាព្យុះប្រភេទទី 4 ក្នុងខ្នាតព្យុះសាហ្វឺ- ស៊ីមសុន (Saffir-Simpson) បានចុះខ្សោយទៅជាព្យុះស៊ីក្លូនត្រូពិចមុនពេលរលាយបាត់រូបរាងនៅថ្ងៃអង្គារ។",
     "Felicia … ban chuh khsaoy tov chea pyuh cyclone tropic … — Felicia, once a Category 4 storm on the Saffir-Simpson Hurricane Scale, weakened to a tropical depression before dissipating Tuesday."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “has increased sharply / exponentially” (verb phrase with បាន and the degree adverb).",
     [
      "បានកើនឡើងយ៉ាងគំហុក"
     ]
    ],
    [
     "Say in Khmer: “at least” (the phrase placed before a number).",
     [
      "យ៉ាងហោចណាស់"
     ]
    ],
    [
     "Say in Khmer: “among / out of” (the preposition that relates a part to its whole).",
     [
      "ក្នុងចំណោម"
     ]
    ],
    [
     "Say in Khmer: “almost / nearly” (before a number or multiple).",
     [
      "ស្ទើរតែ"
     ]
    ],
    [
     "Say in Khmer: “approximately” (the formal one-word hedge before a number, not ប្រហែលជា).",
     [
      "ប្រមាណ"
     ]
    ],
    [
     "Say in Khmer: “over the past 20 years” (the period phrase that opens a trend sentence).",
     [
      "ក្នុងរយៈពេល 20 ឆ្នាំកន្លងមក"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ចំនួនសិស្សបានកើនឡើង Student numbers have risen",
   "lines": [
    [
     "A",
     "តើចំនួនសិស្សបានកើនឡើងឬទេ?",
     "tae chamnuon ses ban kaen laeng reu te? — Has the number of students increased?"
    ],
    [
     "B",
     "បាទ។ ក្នុងរយៈពេល 20 ឆ្នាំកន្លងមក ចំនួនសិស្សបានកើនឡើងយ៉ាងគំហុក។",
     "bat. knong royeak pel 20 chhnam kanlong mok chamnuon ses ban kaen laeng yang kumhok. — Yes. Over the past 20 years the number of students has grown exponentially."
    ],
    [
     "A",
     "ប៉ុន្មាននាក់?",
     "ponman neak? — How many?"
    ],
    [
     "B",
     "ប្រមាណ 500 នាក់ ស្ទើរតែពីរដងនៃឆ្នាំមុន។",
     "praman 500 neak sdeu tae pi dong nei chhnam mun. — About 500, almost twice last year’s figure."
    ],
    [
     "A",
     "ហើយក្នុងចំណោមពួកគេ មានស្ត្រីប៉ុន្មាននាក់?",
     "haey knong chamnaom puok ke mean srei ponman neak? — And among them, how many are women?"
    ],
    [
     "B",
     "យ៉ាងហោចណាស់ 200 នាក់។ តួលេខនេះត្រូវបានគេរំពឹងថានឹងកើនឡើង។",
     "yang haoch nas 200 neak. tuo lek nih trov ban ke rumpeung tha nung kaen laeng. — At least 200. This figure is expected to rise."
    ]
   ],
   "qs": [
    {
     "q": "Over what period have student numbers grown?",
     "a": [
      "the past 20 years",
      "20 years"
     ]
    },
    {
     "q": "How many students are there now, approximately?",
     "a": [
      "about 500",
      "500"
     ]
    },
    {
     "q": "How many of them are women at least?",
     "a": [
      "200",
      "at least 200"
     ]
    }
   ]
  },
  "text": {
   "title": "អានពិន្ទុ Reading the scores",
   "kind": "Article",
   "paras": [
    [
     "នៅ​ក្នុង​ជុំ​ទីបី Hamlin មាន​ពិន្ទុ​តាម​ពីក្រោយ​ម្ភៃ​ពិន្ទូ​ ប៉ុន្តែ​មាន​ប្រាំ​ពិន្ទុ​ច្រើន​ជាង​ Bowyer។ Kahne និង Truex, Jr. មាន​ចំណាត់​ថ្នាក់​ទី​ប្រាំ​និង​ទី​ប្រាំមួយរៀង​គ្នា​ ដោយ​មាន​ពិន្ទុ​ 2,220 និង 2,207។",
     "nov knong chum ti bei Hamlin mean pintu tam pi kraoy mphei pintu … — In third, Hamlin is twenty points behind, but five ahead of Bowyer. Kahne and Truex, Jr. are fifth and sixth respectively with 2,220 and 2,207 points."
    ],
    [
     "Nadal ដណ្តើមបានពិន្ទុសុទ្ធចំនួន 88% នៅក្នុងការប្រកួត ដែលឈ្នះ​ 76 ពិន្ទុ ក្នុង​ការចេញសេវាដំបូង។",
     "Nadal dandaeum ban pintu sot chamnuon 88% nov knong ka prokuot … — Nadal bagged 88% net points in the match winning 76 points in the first serve."
    ],
    [
     "អ្នកជិះស្គីចំនួនបួននាក់ក្នុងក្រុមអង្គុយផ្នែកនារី បានបរាជ័យក្នុងការបញ្ចប់ការជិះស្គីរបស់ពួកគេ ហើយអ្នកជិះស្គីសរុបចំនួន ៤៥នាក់ ក្នុងចំណោម ១១៧នាក់ នៅក្នុងក្រុម ចាយអ៊ិន ស្លាឡុម (Giant Slalom) បានបរាជ័យក្នុងការទទួលបានចំណាត់ថ្នាក់ពីការប្រគួត។",
     "neak chih ski chamnuon buon neak … sarop chamnuon 45 neak knong chamnaom 117 neak … — Four skiers in the women's sitting group failed to finish their runs, and 45 of the 117 total skiers in the Giant Slalom failed to rank in the race."
    ]
   ],
   "qs": [
    {
     "q": "How many points is Hamlin behind?",
     "a": [
      "twenty",
      "20"
     ]
    },
    {
     "q": "What share of net points did Nadal take?",
     "a": [
      "88%",
      "88 percent"
     ]
    },
    {
     "q": "How many of the 117 skiers failed to rank?",
     "a": [
      "45"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe in a short paragraph how a number you know has changed (students, visitors, prices, members): name the period, the direction of the change, an approximate figure, a minimum and one part-to-whole relation.",
   "sub": "A good answer opens with ក្នុងរយៈពេល … កន្លងមក, uses បានកើនឡើង or បានចុះខ្សោយ with a degree, hedges a figure with ប្រមាណ or ប្រហែលជា, gives a floor with យ៉ាងហោចណាស់ and relates a part to the whole with ក្នុងចំណោម.",
   "use": [
    "កើនឡើង",
    "ក្នុងចំណោម",
    "ស្ទើរតែ"
   ],
   "model": [
    "ក្នុងរយៈពេល 20 ឆ្នាំកន្លងមក ចំនួនសិស្សនៅសាលាយើងបានកើនឡើងយ៉ាងគំហុក។ ឥឡូវនេះ មានសិស្សប្រមាណ 500 នាក់ ស្ទើរតែពីរដងនៃឆ្នាំមុន។ ក្នុងចំណោមពួកគេ មានស្ត្រីយ៉ាងហោចណាស់ 200 នាក់។ តួលេខនេះត្រូវបានគេរំពឹងថានឹងមានការកើនឡើង។",
    "Names the period, the direction and degree of change, an approximate total, a minimum and a part-to-whole relation, and closes with the expected further rise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "ខណៈដែល, បន្ទាប់ពី … នោះ, ជាកន្លែងដែល: complex subordination",
  "goal": "Build long sentences with several subordinate clauses: time, place, concession and manner clauses attached to one main clause.",
  "can": [
   "Set a time or background clause with បន្ទាប់ពី … នោះ, ខណៈដែល and នៅពេលដែល",
   "Expand a place with ជាកន្លែងដែល … and a sequence with ហើយក្រោយមកទៀត",
   "Add manner and result with ដោយ + verb and close with ផងដែរ"
  ],
  "words": [
   [
    "ខណៈដែល",
    "while, whereas",
    "conj",
    "khanak dael"
   ],
   [
    "ខណៈពេលដែល",
    "while, at the time when",
    "conj",
    "khanak pel dael"
   ],
   [
    "បន្ទាប់ពី",
    "after",
    "conj",
    "banteap pi"
   ],
   [
    "ជាកន្លែងដែល",
    "where, the place in which",
    "conj",
    "chea kanlaeng dael"
   ],
   [
    "ក្រោយមកទៀត",
    "later on",
    "adv",
    "kraoy mok tiet"
   ],
   [
    "កាលពី",
    "back in, at (a past time)",
    "prep",
    "kaal pii"
   ],
   [
    "ដោយទទួលបាន",
    "thereby receiving",
    "phrase",
    "daoy totuol ban"
   ],
   [
    "នៅឯ",
    "at (a place)",
    "prep",
    "nov ae"
   ],
   [
    "ដែលជា",
    "which is",
    "phrase",
    "dael chea"
   ],
   [
    "ផងដែរ",
    "as well, also",
    "adv",
    "phong dae"
   ],
   [
    "ចំពេល",
    "just at the time",
    "n",
    "cham pel"
   ],
   [
    "សេចក្តីថ្លែងការ",
    "statement, declaration",
    "n",
    "sechkdei thlaeng ka"
   ],
   [
    "ចែកចាយ",
    "to distribute, deliver",
    "v",
    "chaek chay"
   ],
   [
    "សាកលវិទ្យាល័យ",
    "university",
    "n",
    "saakɑlvɨttyiəlay"
   ],
   [
    "សិក្សា",
    "to study",
    "v",
    "səksaa"
   ],
   [
    "ប្រវត្តិសាស្ត្រ",
    "history",
    "n",
    "prɑvŏəttesaah"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: ខណៈដែល, បន្ទាប់ពី … នោះ, ជាកន្លែងដែល and ដោយ + verb",
   "summary": "A long sentence stacks clauses before and after the main verb: បន្ទាប់ពីវាបានបង្ហាញយ៉ាងច្បាស់ថា … នោះ មានការប្រជុំមួយបានធ្វើឡើង … “after it became apparent that …, a meeting was held …”.",
   "body": [
    "A background clause can be placed first and closed with **នោះ**, which marks where the subordinate clause ends: **បន្ទាប់ពីវាបានបង្ហាញយ៉ាងច្បាស់ថា ក្រុមគ្រួសារជាច្រើនកំពុងស្វែងរកជំនួយផ្នែកច្បាប់ ដើម្បីប្រយុទ្ធប្រឆាំងនឹងការបណ្តេញចេញនោះ មានការប្រជុំមួយបានធ្វើឡើង …** “after it became apparent that many families were seeking legal help to fight the evictions, a meeting was held …”. Inside it, **ថា** introduces the content and **ដើម្បី** a purpose.",
    "Simultaneity or contrast is **ខណៈដែល** / **ខណៈពេលដែល** “while, whereas”: **… ប៉ុន្តែការបារម្ភខ្លះនៅតែមាន ខណៈដែលពួកវានៅតែអាចបកប្រែខុសទាំងស្រុងនៅឡើយ** “but some care is due, as they may still get it completely wrong”; **ខណៈពេលដែលម្ហូបភាគច្រើនរបស់ពួកគេ គឺយើងមានភាពស៊ាំជាមួយ ប្រជាជនរ៉ូម៉ាំង ពិតជាមាន …** “while most of their food would be familiar to us, the Romans did have …”. The attested **នៅពេលដែល** “when” attaches a time clause at the end: **… នៅសប្តាហ៏បន្ទាប់នៅពេលដែលក្រុម Springboks លេងឱ្យអូស្ត្រាលី** “next week, when the Springboks play Australia”.",
    "A place is expanded with **ជាកន្លែងដែល** “where”, and a sequence inside the clause continues with **ហើយក្រោយមកទៀត** “and later on”: **ប៉ុន្តែលោក ឆាល បានទៅសាកលវិទ្យាល័យនៅឯមហាវិទ្យាល័យទ្រីនីធី … ជាកន្លែងដែលគាត់បានសិក្សាផ្នែកមនុស្សសាស្ត្រ និងបុរាណវិទ្យា ហើយក្រោយមកទៀតផ្នែកប្រវត្តិសាស្ត្រ ដោយទទួលបានលទ្ធផល 2:2** “but Charles went to university at Trinity College, where he studied anthropology and archaeology, and later history, earning a 2:2”. The closing **ដោយ** + verb “thereby …” adds the outcome.",
    "Formal reports front the time and the actor, insert a parenthetical clause with **ដែល**, and only then give the main verb: **កាលពីល្ងាចថ្ងៃអាទិត្យនេះ ប្រធានាធិបតី … ក្នុងសេចក្តីថ្លែងការមួយដែលចែកចាយដោយលេខាធិការសារព័ត៍មាននោះ បានប្រាកាសថា …** “late on Sunday the president, in a statement delivered via the press secretary, announced that …”. A reason clause with **ដោយសារពួកគេបានដឹងថា …** “since they learned that …” can carry its own relative clause and close with **ផងដែរ** “as well”, as the tenants’ sentence shows."
   ],
   "ex": [
    [
     "បន្ទាប់ពីវាបានបង្ហាញយ៉ាងច្បាស់ថា ក្រុមគ្រួសារជាច្រើនកំពុងស្វែងរកជំនួយផ្នែកច្បាប់ ដើម្បី​ប្រយុទ្ធ​ប្រឆាំង​នឹង​ការបណ្តេញ​ចេញនោះ មានការប្រជុំមួយបានធ្វើឡើង​នៅថ្ងៃទី 20 ខែមីនា នៅ​ឯ​មជ្ឈមណ្ឌល​ច្បាប់​សហគមន៍ អេស្ត បេយ៍ (East Bay Community Law Center) សម្រាប់ជនរងគ្រោះនៃ​អំពើ​ឆបោកលើបញ្ហាលំនៅដ្ឋាន។",
     "banteap pi vea ban bangkhanh yang chbas tha … nuh mean ka prochum muoy ban thveu laeng … — After it became apparent that many families were seeking legal help to fight the evictions, a meeting was held on March 20 at the East Bay Community Law Center for the victims of the housing scam."
    ],
    [
     "ម៉ាស៊ីនបកប្រែមានការរីកចំរើនយ៉ាងខ្លាំង ហើយឥឡូវនេះ ជាធម្មតា វាផ្តល់នូវការបកប្រែលើសលោះឬខ្វះចន្លោះ (ហើយកម្រនឹងបកប្រែអ្វីដែលគ្មានន័យនោះទេ) ប៉ុន្តែការបារម្ភខ្លះនៅតែមាន ខណៈដែលពួកវានៅតែអាចបកប្រែខុសទាំងស្រុងនៅឡើយ។",
     "masin bokprae … khanak dael puok vea nov tae ach bokprae khos teang srong nov laey — The translation engines have improved dramatically, and now often give more or less correct translations (and more seldom gibberish), but some care is due, as they still may have gotten it all wrong."
    ],
    [
     "ខណៈពេលដែលម្ហូបភាគច្រើនរបស់ពួកគេ​គឺយើងមានភាពស៊ាំជាមួយ ប្រជាជនរ៉ូម៉ាំង (​Romans) ពិតជាមានចំណែកនៃប្រភេទម្ហូបអាហារសម្រាប់ពិធីជប់លៀងដែលចម្លែកនិងមិនធម្មតា រួមទាំងមានជ្រូកព្រៃ ក្ងោក ខ្យង និង​សត្វកណ្តុរមួយប្រភេទដែលគេហៅថាដ័រម៉ោស (dormouse)",
     "khanak pel dael mhoup pheak chraeun robos puok ke … pit chea mean … — While most of their food would be familiar to us, Romans did have their share of strange or unusual feast items, including wild boar, peacock, snails, and a type of rodent called a dormouse"
    ],
    [
     "ប៉ុន្តែលោក ឆាល (Charles) បានទៅសាកលវិទ្យាល័យនៅឯមហាវិទ្យាល័យទ្រីនីធី (Trinity College) មហាវិទ្យាល័យ ខេមប្រ៊ីជ (Cambridge) ជាកន្លែងដែលគាត់បានសិក្សាផ្នែកមនុស្សសាស្ត្រ និងបុរាណវិទ្យា ហើយក្រោយមកទៀតផ្នែកប្រវត្តិសាស្ត្រ ដោយទទួលបានលទ្ធផល 2:2 (សញ្ញាបត្រថ្នាក់ ទីពីរកម្រិតទាប)។",
     "pontae lok Charles ban tov sakol vityealay nov ae … chea kanlaeng dael koat ban seksa … haey kraoy mok tiet … daoy totuol ban … — However, Charles went to university at Trinity College, Cambridge where he studied Anthropology and Archaeology, and later History, earning a 2:2 (a lower second class degree)."
    ],
    [
     "កាលពីល្ងាចៅថ្ងៃអាទិត្យនេះ ប្រធានាធិបតីសហរដ្ឋអាមេរិក លោក ដូណាល់ ត្រាំ ក្នុងសេចក្តីថ្លែងការមួយដែលចែកចាយដោយលេខាធិការសារព័ត៌មាននោះ បានប្រាកាសថា កងទ័ពអាមេរិកនឹងមិនចាកចេញពីប្រទេសស៊ីរីឡើយ។",
     "kal pi lngeach thngai atit nih … knong sechkdei thlaeng ka muoy dael chaek chay daoy … ban prakas tha … — Late on Sunday, the United States President Donald Trump, in a statement delivered via the press secretary, announced US troops would be leaving Syria."
    ],
    [
     "ពួកអ្នកជួលផ្ទះនៅសួនឡគ់ដោន ហ្គាដិន (Lockwood Gardens) ជឿថាអាចនឹងមាន 40 គ្រួសារទៀត ឬច្រើនជាងនេះដែលប្រឈមនឹងការបណ្តេញចេញ ដោយសារពួកគេបានដឹងថា អាជ្ញាធរលំនៅដ្ឋានអូកឡិន (OHA) ក៏កំពុងតែស៊ើបអង្កេតលើទ្រព្យសម្បត្តិលំនៅដ្ឋានសាធារណៈផ្សេងទៀតនៅទីក្រុងអូកឡិន (Oakland) ផងដែរដែលអាចនឹងរកឃើញថាមានការបោកបន្លំលើការជួលផ្ទះ។",
     "puok neak chuol phteah … chuo tha ach nung mean … daoy sa puok ke ban deng tha … phong dae dael … — Tenants at Lockwood Gardens believe that there may be another 40 families or more to face eviction, since they learned that OHA police are also investigating other public housing properties in Oakland that may be caught up in the housing scam."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “while / whereas” (the formal clause opener with ដែល).",
     [
      "ខណៈដែល",
      "ខណៈពេលដែល"
     ]
    ],
    [
     "Say in Khmer: “after …” (the conjunction that opens a time clause closed by នោះ).",
     [
      "បន្ទាប់ពី"
     ]
    ],
    [
     "Say in Khmer: “where (the place in which) …” (the relative phrase that expands a place name).",
     [
      "ជាកន្លែងដែល"
     ]
    ],
    [
     "Say in Khmer: “and later on” (continuing a sequence inside a clause).",
     [
      "ហើយក្រោយមកទៀត"
     ]
    ],
    [
     "Say in Khmer: “as well / also” (the sentence-final adverb).",
     [
      "ផងដែរ"
     ]
    ],
    [
     "Say in Khmer: When the official arrived, the apartment exploded.",
     [
      "ផ្ទះល្វែងបានផ្ទុះឡើង នៅចំពេល​ដែល​មន្ត្រីបានមកដល់។"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "អ្នកបានសិក្សានៅឯណា? Where did you study?",
   "lines": [
    [
     "A",
     "អ្នកបានសិក្សានៅឯណា?",
     "neak ban seksa nov ae na? — Where did you study?"
    ],
    [
     "B",
     "ខ្ញុំបានទៅសាកលវិទ្យាល័យនៅឯទីក្រុងឡុងដ៍ ជាកន្លែងដែលខ្ញុំបានសិក្សាផ្នែកប្រវត្តិសាស្ត្រ។",
     "khnhom ban tov sakol vityealay nov ae tikrong London chea kanlaeng dael khnhom ban seksa phnaek pravoatte sas. — I went to university in London, where I studied history."
    ],
    [
     "A",
     "ហើយបន្ទាប់ពីនោះ?",
     "haey banteap pi nuh? — And after that?"
    ],
    [
     "B",
     "បន្ទាប់ពីខ្ញុំបានបញ្ចប់ការសិក្សានោះ ខ្ញុំបានធ្វើការនៅធនាគារ ហើយក្រោយមកទៀតនៅក្រុមហ៊ុនមួយ។",
     "banteap pi khnhom ban banhchop ka seksa nuh khnhom ban thveu ka nov thonakea haey kraoy mok tiet nov krom hun muoy. — After I finished my studies I worked at a bank, and later on at a company."
    ],
    [
     "A",
     "ខណៈដែលអ្នកធ្វើការ អ្នកបានរៀនភាសាបារាំងផងដែរឬ?",
     "khanak dael neak thveu ka neak ban rien phiasa barang phong dae reu? — While you were working, did you learn French as well?"
    ],
    [
     "B",
     "បាទ កាលពីឆ្នាំមុន ដោយទទួលបានលទ្ធផលល្អ។",
     "bat kal pi chhnam mun daoy totuol ban latthaphal laor. — Yes, last year, with a good result."
    ]
   ],
   "qs": [
    {
     "q": "What did B study in London?",
     "a": [
      "history"
     ]
    },
    {
     "q": "Where did B work first after university?",
     "a": [
      "at a bank",
      "a bank"
     ]
    },
    {
     "q": "When did B learn French?",
     "a": [
      "last year",
      "while working"
     ]
    }
   ]
  },
  "text": {
   "title": "មនុស្សបីនាក់ក្នុងព័ត៌មាន Three people in the news",
   "kind": "Article",
   "paras": [
    [
     "ប៉ុន្តែលោក ឆាល (Charles) បានទៅសាកលវិទ្យាល័យនៅឯមហាវិទ្យាល័យទ្រីនីធី (Trinity College) មហាវិទ្យាល័យ ខេមប្រ៊ីជ (Cambridge) ជាកន្លែងដែលគាត់បានសិក្សាផ្នែកមនុស្សសាស្ត្រ និងបុរាណវិទ្យា ហើយក្រោយមកទៀតផ្នែកប្រវត្តិសាស្ត្រ ដោយទទួលបានលទ្ធផល 2:2 (សញ្ញាបត្រថ្នាក់ ទីពីរកម្រិតទាប)។",
     "pontae lok Charles ban tov sakol vityealay nov ae … chea kanlaeng dael koat ban seksa … — However, Charles went to university at Trinity College, Cambridge where he studied Anthropology and Archaeology, and later History, earning a 2:2 (a lower second class degree)."
    ],
    [
     "លោក Cuomo អាយុ​ 53 ឆ្នាំ​ បាន​ចាប់ផ្ដើម​អាណត្តិ​ជា​អភិបាល​រដ្ឋ​​​របស់​គាត់​នៅ​ដើម​ឆ្នាំ​នេះ​ និង​បាន​ចុះ​ហត្ថលេខា​លើ​សេចក្តី​ព្រាង​ច្បាប់​មួយ​កាល​ពី​ខែ​មួយ​ ដើម្បី​ធ្វើឲ្យ​ការ​​​រៀបការ​ភេទ​ដូច​គ្នា​ទៅ​ជា​ស្រប​ច្បាប់​។",
     "lok Cuomo ayu 53 chhnam ban chap phdaem anat chea aphibal roat … ning ban chuh hatthalekha … kal pi khae mun … — Cuomo, 53, began his governorship earlier this year and signed a bill last month legalizing same-sex marriage."
    ],
    [
     "អ្នកគ្រប់គ្រងសហគមន៍ ខំមិនស៍ (Commons) លោក អាដាម ឃួរដិន (Adam Cuerden) បានសម្តែងការខកចិត្តចំពោះការលុបចោលផ្សេងៗ នៅពេលដែលលោកបាននិយាយទៅកាន់សារព៍ត៌មានវីគីញូស (Wikinews) កាលពីខែមុន។",
     "neak krup krong sahakum Commons lok Adam Cuerden ban samdaeng ka khok chet … nov pel dael lok ban niyeay tov kan … kal pi khae mun — Commons Administrator Adam Cuerden expressed his frustration over the deletions when he spoke to Wikinews last month."
    ]
   ],
   "qs": [
    {
     "q": "What did Charles study later on?",
     "a": [
      "history"
     ]
    },
    {
     "q": "What did Cuomo sign last month?",
     "a": [
      "a bill legalising same-sex marriage",
      "a bill"
     ]
    },
    {
     "q": "Whom did Adam Cuerden speak to?",
     "a": [
      "Wikinews"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ការនេះ, នោះមានន័យថា, ក្រៅពី … ទាំងនោះ: cohesion across sentences",
  "goal": "Tie sentences and paragraphs together by referring back to what was said, drawing out its meaning and marking what is added, excluded or parallel.",
  "can": [
   "Refer back to a whole previous statement with ការនេះ, នេះ and ទាំងនោះ",
   "Draw a consequence of meaning with នោះមានន័យថា and add a parallel with ស្របគ្នានោះ",
   "Mark what is added or excluded with ក្រៅពី …, ដទៃទៀត and ផ្សេងទៀត"
  ],
  "words": [
   [
    "ការនេះ",
    "this (matter), this fact",
    "pron",
    "ka nih"
   ],
   [
    "នោះមានន័យថា",
    "that means (that)",
    "phrase",
    "nuh mean ney tha"
   ],
   [
    "ក្រៅពី",
    "apart from, besides",
    "prep",
    "krawpii"
   ],
   [
    "ទាំងនោះ",
    "those (just mentioned)",
    "det",
    "teang nuh"
   ],
   [
    "ដទៃទៀត",
    "the other(s), the rest",
    "det",
    "dotei tiet"
   ],
   [
    "ផ្សេងទៀត",
    "other, further",
    "det",
    "phseeng tiət"
   ],
   [
    "ដូចដែល",
    "as, just as",
    "conj",
    "douch dael"
   ],
   [
    "ដូច្នោះ",
    "like that, in that way",
    "adv",
    "doucnɑh"
   ],
   [
    "ស្របគ្នានោះ",
    "along the same line",
    "phrase",
    "srop knea nuh"
   ],
   [
    "តាមការពិត",
    "in fact",
    "phrase",
    "taamkaapɨt"
   ],
   [
    "បែបនេះ",
    "like this, of this kind",
    "adv",
    "baep nih"
   ],
   [
    "ជាឧទាហរណ៍",
    "for example",
    "phrase",
    "chea utea harana"
   ],
   [
    "បណ្តា",
    "the various, the (plural)",
    "det",
    "bandar"
   ],
   [
    "ដដែល",
    "the same, still",
    "adv",
    "dɑɑdɑdael"
   ],
   [
    "រដ្ឋធានី",
    "capital city",
    "n",
    "rŏətthiənii"
   ],
   [
    "រួមមាន",
    "to include",
    "v",
    "ruom mean"
   ]
  ],
  "grammar": {
   "title": "Cohesion across sentences: ការនេះ, នោះមានន័យថា, ក្រៅពី … ទាំងនោះ, ដទៃទៀត and ស្របគ្នានោះ",
   "summary": "A whole previous statement is picked up as ការនេះ “this”: ការនេះ គឺវាផ្ទុយនឹងរបាយការណ៍មុនៗ “this contradicts earlier reports”.",
   "body": [
    "A sentence can refer back to the entire previous statement with **ការនេះ** “this (matter)” or bare **នេះ**: **ការនេះ គឺវាផ្ទុយនឹងរបាយការណ៏មុនៗ** “this contradicts earlier reports”; **នេះ គឺដោយសារតែ …** “this is because …”. A noun already introduced is picked up with **នេះ** or **នោះ**: **អេភៀ (Apia) គឹជារដ្ឋធានីនៃប្រទេសសាម៉ោវ។ ទីក្រុងនេះស្ថិតនៅលើកោះយូផូឡូ** “Apia is the capital of Samoa. The town is on the island of Upolu”.",
    "The meaning of what was just said is drawn out with **នោះមានន័យថា** “that means that”: **នោះមានន័យថា យើងអាចទាយទុកជាមុនដោយជោគជ័យនូវអ្វីដែលមនុស្សដទៃយល់ឃើញ …** “that means we are able to successfully predict what other humans perceive …”. A parallel point is added with **ស្របគ្នានោះ** “along the same line”: **ស្របគ្នានោះ មនុស្សប្រុសត្រូវបានតម្រូវឱ្យស្លៀកខោគ្របជិតលើជង្គង់** “along the same line, men are required to wear trousers covering the knees”.",
    "What has been listed is bundled as **ទាំងនោះ** “those” and set aside with **ក្រៅពី** “apart from”: **ដើម្បីសម្រេចផែនការនោះ ពួកគេត្រូវកម្ចាត់ចោលនូវមូលដ្ឋានទ័ព និងនាវា … ។ ក្រៅពីសកម្មភាពទាំងនោះ នាវាចម្បាំងរបស់ប្រទេសអ៊ីតាលីមិនត្រូវធ្វើសកម្មភាពអ្វីផ្សេងទៀតនោះទេ** “to achieve that plan they had to get rid of the bases and ships …; besides those actions, Italy’s battleships were not to do anything else”. **ផ្សេងទៀត** “other, further” and **ដទៃទៀត** “the rest” point to members not yet named: **កោះដទៃទៀតរួមមានកោះ Livingston និង Deception** “other islands include Livingston and Deception”.",
    "Comparison back to a known case uses **ដូចដែល** “just as” and **ដូច្នោះ** “like that”: **… ដូចដែលខ្លួនបានយកឈ្នះអឺរ៉ុបដែរ** “as it had (conquered) the rest of Europe”; **អ្នកក៏អាចធ្វើវាដូច្នោះដែរ** “you can also do it like that”. **តាមការពិត** “in fact” and **ជាឧទាហរណ៏** “for example” open a sentence that confirms or illustrates the one before: **ជាឧទាហរណ៏ ទម្រង់នៃការថតរូបភាពនៅនឹងទូទៅបំផុតនៅលើពិភពលោកគឹ 35mm** “for example, the most common still-image format in the world is 35 mm”."
   ],
   "ex": [
    [
     "ការនេះ គឺវាផ្ទុយនឹងរបាយការណ៍មុនៗ ដែលនិយាយថាការលុបចោលការបោះឆ្នោតប្រកួតប្រជែងគឺវាប្រឆាំងនឹងរដ្ឋធម្មនុញ្ញ​។",
     "ka nih keu vea phtuy nung robay karan mun mun … — This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution."
    ],
    [
     "នោះមានន័យថា យើងអាចទាយទុកជាមុនដោយជោគជ័យនូវអ្វីដែលមនុស្សដទៃយល់ឃើញ មានបំណង ជឿ ដឹង ឬចង់បានអ្វីមួយ។",
     "nuh mean ney tha yeung ach teay tuk chea mun daoy choukchey … — That means we are able to successfully predict what other humans perceive, intend, believe, know or desire."
    ],
    [
     "ដើម្បីសម្រេចផែនការនោះ ពួកគេ​ត្រូវ​កម្ចាត់​ចោល​នូវ​មូលដ្ឋាន​ទ័ព និង​នាវា​របស់​ចក្រភព​អង់គ្លេស​នៅក្នុង​ប្រទេសអេហ្ស៊ីប​។ ក្រៅពី​សកម្មភាព​ទាំង​នោះ នាវា​ចម្បាំង​របស់​ប្រទេស​អ៊ីតាលី​មិន​ត្រូវ​​ធ្វើសកម្មភាព​អ្វី​ផ្សេង​ទៀត​នោះ​ទេ​។",
     "daembei samrech phaenka nuh … krav pi sakammapheap teang nuh … — For that, they had to get rid of British bases and ships in Egypt. Besides those actions, Italy's battleships were not supposed to do anything else."
    ],
    [
     "ស្របគ្នានោះ មនុស្ស​ប្រុស​ត្រូវបានតម្រូវឱ្យស្លៀកខោគ្របជិតលើជង្គង់។",
     "srop knea nuh mnus pros trov ban tamrov aoy sliek khao … — Along the same line, men are required to wear trousers covering the knees."
    ],
    [
     "អេភៀ (Apia) គឺជារដ្ឋធានីនៃប្រទេសសាម៉ោវ (Samoa)។ ទីក្រុងនេះស្ថិតនៅលើកោះ​យូផូឡូ (Upolo) ហើយមានប្រជាជន​រស់នៅក្រោម 40000 នាក់។",
     "Apia keu chea roat theani nei prates Samoa. tikrong nih sthet nov lae koh Upolu … — Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "កោះដទៃទៀតរួមមានកោះ Livingston និង Deception ដែលជាកន្លែងដែលមានកំអែលភ្នំភ្លើងនៅតែសកម្មផ្តល់នូវទីជ្រកកោនធម្មជាតិដ៏អស្ចារ្យ។",
     "koh dotei tiet ruom mean koh Livingston ning Deception … — Others include Livingston Island, and Deception where the flooded caldera of a still-active volcano provides a spectacular natural harbour."
    ]
   ],
   "drills": [
    [
     "Say in Khmer: “this (the matter just stated)” (the two-word subject that refers back to a whole sentence).",
     [
      "ការនេះ"
     ]
    ],
    [
     "Say in Khmer: “that means (that) …”.",
     [
      "នោះមានន័យថា"
     ]
    ],
    [
     "Say in Khmer: “apart from those actions”.",
     [
      "ក្រៅពីសកម្មភាពទាំងនោះ"
     ]
    ],
    [
     "Say in Khmer: “along the same line” (the opener that adds a parallel point).",
     [
      "ស្របគ្នានោះ"
     ]
    ],
    [
     "Say in Khmer: “in fact” (the opener that confirms the previous sentence).",
     [
      "តាមការពិត"
     ]
    ],
    [
     "Say in Khmer: “for example”.",
     [
      "ជាឧទាហរណ៍"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ប្រទេសដែលគ្មានទីក្រុង A country without cities",
   "lines": [
    [
     "A",
     "ប្រទេសនេះមិនមានទីក្រុងទេ។",
     "prates nih min mean tikrong te. — This country has no cities."
    ],
    [
     "B",
     "នោះមានន័យថា វាមានតែកោះតូចៗប៉ុណ្ណោះ?",
     "nuh mean ney tha vea mean tae koh touch touch ponnoh? — That means it has only small islands?"
    ],
    [
     "A",
     "មែន។ ក្រៅពីកោះទាំងនោះ មានកោះដទៃទៀតដែលគ្មានមនុស្សរស់នៅ។",
     "maen. krav pi koh teang nuh mean koh dotei tiet dael kmean mnus ruos nov. — Yes. Apart from those islands there are others where nobody lives."
    ],
    [
     "B",
     "ការនេះគួរឱ្យចាប់អារម្មណ៍ណាស់។",
     "ka nih kuo aoy chap aramm nas. — This is very interesting."
    ],
    [
     "A",
     "តាមការពិត ភាសាក្នុងស្រុកគឺភាសាអង់គ្លេសផងដែរ។",
     "tam ka pit phiasa knong srok keu phiasa anglees phong dae. — In fact, the local language is English as well."
    ],
    [
     "B",
     "ស្របគ្នានោះ ប្រជាជនភាគច្រើនអាចនិយាយភាសាពីរ។",
     "srop knea nuh prachea chun pheak chraeun ach niyeay phiasa pi. — Along the same line, most people can speak two languages."
    ]
   ],
   "qs": [
    {
     "q": "What does the country have instead of cities?",
     "a": [
      "small islands",
      "islands"
     ]
    },
    {
     "q": "What is true of the other islands?",
     "a": [
      "nobody lives there",
      "uninhabited"
     ]
    },
    {
     "q": "What can most people do?",
     "a": [
      "speak two languages"
     ]
    }
   ]
  },
  "text": {
   "title": "កោះនិងរដ្ឋធានី Islands and capitals",
   "kind": "Article",
   "paras": [
    [
     "អេភៀ (Apia) គឺជារដ្ឋធានីនៃប្រទេសសាម៉ោវ (Samoa)។ ទីក្រុងនេះស្ថិតនៅលើកោះ​យូផូឡូ (Upolo) ហើយមានប្រជាជន​រស់នៅក្រោម 40000 នាក់។",
     "Apia keu chea roat theani nei prates Samoa. tikrong nih sthet nov lae koh Upolu haey mean pracheachun ruos nov kraom 40000 neak — Apia is the capital of Samoa. The town is on the island of Upolu and has a population of just under 40,000."
    ],
    [
     "បណ្តាកោះឃូក (Cook) មិនមានទីក្រុងទេ​ ប៉ុន្តែត្រូវបានផ្តុំដោយ​កោះ​ចំនួន 15 ផ្សេងៗគ្នា។ បណ្តាដែលសំខាន់​គឺរ៉ារ៉ូតុងហ្គា (Rarotonga) និងអាយទុតាគី (Aitutaki)។",
     "bandar koh Cook min mean tikrong te pontae trov ban phdom daoy koh chamnuon 15 phseng phseng knea. bandar dael samkhan keu Rarotonga ning Aitutaki — The Cook Islands do not have any cities but are composed of 15 different islands. The main ones are Rarotonga and Aitutaki."
    ],
    [
     "កោះដទៃទៀតរួមមានកោះ Livingston និង Deception ដែលជាកន្លែងដែលមានកំអែលភ្នំភ្លើងនៅតែសកម្មផ្តល់នូវទីជ្រកកោនធម្មជាតិដ៏អស្ចារ្យ។",
     "koh dotei tiet ruom mean koh Livingston ning Deception dael chea kanlaeng dael mean … — Others include Livingston Island, and Deception where the flooded caldera of a still-active volcano provides a spectacular natural harbour."
    ]
   ],
   "qs": [
    {
     "q": "On which island is Apia?",
     "a": [
      "Upolu"
     ]
    },
    {
     "q": "How many islands make up the Cook Islands?",
     "a": [
      "15",
      "fifteen"
     ]
    },
    {
     "q": "What does Deception Island provide?",
     "a": [
      "a natural harbour",
      "a spectacular natural harbour"
     ]
    }
   ]
  }
 }
]);
