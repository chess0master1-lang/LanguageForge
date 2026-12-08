import { advBlock } from './_adv.js';

// Amharic B1–C2 depth block: 16 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AM_4 = advBlock('am', 38, [
 {
  "level": "A1",
  "title": "Asking for things: ስጠኝ",
  "goal": "Ask someone to give you a thing, order food and say that you will pay.",
  "can": [
   "Say ቁጥሩን ስጠኝ (Give me the number)",
   "Mark “the” thing you want with -ን: ማንኪያውን",
   "Order with እፈልጋለሁ and finish with እከፍላለሁ (I’ll pay)"
  ],
  "words": [
   [
    "ስጠኝ",
    "give me (to a man)",
    "v",
    "sitegn"
   ],
   [
    "እባክህ",
    "please (to a man)",
    "phrase",
    "ʾəbakkəh"
   ],
   [
    "እፈልጋለሁ",
    "I want, I need",
    "v",
    "ifelgalehu"
   ],
   [
    "እወስዳለሁ",
    "I’ll take",
    "v",
    "iwesdalehu"
   ],
   [
    "እከፍላለሁ",
    "I’ll pay",
    "v",
    "ikeflalehu"
   ],
   [
    "ተመሣሣይ",
    "the same",
    "adj",
    "temesasay"
   ],
   [
    "መፍቻ",
    "key, opener",
    "n",
    "mefcha"
   ],
   [
    "ማንኪያውን",
    "the spoon (as object)",
    "n",
    "mankiyawin"
   ],
   [
    "ቁጥሩን",
    "the number (as object)",
    "n",
    "qutrun"
   ],
   [
    "ምግብ",
    "food",
    "n",
    "məgb"
   ],
   [
    "ምግብ ቤት",
    "restaurant",
    "n",
    "məgb bet"
   ],
   [
    "ፒዛ",
    "pizza",
    "n",
    "piza"
   ],
   [
    "ዝግጁ",
    "ready",
    "adj",
    "zəgəǧǧu"
   ],
   [
    "እሺ",
    "OK, all right",
    "phrase",
    "ishi"
   ]
  ],
  "grammar": {
   "title": "Give me the …: ስጠኝ and the ending -ን",
   "summary": "Name the thing first, then say ስጠኝ: ቁጥሩን ስጠኝ means “Give me the number.”",
   "body": [
    "**ስጠኝ** means “give me”. The last letter **-ኝ** is “me”. The thing you ask for comes first and the verb comes last: ቁጥሩን **ስጠኝ** (Give me the number).",
    "When you ask for one particular thing (“the spoon”, “the key”), the word ends in **-ን**: ማንኪያው**ን** ስጠኝ, መፍቻው**ን** ስጠኝ, መጽሃፉ**ን** ስጠኝ. Listen for this ending: it marks the thing that the action is done to.",
    "When you order “some” or “two” of something, there is no -ን: **ሁለት ፒዛ እፈልጋለሁ** (I need two pizzas). **ስጠኝ** speaks to one man you know well; put **እባክህ** (please, to a man) in front to soften it."
   ],
   "ex": [
    [
     "ቁጥሩን ስጠኝ።",
     "qutrun sitegn. — Give me the number."
    ],
    [
     "መፍቻውን ስጠኝ።",
     "mefchawin sitegn. — Give me the key."
    ],
    [
     "ማንኪያውን ስጠኝ።",
     "mankiyawin sitegn. — Give me the spoon."
    ],
    [
     "መጽሃፉን ስጠኝ።",
     "metshafun sitegn. — Give me the book."
    ],
    [
     "ሁለት ፒዛ እፈልጋለሁ",
     "hulet piza ifelgalehu — I need two pizzas."
    ],
    [
     "ተመሣሣይ እወስዳለሁ።",
     "temesasay iwesdalehu. — I'll have the same."
    ]
   ],
   "drills": [
    [
     "Say in Amharic to a man: “Give me the number.”",
     [
      "ቁጥሩን ስጠኝ።"
     ]
    ],
    [
     "Say in Amharic to a man: “Give me the key.”",
     [
      "መፍቻውን ስጠኝ።"
     ]
    ],
    [
     "Say in Amharic to a man: “Give me the spoon.”",
     [
      "ማንኪያውን ስጠኝ።"
     ]
    ],
    [
     "Say in Amharic: “I need two pizzas.”",
     [
      "ሁለት ፒዛ እፈልጋለሁ",
      "ሁለት ፒዛ እፈልጋለሁ።"
     ]
    ],
    [
     "Say in Amharic: “I’ll have the same.”",
     [
      "ተመሣሣይ እወስዳለሁ።"
     ]
    ],
    [
     "Say in Amharic: “I’ll pay.”",
     [
      "እከፍላለሁ።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "በምግብ ቤት",
   "lines": [
    [
     "A",
     "ምን ማዘዝ ትፈልጋለህ?",
     "min mazez tifelgaleh? — What would you like to order?"
    ],
    [
     "B",
     "አንድ ፒዛ እፈልጋለሁ።",
     "and piza ifelgalehu. — I want one pizza."
    ],
    [
     "C",
     "ተመሣሣይ እወስዳለሁ።",
     "temesasay iwesdalehu. — I'll have the same."
    ],
    [
     "A",
     "እሺ። ቡና ትፈልጋለህ?",
     "ishi. buna tifelgaleh? — OK. Do you want coffee?"
    ],
    [
     "B",
     "አዎ። እባክህ፣ ማንኪያውን ስጠኝ።",
     "awo. ibakih, mankiyawin sitegn. — Yes. Please give me the spoon."
    ],
    [
     "C",
     "በጣም ጥሩ ነው። ስንት ነው?",
     "betam tiru new. sint new? — It’s very good. How much is it?"
    ],
    [
     "B",
     "እከፍላለሁ።",
     "ikeflalehu. — I'll pay."
    ]
   ],
   "qs": [
    {
     "q": "What does speaker C order?",
     "a": [
      "The same",
      "A pizza too",
      "One pizza"
     ]
    },
    {
     "q": "What does B ask the waiter for?",
     "a": [
      "The spoon",
      "A spoon"
     ]
    },
    {
     "q": "Who will pay?",
     "a": [
      "B",
      "Speaker B"
     ]
    }
   ]
  },
  "text": {
   "title": "ምግብ ቤት",
   "kind": "Story",
   "paras": [
    [
     "ስሜ አሕመድ ነው። እኔ ተማሪ ነኝ። ዛሬ ምግብ ቤት ነኝ።",
     "sime ahmed new. ine temari negn. zare migib bet negn. — My name is Ahmad. I’m a student. Today I’m at a restaurant."
    ],
    [
     "አንድ ጓደኛ አለኝ። ስሙ ቶም ነው። ቶም ፒዛ ይፈልጋል። እኔ እንጀራ እፈልጋለሁ።",
     "and gwadegna alegn. simu tom new. tom piza yifelgal. ine injera ifelgalehu. — I have a friend. His name is Tom. Tom wants pizza. I want injera."
    ],
    [
     "ቡናው ዝግጁ ነው። ቶም ቡና ይጠጣል። እኔም ቡና እጠጣለሁ። ምግቡ በጣም ጥሩ ነው።",
     "bunaw zigju new. tom buna yitetal. inem buna itetalehu. migbu betam tiru new. — The coffee is ready. Tom drinks coffee. I drink coffee too. The food is very good."
    ]
   ],
   "qs": [
    {
     "q": "Where is Ahmad today?",
     "a": [
      "At a restaurant",
      "In a restaurant"
     ]
    },
    {
     "q": "What does Ahmad want to eat?",
     "a": [
      "Injera"
     ]
    },
    {
     "q": "What do both friends drink?",
     "a": [
      "Coffee"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You are in a restaurant with a friend. Write 5–6 short sentences: say where you are, what you want, what your friend wants, ask for one thing, and say who pays.",
   "sub": "A good answer uses እፈልጋለሁ for the order, a word with -ን before ስጠኝ, and እከፍላለሁ.",
   "use": [
    "እፈልጋለሁ",
    "ስጠኝ",
    "እከፍላለሁ"
   ],
   "model": [
    "ዛሬ ምግብ ቤት ነኝ። አንድ ጓደኛ አለኝ። እኔ አንድ ፒዛ እፈልጋለሁ። ቶም እንጀራ ይፈልጋል። እባክህ፣ ማንኪያውን ስጠኝ። ምግቡ በጣም ጥሩ ነው። እከፍላለሁ።",
    "The model orders without -ን (አንድ ፒዛ) but asks for one particular thing with it (ማንኪያውን)."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Was and had: ነበር, ነበርኩ, ነበረኝ",
  "goal": "Talk about how a day, a trip or your childhood was.",
  "can": [
   "Say ትናንት ሐሙስ ነበር (Yesterday was Thursday)",
   "Say መጥፎ ቀን ነበረኝ (I had a bad day)",
   "Describe what people used to do with a verb + ነበር"
  ],
  "words": [
   [
    "ነበር",
    "he/it was",
    "v",
    "neber"
   ],
   [
    "ነበርኩ",
    "I was",
    "v",
    "neberku"
   ],
   [
    "ነበሩ",
    "they were",
    "v",
    "neberu"
   ],
   [
    "ነበረኝ",
    "I had",
    "v",
    "neberegn"
   ],
   [
    "አልነበረም",
    "he/it was not",
    "v",
    "alneberem"
   ],
   [
    "ሐሙስ",
    "Thursday",
    "n",
    "ḥämus"
   ],
   [
    "ጤናማ",
    "healthy",
    "adj",
    "tenama"
   ],
   [
    "መጥፎ",
    "bad",
    "adj",
    "mäṭfo"
   ],
   [
    "አሪፍ",
    "cool, great",
    "adj",
    "arif"
   ],
   [
    "የማይረሳ",
    "unforgettable",
    "adj",
    "yemayresa"
   ],
   [
    "ግብዣ",
    "party, invitation",
    "n",
    "gəbža"
   ],
   [
    "ልደት",
    "birthday, birth",
    "n",
    "lədät"
   ],
   [
    "ሙዚቃ",
    "music",
    "n",
    "muziḳa"
   ],
   [
    "ባለፈው ሳምንት",
    "last week",
    "adv",
    "balefew samnit"
   ]
  ],
  "grammar": {
   "title": "Was, were and had: the ነበር family",
   "summary": "ነበር is the past of “to be”: ትናንት ሐሙስ ነበር means “Yesterday was Thursday.”",
   "body": [
    "**ነበር** is “he/it was” and stands at the end, where ነው stands in the present: ትናንት ሐሙስ **ነበር** (Yesterday was Thursday). “I was” is **ነበርኩ**: ጤናማ ልጅ **ነበርኩ** (I was a healthy child).",
    "“I had” adds **-ኝ**, just as አለኝ means “I have”: መጥፎ ቀን **ነበረኝ** (I had a bad day).",
    "“Was not” is **አልነበረም**, with the same አል- … -ም frame you know from other verbs: ቶም እየተዋጋ **አልነበረም** (Tom wasn’t fighting).",
    "A present-type verb followed by ነበር tells what people did regularly or for a long time: ሴቶቹ በቤት ውስጥ **ይሠሩ ነበር** (Women worked at home)."
   ],
   "ex": [
    [
     "ትናንት ሐሙስ ነበር።",
     "tinant hamus neber. — Yesterday was Thursday."
    ],
    [
     "ጤናማ ልጅ ነበርኩ።",
     "tenama lij neberku. — I was a healthy child."
    ],
    [
     "መጥፎ ቀን ነበረኝ",
     "metfo qen neberegn — I had a bad day."
    ],
    [
     "ዛሬ የማይረሳ ቀን ነበር።",
     "zare yemayresa qen neber. — Today was an unforgettable day."
    ],
    [
     "ሴቶቹ በቤት ውስጥ ይሠሩ ነበር።",
     "setochu bebet wist yiseru neber. — Women worked at home."
    ],
    [
     "ቶም እየተዋጋ አልነበረም።",
     "tom iyetewaga alneberem. — Tom wasn't fighting."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: “Yesterday was Thursday.”",
     [
      "ትናንት ሐሙስ ነበር።"
     ]
    ],
    [
     "Say in Amharic: “I was a healthy child.”",
     [
      "ጤናማ ልጅ ነበርኩ።"
     ]
    ],
    [
     "Say in Amharic: “I had a bad day.”",
     [
      "መጥፎ ቀን ነበረኝ",
      "መጥፎ ቀን ነበረኝ።"
     ]
    ],
    [
     "Say in Amharic: “Today was an unforgettable day.”",
     [
      "ዛሬ የማይረሳ ቀን ነበር።"
     ]
    ],
    [
     "Say in Amharic: “It was a cool day.”",
     [
      "አሪፍ ቀን ነበር",
      "አሪፍ ቀን ነበር።"
     ]
    ],
    [
     "Say in Amharic: “Tom wasn’t fighting.”",
     [
      "ቶም እየተዋጋ አልነበረም።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ግብዣው እንዴት ነበር?",
   "lines": [
    [
     "A",
     "ሰላም እንዴት ነህ",
     "selam indet neh — Hello, how are you?"
    ],
    [
     "B",
     "ደህና ነኝ። ትናንት ግብዣ ነበር።",
     "dehna negn. tinant gibzha neber. — I’m fine. There was a party yesterday."
    ],
    [
     "A",
     "የማን ልደት ነው",
     "yeman lidet new — Whose birthday is it?"
    ],
    [
     "B",
     "የቶም ልደት ነበር። አሪፍ ቀን ነበር።",
     "yetom lidet neber. arif qen neber. — It was Tom’s birthday. It was a cool day."
    ],
    [
     "A",
     "ሙዚቃ ነበር?",
     "muziqa neber? — Was there music?"
    ],
    [
     "B",
     "ሙዚቃውን መስማት ደስ አለን።",
     "muziqawin mesmat des alen. — We enjoyed listening to the music."
    ],
    [
     "A",
     "እኔ ግን ብዙ ሥራ ነበረኝ። መጥፎ ቀን ነበር።",
     "ine gin bizu sira neberegn. metfo qen neber. — But I had a lot of work. It was a bad day."
    ]
   ],
   "qs": [
    {
     "q": "Whose birthday was it?",
     "a": [
      "Tom’s",
      "Tom"
     ]
    },
    {
     "q": "How was the day for speaker B?",
     "a": [
      "Cool",
      "Great",
      "Good"
     ]
    },
    {
     "q": "Why was the day bad for speaker A?",
     "a": [
      "A had a lot of work",
      "Too much work",
      "Work"
     ]
    }
   ]
  },
  "text": {
   "title": "ለንደን ውስጥ",
   "kind": "Story",
   "paras": [
    [
     "ባለፈው ሳምንት ለንደን ውስጥ ነበርኩ። ሆቴሉ በጣም ጥሩ ነበር። ከባቡር ጣቢያ ሩቅ አልነበረም።",
     "balefew samnit lenden wist neberku. hotelu betam tiru neber. kebabur tabiya ruq alneberem. — Last week I was in London. The hotel was very good. It was not far from the railway station."
    ],
    [
     "ትናንት ሐሙስ ነበር። አየሩ ጥሩ አልነበረም። ዝናብ ነበር። መጥፎ ቀን ነበር።",
     "tinant hamus neber. ayeru tiru alneberem. zinab neber. metfo qen neber. — Yesterday was Thursday. The weather was not good. There was rain. It was a bad day."
    ],
    [
     "ማታ ግን ግብዣ ነበር። ብዙ ሰዎች ነበሩ። ሙዚቃውን መስማት ደስ አለን። የማይረሳ ቀን ነበር።",
     "mata gin gibzha neber. bizu sewoch neberu. muziqawin mesmat des alen. yemayresa qen neber. — But in the evening there was a party. There were many people. We enjoyed listening to the music. It was an unforgettable day."
    ]
   ],
   "qs": [
    {
     "q": "Where was the writer last week?",
     "a": [
      "In London",
      "London"
     ]
    },
    {
     "q": "Was the hotel far from the railway station?",
     "a": [
      "No",
      "No, it was not far"
     ]
    },
    {
     "q": "What was the weather like on Thursday?",
     "a": [
      "Rainy",
      "Not good",
      "It rained"
     ]
    },
    {
     "q": "What happened in the evening?",
     "a": [
      "There was a party",
      "A party"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 6–8 sentences to a friend about a party or a trip last week. Say when it was, who was there, what was good and what was bad, and how you feel today.",
   "sub": "A good answer uses ነበር for “was”, ነበሩ for several people, ነበረኝ for “I had” and one negative with አልነበረም.",
   "use": [
    "ባለፈው ሳምንት",
    "ግብዣ",
    "ነበረኝ"
   ],
   "model": [
    "ሰላም እንዴት ነህ? ባለፈው ሳምንት ግብዣ ነበር። የቶም ልደት ነበር። ብዙ ሰዎች ነበሩ። ምግቡ በጣም ጥሩ ነበር። ሙዚቃውን መስማት ደስ አለን። ሆቴሉ ግን ጥሩ አልነበረም። ትናንት ብዙ ሥራ ነበረኝ። ዛሬ ደህና ነኝ።",
    "The model moves through ነበር, ነበሩ, አልነበረም and ነበረኝ and ends in the present."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and polite requests: ጀምር, ይጀምሩ",
  "goal": "Ask a friend, a woman friend, several people or a person you respect to do something.",
  "can": [
   "Tell a friend ጀምር, ጨምር, ሂድ and tell a respected person ይጀምሩ, ይጨምሩ, ይሂዱ",
   "Choose the right “please”: እባክህ, እባክሽ, እባካችሁ or እባክዎን",
   "Ask a woman friend to call you a taxi: ታክሲ ጥሪልኝ"
  ],
  "words": [
   [
    "እባክሽ",
    "please (to a woman)",
    "phrase",
    "ibakish"
   ],
   [
    "እባካችሁ",
    "please (to several people)",
    "phrase",
    "ibakachhu"
   ],
   [
    "እባክዎን",
    "please (polite)",
    "phrase",
    "ibakwon"
   ],
   [
    "ጀምር",
    "start! (to a man)",
    "v",
    "jemir"
   ],
   [
    "ይጀምሩ",
    "please start (polite)",
    "v",
    "yijemru"
   ],
   [
    "ጨምር",
    "add!, increase! (to a man)",
    "v",
    "chemir"
   ],
   [
    "ይጨምሩ",
    "please add (polite)",
    "v",
    "yichemru"
   ],
   [
    "ሂድ",
    "go! (to a man)",
    "v",
    "hid"
   ],
   [
    "ይሂዱ",
    "please go (polite)",
    "v",
    "yihidu"
   ],
   [
    "ጥራ",
    "call! (to a man)",
    "v",
    "tira"
   ],
   [
    "ጥሪልኝ",
    "call … for me (to a woman)",
    "v",
    "tirilign"
   ],
   [
    "ታክሲ",
    "taxi",
    "n",
    "taksi"
   ],
   [
    "ድምፅ",
    "sound, volume, voice",
    "n",
    "dəmṣ́"
   ],
   [
    "ቀጠሮ",
    "appointment",
    "n",
    "qetero"
   ]
  ],
  "grammar": {
   "title": "Friendly and polite requests (ጀምር, ይጀምሩ)",
   "summary": "A friend hears the short form, a respected person hears ይ- … -ኡ: ወደ ካርታ ሂድ, but ወደ ሬዲዮ ይሂዱ.",
   "body": [
    "To one man you know well, use the short command: **ጨምር** (add, increase), **ጀምር** (start), **ሂድ** (go). Example: እባክህ ድምፅ **ጨምር** (please increase the volume).",
    "To one woman you know well, the command changes its ending: ጥራ (to a man) becomes **ጥሪ**. With **-ልኝ** (“for me”) that gives ታክሲ **ጥሪልኝ** (call me a taxi).",
    "To a person you respect, put **ይ-** in front and end in **-ኡ** (the last letter takes its “u” form): **ይጨምሩ**, **ይጀምሩ**, **ይሂዱ**. Compare ወደ ካርታ **ሂድ** (friend) with ወደ ሬዲዮ **ይሂዱ** (polite), and the street direction ወደ ግራ **ይዙሩ** (turn left). The example from the corpus spells ይሂዱ as ይህዱ; write ይሂዱ yourself.",
    "“Please” changes too: **እባክህ** for a man, **እባክሽ** for a woman, **እባካችሁ** for several people, **እባክዎን** or እባክዎ for politeness. Keep the two halves of the request in the same register: እባክዎን goes with ይጨምሩ, not with ጨምር."
   ],
   "ex": [
    [
     "እባክህ ድምፅ ጨምር",
     "ibakih dimts chemir — Please increase the volume. (to a man you know well)"
    ],
    [
     "አንድ ነገር ይጨምሩ",
     "and neger yichemru — Please add one thing. (polite)"
    ],
    [
     "ወደ ካርታ ሂድ",
     "wede karta hid — Go to the map. (to a man)"
    ],
    [
     "ወደ ሬዲዮ ይሂዱ",
     "wede rediyo yihidu — Please go to the radio. (polite)"
    ],
    [
     "ብርቄ ታክሲ ጥሪልኝ",
     "birqe taksi tirilign — Birqe, call me a taxi. (to a woman)"
    ],
    [
     "ወደፊት ይህዱና ወደ ግራ ይዙሩ።",
     "wedefit yihduna wede gira yizuru. — Go straight ahead and turn to the left. (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a man you know well: “Please increase the volume.”",
     [
      "እባክህ ድምፅ ጨምር"
     ]
    ],
    [
     "Say politely: “Add one thing.”",
     [
      "አንድ ነገር ይጨምሩ"
     ]
    ],
    [
     "Tell a man you know well: “Go to the map.”",
     [
      "ወደ ካርታ ሂድ"
     ]
    ],
    [
     "Say politely: “Go to the radio.”",
     [
      "ወደ ሬዲዮ ይሂዱ"
     ]
    ],
    [
     "Say “please” to one woman you know well.",
     [
      "እባክሽ"
     ]
    ],
    [
     "Say “please” to several people.",
     [
      "እባካችሁ"
     ]
    ]
   ],
   "mistake": [
    "እባክዎን ድምፅ ጨምር",
    "እባክህ ድምፅ ጨምር",
    "እባክዎን is polite but ጨምር is the short form for a friend; use እባክህ with ጨምር or እባክዎን with ይጨምሩ."
   ]
  },
  "dialogue": {
   "title": "ቀጠሮው ከማን ጋር ነው?",
   "lines": [
    [
     "A",
     "ጤና ይስጥልኝ! እባክዎን፣ ቁጭ ይበሉ።",
     "tena yistilign! ibakwon, quch yibelu. — Hello! Please sit down. (the receptionist, to an older visitor)"
    ],
    [
     "B",
     "ጤና ይስጥልኝ! ዛሬ ቀጠሮ አለኝ።",
     "tena yistilign! zare qetero alegn. — Hello! I have an appointment today."
    ],
    [
     "A",
     "ቀጠሮው ከማን ጋር ነው?",
     "qeterow keman gar new? — With whom is the appointment?"
    ],
    [
     "B",
     "ከሐኪም ጋር ነው። የት ነው?",
     "kehakim gar new. yet new? — It’s with a doctor. Where is it?"
    ],
    [
     "A",
     "ወደፊት ይህዱና ወደ ግራ ይዙሩ።",
     "wedefit yihduna wede gira yizuru. — Go straight ahead and turn to the left."
    ],
    [
     "B",
     "አመሰግናለሁ። እባክሽ፣ ታክሲ ጥሪልኝ።",
     "amesegnalehu. ibakish, taksi tirilign. — Thank you. Please call me a taxi. (to the young woman)"
    ],
    [
     "A",
     "እሺ። አበበ፣ እባክህ ታክሲ ጥራ።",
     "ishi. abebe, ibakih taksi tira. — OK. Abebe, please call a taxi. (to a colleague)"
    ]
   ],
   "qs": [
    {
     "q": "Who is the appointment with?",
     "a": [
      "A doctor",
      "The doctor"
     ]
    },
    {
     "q": "Which way must the visitor turn?",
     "a": [
      "Left",
      "To the left"
     ]
    },
    {
     "q": "Which “please” does the receptionist use to the visitor?",
     "a": [
      "እባክዎን",
      "The polite one"
     ]
    },
    {
     "q": "Who is asked to call the taxi in the end?",
     "a": [
      "Abebe",
      "The colleague"
     ]
    }
   ]
  },
  "text": {
   "title": "ሦስት መልዕክቶች",
   "kind": "Letter",
   "paras": [
    [
     "ሰላም አበበ። ዛሬ ስብሰባ አለኝ። እባክህ፣ ለእናቴ ኢሜይል ላክ። አሁን ቡና አፍላ።",
     "selam abebe. zare sibseba alegn. ibakih, leinate imeyil lak. ahun buna afla. — Hi Abebe. I have a meeting today. Please send an email to my mother. Make coffee now."
    ],
    [
     "ሰላም ብርቄ። ዛሬ ዝናብ ነው። እባክሽ፣ ታክሲ ጥሪልኝ። እቤት ቆዪ።",
     "selam birqe. zare zinab new. ibakish, taksi tirilign. ibet qoyi. — Hi Birqe. It’s raining today. Please call me a taxi. Stay home."
    ],
    [
     "ጤና ይስጥልኝ! ቀጠሮው ነገ ጠዋት ነው። እባክዎን፣ ወደ ቢሮ ይሂዱ። ከዚያ ወደ ግራ ይዙሩ።",
     "tena yistilign! qeterow nege tewat new. ibakwon, wede biro yihidu. keziya wede gira yizuru. — Hello! The appointment is tomorrow morning. Please go to the office. Then turn left."
    ]
   ],
   "qs": [
    {
     "q": "What should Abebe send, and to whom?",
     "a": [
      "An email to the writer’s mother",
      "An email to my mother"
     ]
    },
    {
     "q": "What should Birqe do after calling a taxi?",
     "a": [
      "Stay home",
      "Stay at home"
     ]
    },
    {
     "q": "Which message is polite: the first, the second or the third?",
     "a": [
      "The third",
      "Third"
     ]
    },
    {
     "q": "When is the appointment?",
     "a": [
      "Tomorrow morning"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write two short messages, 6–8 sentences in all. First ask a friend (a man) to do two things for you. Then tell an older visitor, politely, when the appointment is and where to go.",
   "sub": "A good answer keeps እባክህ with short commands in the first message and እባክዎን with ይ- commands in the second.",
   "use": [
    "ቀጠሮ",
    "ጥራ",
    "ይሂዱ"
   ],
   "model": [
    "ሰላም አበበ። ዛሬ ቀጠሮ አለኝ። እባክህ፣ ታክሲ ጥራ። ለእናቴ ኢሜይል ላክ። ጤና ይስጥልኝ! ቀጠሮው ነገ ጠዋት ነው። እባክዎን፣ ወደ ቢሮ ይሂዱ። ከዚያ ወደ ግራ ይዙሩ።",
    "The first four sentences speak to a friend; from ጤና ይስጥልኝ on, every form is polite."
   ]
  },
  "situations": [
   {
    "prompt": "A woman friend, Birqe, is sitting by the phone. You need a taxi. Ask her to call one for you.",
    "criteria": [
     "Uses እባክሽ or no “please”, not እባክህ",
     "Uses the form for a woman, ጥሪልኝ"
    ],
    "model": [
     "እባክሽ፣ ታክሲ ጥሪልኝ።",
     "ibakish, taksi tirilign. — Please call me a taxi. (to a woman)"
    ],
    "evidence": [
     "ብርቄ ታክሲ ጥሪልኝ",
     "birqe taksi tirilign — Birqe, call me a taxi."
    ]
   },
   {
    "prompt": "Your friend Abebe is next to the radio and you cannot hear it. Ask him to turn it up.",
    "criteria": [
     "Uses እባክህ, for a man you know well",
     "Uses the short command ጨምር, not ይጨምሩ"
    ],
    "model": [
     "እባክህ ድምፅ ጨምር",
     "ibakih dimts chemir — Please increase the volume."
    ],
    "evidence": [
     "እባክህ ድምፅ ጨምር",
     "ibakih dimts chemir — Please increase the volume."
    ]
   },
   {
    "prompt": "An older man you do not know stops you in the street and asks for a hotel. It is straight ahead and then on the left. Tell him how to go.",
    "criteria": [
     "Uses polite commands with ይ-",
     "Says “turn to the left” with ወደ ግራ ይዙሩ",
     "Does not use the short form ሂድ"
    ],
    "model": [
     "ወደፊት ይህዱና ወደ ግራ ይዙሩ።",
     "wedefit yihduna wede gira yizuru. — Go straight ahead and turn to the left."
    ],
    "evidence": [
     "ወደፊት ይህዱና ወደ ግራ ይዙሩ።",
     "wedefit yihduna wede gira yizuru. — Go straight ahead and turn to the left."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and informal advice: አለብህ or አለብዎት",
  "goal": "Tell a friend and a customer what they must do and what they can do, each in the right register.",
  "can": [
   "Say በስልክ ቦታ ማስያዝ አለብዎት to a customer and አለብህ to a friend",
   "Choose between ትችላለህ and ይችላሉ for “you can”",
   "Explain visa and booking rules politely with ያስፈልግዎታል and ያረጋግጡ"
  ],
  "words": [
   [
    "አለብህ",
    "you must (to a man, informal)",
    "v",
    "alebih"
   ],
   [
    "አለብዎት",
    "you must (polite)",
    "v",
    "alebwot"
   ],
   [
    "ትችላለህ",
    "you can (to a man, informal)",
    "v",
    "tichlaleh"
   ],
   [
    "ይችላሉ",
    "you can (polite); they can",
    "v",
    "yichlalu"
   ],
   [
    "ያስፈልግዎታል",
    "you need (polite)",
    "v",
    "yasfelgiwotal"
   ],
   [
    "ያረጋግጡ",
    "please check, make sure (polite)",
    "v",
    "yaregagtu"
   ],
   [
    "ባዶ",
    "empty",
    "adj",
    "bado"
   ],
   [
    "በስልክ",
    "by phone",
    "adv",
    "beslik"
   ],
   [
    "በቀጥታ",
    "directly",
    "adv",
    "beqetta"
   ],
   [
    "አየር መንገድ",
    "airline",
    "n",
    "ayer menged"
   ],
   [
    "ቪዛ",
    "visa",
    "n",
    "viza"
   ],
   [
    "ደብዳቤ",
    "letter",
    "n",
    "däbdabe"
   ],
   [
    "አስቀድመው",
    "in advance",
    "adv",
    "asqedmew"
   ],
   [
    "ማስረጃ",
    "evidence, proof",
    "n",
    "masräǧa"
   ],
   [
    "ተቋም",
    "institution",
    "n",
    "teqwam"
   ],
   [
    "መስፈርቶች",
    "requirements",
    "n",
    "mesfertoch"
   ]
  ],
  "grammar": {
   "title": "Must and can, informal and polite (አለብህ, አለብዎት; ትችላለህ, ይችላሉ)",
   "summary": "The ending on አለብ- shows whom you address: አለብህ to a friend, አለብዎት to a customer, as in በጥንቃቄ መምረጥ አለብዎት (you should choose carefully).",
   "body": [
    "“Must” is an infinitive plus አለብ- and a person ending. To a customer the ending is **-ዎት**: በስልክ በቀጥታ ከአየር መንገዱ ቦታ **ማስያዝ አለብዎት** (you must book by phone directly with the airline). To a man you know well it is **-ህ**. The guidebook sentence about travel talks to its reader as a friend: ከግምት ውስጥ ማስገባት **ያለብህ** ብዙ ነገሮች አሉ (there are many things you have to consider); ያለብህ is አለብህ with የ- “which”.",
    "“Can” follows the verb it belongs to. A friend hears **ት- … -ህ**: ልታገኝ **ትችላለህ** (you can find). A customer hears **ይ- … -ሉ**: የጸጉር ማድረቂያ መጠቀም **ይችላሉ** (you can use a hairdryer).",
    "“Need” has the same polite ending: ከቢንቢ መጠንቀቅ **ያስፈልግዎታል** (you’ll need to watch out for mosquitoes). Having works the same way: ባዶ ክፍል **አለዎት?** (Do you have an empty room?).",
    "Do not mix the two systems inside one answer. A desk clerk who starts with አለብዎት goes on with ይችላሉ and ያረጋግጡ (please check); a friend who starts with አለብህ goes on with ትችላለህ."
   ],
   "ex": [
    [
     "በዚህ ሆቴል ውስጥ ባዶ ክፍል አለዎት?",
     "bezih hotel wist bado kifil alewot? — Do you have an empty room in this hotel?"
    ],
    [
     "በሁሉም ሁኔታዎች፣ በስልክ በቀጥታ ከአየር መንገዱ ቦታ ማስያዝ አለብዎት።",
     "behulum hunetawoch, beslik beqetta keayer mengedu bota masyaz alebwot. — In all cases, you must book by phone directly with the airline."
    ],
    [
     "የተደጋጋሚ መብራሪያ አየር ጣቢያዎን በጥንቃቄ መምረጥ አለብዎት።",
     "yetedegagami mebrariya ayer tabiyawon betniqaqe memret alebwot. — You should choose your Frequent Flyer airline in an alliance carefully."
    ],
    [
     "ወደሌላ ቦታ ጉዞ ከመጀመርህ በፊትና ጉዞ ስትጀምርም ከግምት ውስጥ ማስገባት ያለብህ ብዙ ነገሮች አሉ።",
     "wedelela bota guzo kemejemerih befitna guzo sitjemrim kegmit wist masgebat yalebih bizu negeroch alu. — There are many things you have to take into consideration before and when you travel somewhere."
    ],
    [
     "ካውያ ከሌለ ወይም የተተኮሰ ካልሲ የማያስደስትዎት ከሆነ፣ ከተገኘ፣ የጸጉር ማድረቂያ መጠቀም ይችላሉ።",
     "kawya kelele weyim yetetekose kalsi yemayasdestiwot kehone, ketegegne, yetsegur madreqiya meteqem yichlalu. — If an iron isn't available, or if you don't fancy wearing ironed socks, then you can try using a hairdryer, if available."
    ],
    [
     "በተለይም በበጋ ወቅት፣ በዶፍማ ደን ውስጥ በእግር ለመጓዝ ከወሰኑ ከቢንቢ መጠንቀቅ ያስፈልግዎታል።",
     "beteleyim bebega weqit, bedofma den wist beigir lemegwaz kewesenu kebinbi metenqeq yasfelgiwotal. — In summer, especially, you'll need to watch out for mosquitoes if you decide to hike through the rainforest."
    ]
   ],
   "drills": [
    [
     "Say “you must” to a customer (polite).",
     [
      "አለብዎት"
     ]
    ],
    [
     "Say “you must” to a man you know well.",
     [
      "አለብህ"
     ]
    ],
    [
     "Say “you can” to a man you know well.",
     [
      "ትችላለህ"
     ]
    ],
    [
     "Say “you can” to a customer (polite).",
     [
      "ይችላሉ"
     ]
    ],
    [
     "Ask politely: “Do you have an empty room in this hotel?”",
     [
      "በዚህ ሆቴል ውስጥ ባዶ ክፍል አለዎት?"
     ]
    ],
    [
     "Tell a customer: “You must choose carefully.”",
     [
      "በጥንቃቄ መምረጥ አለብዎት",
      "በጥንቃቄ መምረጥ አለብዎት።"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ባዶ ክፍል አለዎት?",
   "lines": [
    [
     "A",
     "እባክዎ፣ በዚህ ሆቴል ውስጥ ባዶ ክፍል አለዎት?",
     "ibakwo, bezih hotel wist bado kifil alewot? — Excuse me, do you have an empty room in this hotel?"
    ],
    [
     "B",
     "አዎ፣ አንድ ክፍል አለ። መቼ ይመጣሉ?",
     "awo, and kifil ale. meche yimetalu? — Yes, there is one room. When are you coming?"
    ],
    [
     "A",
     "ነገ ማታ። አሁን መክፈል አለብኝ?",
     "nege mata. ahun mekfel alebign? — Tomorrow evening. Do I have to pay now?"
    ],
    [
     "B",
     "አይ፣ ነገ መክፈል ይችላሉ። ግን በስልክ ቦታ ማስያዝ አለብዎት።",
     "ay, nege mekfel yichlalu. gin beslik bota masyaz alebwot. — No, you can pay tomorrow. But you must book by phone."
    ],
    [
     "A",
     "እሺ፣ አመሰግናለሁ።",
     "ishi, amesegnalehu. — All right, thank you."
    ],
    [
     "C",
     "እኔም ክፍል እፈልጋለሁ።",
     "inem kifil ifelgalehu. — I want a room too. (a young friend of B)"
    ],
    [
     "B",
     "አንተ ዛሬ መክፈል አለብህ!",
     "ante zare mekfel alebih! — You have to pay today! (joking with his friend)"
    ]
   ],
   "qs": [
    {
     "q": "When is the guest coming?",
     "a": [
      "Tomorrow evening",
      "Tomorrow night"
     ]
    },
    {
     "q": "What must the guest do by phone?",
     "a": [
      "Book",
      "Reserve a place",
      "Book the room"
     ]
    },
    {
     "q": "Which form of “must” does B use to his friend?",
     "a": [
      "አለብህ",
      "The informal one"
     ]
    }
   ]
  },
  "text": {
   "title": "የተማሪ ቪዛ",
   "kind": "Article",
   "paras": [
    [
     "በአጠቃላይ፣ በማንኛውም የውጭ ሀገር ረዘም ላለ ጊዜ መቆየት፣ ቪዛ አስቀድመው እንዲያገኙ ያስገድዳል። የተማሪ ቪዛዎች በአጠቃላይ ከተለመደው የቱሪስት ወይም የንግድ ቪዛዎች የተለያዩ መስፈርቶች እና የማመልከቻ ሂደቶች አሏቸው።",
     "beateqalay, bemangnawim yewch hager rezem lale gize meqoyet, viza asqedmew indiyagegnu yasgeddal. yetemari vizawoch beateqalay ketelemedew yeturist weyim yengid vizawoch yeteleyayu mesfertoch ina yemamelkecha hidetoch alwachew. — In general, staying in any foreign country for an extended period of time will require you to obtain a visa in advance. Student visas generally have different requirements and application procedures from normal tourist or business visas."
    ],
    [
     "ለአብዛኞቹ ሀገሮች፣ ሊማሩበት ከሚፈልጉት ተቋም የአቅርቦት ደብዳቤ እንዲሁም ቢያንስ ለኮርስዎ የመጀመሪያ ዓመት ራስዎን ለመደገፍ የሚያስችል የገንዘብ ድጋፍ ማስረጃ ያስፈልግዎታል።",
     "leabzagnochu hageroch, limarubet kemifelgut teqwam yeaqribot debdabe indihum biyans lekorsiwo yemejemeriya amet raswon lemedegef yemiyaschil yegenzeb digaf masreja yasfelgiwotal. — For most countries, you will need an offer letter from the institution you wish to study at, and also evidence of funds to support yourself for at least the first year of your course."
    ],
    [
     "ለዝርዝር መስፈርቶች፣ ከተቋሙ ወይም ማጥናት ከሚፈልጉበት አገር ያለን የስደተኞች ክፍል ጋር ያረጋግጡ።",
     "lezrizir mesfertoch, keteqwamu weyim matnat kemifelgubet ager yalen yesdetegnoch kifil gar yaregagtu. — Check with the institution, as well as the immigration department for the country you wish to study in for detailed requirements."
    ]
   ],
   "qs": [
    {
     "q": "What does a long stay in a foreign country usually require?",
     "a": [
      "A visa obtained in advance",
      "A visa"
     ]
    },
    {
     "q": "Which letter do you need for most countries?",
     "a": [
      "An offer letter",
      "An offer letter from the institution"
     ]
    },
    {
     "q": "For how long must you show that you can support yourself?",
     "a": [
      "At least the first year",
      "The first year of the course"
     ]
    },
    {
     "q": "Whom should you ask about detailed requirements?",
     "a": [
      "The institution and the immigration department",
      "The institution",
      "The immigration department"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend and an older customer both want to study abroad. Write 80–100 words in all: first advise the friend (a man) informally, then the customer politely. Say what each must do and what each can do.",
   "sub": "A good answer uses አለብህ and ትችላለህ in the first half and አለብዎት, ይችላሉ and a polite command in the second, with no mixing.",
   "use": [
    "ቪዛ",
    "አለብህ",
    "አለብዎት"
   ],
   "model": [
    "ሰላም ቶም! ውጭ ሀገር መማር ትፈልጋለህ? በጣም ጥሩ ነው። በመጀመሪያ ቪዛ ማግኘት አለብህ። ብዙ ገንዘብ ያስፈልጋል፣ ስለዚህ ሥራ መፈለግ አለብህ። ከእኔ ጋር መኖር ትችላለህ። ቤቱ ትልቅ ነው፣ ከትምህርት ቤት ሩቅ አይደለም። እንግሊዝኛ መናገር ትችላለህ፣ ስለዚህ አትጨነቅ። ጤና ይስጥልኝ! እርስዎ ውጭ ሀገር መማር ይፈልጋሉ? በመጀመሪያ ትምህርት ቤቱን በጥንቃቄ መምረጥ አለብዎት። ከዚያ ከተቋሙ ደብዳቤ ያስፈልግዎታል። የገንዘብ ማስረጃ ማምጣት አለብዎት። ቪዛ ማግኘት ብዙ ጊዜ ይወስዳል፣ ስለዚህ አስቀድመው ይጀምሩ። በረራ ከፈለጉ፣ በስልክ በቀጥታ ከአየር መንገዱ ቦታ ማስያዝ ይችላሉ። ለዝርዝር መስፈርቶች ከተቋሙ ጋር ያረጋግጡ። እባክዎን፣ ነገ ጠዋት ወደ ቢሮ ይሂዱ። አመሰግናለሁ።",
    "The friend hears አለብህ, ትችላለህ and አትጨነቅ; after ጤና ይስጥልኝ every verb is polite."
   ]
  },
  "situations": [
   {
    "prompt": "You work at a travel desk. An elderly customer asks how to reserve a seat. Seats are booked only by phone, directly with the airline. Tell her.",
    "criteria": [
     "Uses the polite አለብዎት",
     "Says “by phone”: በስልክ",
     "Does not use -ህ or -ሽ"
    ],
    "model": [
     "በስልክ ቦታ ማስያዝ አለብዎት።",
     "beslik bota masyaz alebwot. — You must book by phone."
    ],
    "evidence": [
     "በሁሉም ሁኔታዎች፣ በስልክ በቀጥታ ከአየር መንገዱ ቦታ ማስያዝ አለብዎት።",
     "behulum hunetawoch, beslik beqetta keayer mengedu bota masyaz alebwot. — In all cases, you must book by phone directly with the airline."
    ]
   },
   {
    "prompt": "A close friend (a man) is choosing an airline in a hurry. Warn him, as a friend, that he must choose carefully.",
    "criteria": [
     "Uses the informal አለብህ",
     "Uses በጥንቃቄ (carefully)",
     "Does not use አለብዎት"
    ],
    "model": [
     "በጥንቃቄ መምረጥ አለብህ።",
     "betniqaqe memret alebih. — You must choose carefully."
    ],
    "evidence": [
     "የተደጋጋሚ መብራሪያ አየር ጣቢያዎን በጥንቃቄ መምረጥ አለብዎት።",
     "yetedegagami mebrariya ayer tabiyawon betniqaqe memret alebwot. — You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   },
   {
    "prompt": "You arrive late at a hotel where you know nobody. Ask the man at the desk whether there is a free room.",
    "criteria": [
     "Opens with a polite word such as እባክዎ",
     "Uses the polite አለዎት, not አለህ",
     "Asks for ባዶ ክፍል"
    ],
    "model": [
     "እባክዎ፣ ባዶ ክፍል አለዎት?",
     "ibakwo, bado kifil alewot? — Excuse me, do you have an empty room?"
    ],
    "evidence": [
     "በዚህ ሆቴል ውስጥ ባዶ ክፍል አለዎት?",
     "bezih hotel wist bado kifil alewot? — Do you have an empty room in this hotel?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "It may be, it must be: ሊሆን ይችላል, መሆን አለበት",
  "goal": "Say how sure you are when you draw a conclusion from what you see or hear.",
  "can": [
   "Offer a possibility with ሊሆን ይችላል",
   "Draw a firm conclusion with መሆን አለበት",
   "Soften a guess with ምናልባትም and mark what others believe with ብለው ያምናሉ"
  ],
  "words": [
   [
    "ሊሆን ይችላል",
    "it may be, it can be",
    "phrase",
    "lihon yichlal"
   ],
   [
    "ሊሆኑ ይችላሉ",
    "they may be",
    "phrase",
    "lihonu yichlalu"
   ],
   [
    "መሆን አለበት",
    "it must be",
    "phrase",
    "mehon alebet"
   ],
   [
    "ምናልባትም",
    "perhaps even, possibly",
    "adv",
    "minalbatim"
   ],
   [
    "በእርግጠኝነት",
    "with certainty, for sure",
    "adv",
    "beirgitegnnet"
   ],
   [
    "ጣፋጭ",
    "tasty, sweet",
    "adj",
    "ṭafač̣"
   ],
   [
    "ለየት ያለ",
    "unusual, different",
    "adj",
    "leyet yale"
   ],
   [
    "ቀዝቃዛ",
    "cold",
    "adj",
    "ḳäzḳaza"
   ],
   [
    "አስፈሪ",
    "frightening, hostile",
    "adj",
    "āsiferī"
   ],
   [
    "ዓይናፋር",
    "shy",
    "adj",
    "aynafar"
   ],
   [
    "ጠበኛ",
    "aggressive",
    "adj",
    "ṭäbäñña"
   ],
   [
    "አድካሚ",
    "exhausting",
    "adj",
    "adkami"
   ],
   [
    "ያምናሉ",
    "they believe",
    "v",
    "yamnalu"
   ],
   [
    "ማስታወሻ",
    "note, reminder; souvenir",
    "n",
    "mastawesha"
   ],
   [
    "እንስሳት",
    "animals",
    "n",
    "insisat"
   ]
  ],
  "grammar": {
   "title": "Possibility and deduction: ሊሆን ይችላል and መሆን አለበት",
   "summary": "ሊሆን ይችላል offers a possibility: አነጋግሬ ለየት ያለ ሊሆን ይችላል means “My accent is probably strange.”",
   "body": [
    "**ሊሆን ይችላል** is literally “it can that-it-be”: ሊ- + ሆን, then ይችላል. It leaves the question open: አነጋግሬ ለየት ያለ **ሊሆን ይችላል** (My accent is probably strange). With several animals or people both parts become plural: የዱር እንስሳት ዓይናፋር ወይም ጠበኛ **ሊሆኑ ይችላሉ** (Wild animals might be shy or aggressive).",
    "The same ሊ- frame works with other verbs. In the guidebook sentence ብዙ ግልጽ ሕልሞችን ማየት በጣም አድካሚ ሊሆን ይችላል **ብለው ያምናሉ**, the writer adds “(some people) believe”, so the claim is theirs and not the writer’s.",
    "**መሆን አለበት** is the infinitive “to be” + “must”. It draws a firm conclusion or sets a requirement: ጣፋጭ **መሆን አለበት** (It must be tasty). Context tells you which of the two is meant, just as with English “must”.",
    "**ምናልባት** and **ምናልባትም** (perhaps) can join ሊሆን ይችላል without changing it: ቀዝቃዛ የአየር ጠባይ **ምናልባት** … ብቸኛው እውነተኛ አደጋ **ሊሆን ይችላል** (Cold weather is perhaps the only real danger …)."
   ],
   "ex": [
    [
     "አነጋግሬ ለየት ያለ ሊሆን ይችላል።",
     "anegagre leyet yale lihon yichlal. — My accent is probably strange."
    ],
    [
     "ጣፋጭ መሆን አለበት",
     "tafach mehon alebet — It must be tasty."
    ],
    [
     "የዱር እንስሳት ዓይናፋር ወይም ጠበኛ ሊሆኑ ይችላሉ፡፡ አከባቢው ቀዝቃዛ፣ ሙቅ፣ ወይም አስፈሪ ሊሆን ይችላል።",
     "yedur insisat aynafar weyim tebegna lihonu yichlalu. akebabiw qezqaza, muq, weyim asferi lihon yichlal. — Wild animals might either be shy or aggressive. The environment might be cold, hot, or otherwise hostile."
    ],
    [
     "ቀዝቃዛ የአየር ጠባይ ምናልባት ያልተዘጋጀው የሚጋፈጠው ብቸኛው እውነተኛ አደጋ ሊሆን ይችላል።",
     "qezqaza yeayer tebay minalbat yaltezegajew yemigafetew bichegnaw iwnetegna adega lihon yichlal. — Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "አንዳንድ ሰዎች በሰው ሠራሽ ስሜት የተሞሉ ብዙ ግልጽ ሕልሞችን ማየት በጣም አድካሚ ሊሆን ይችላል ብለው ያምናሉ።",
     "andand sewoch besew serash simet yetemolu bizu gilts hilmochin mayet betam adkami lihon yichlal bilew yamnalu. — Some people believe that experiencing many artificially induced lucid dreams often enough can be very exhausting."
    ],
    [
     "ከስልክ ሽፋን ውጭ በሆኑ በሩቅ አካባቢዎች የሳተላይት ስልክ ብቸኛ አማራጭዎ ሊሆን ይችላል።",
     "keslik shifan wich behonu beruq akababiwoch yesatelayt silk bichegna amarachwo lihon yichlal. — In remote locations, without cell phone coverage, a satellite phone may be your only option."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: “My accent is probably strange.”",
     [
      "አነጋግሬ ለየት ያለ ሊሆን ይችላል።"
     ]
    ],
    [
     "Say in Amharic: “It must be tasty.”",
     [
      "ጣፋጭ መሆን አለበት",
      "ጣፋጭ መሆን አለበት።"
     ]
    ],
    [
     "Say “it may be” (one thing, two words).",
     [
      "ሊሆን ይችላል"
     ]
    ],
    [
     "Say “they may be” (two words).",
     [
      "ሊሆኑ ይችላሉ"
     ]
    ],
    [
     "Complete with “must be”: ቀዝቃዛ … (It must be cold.)",
     [
      "መሆን አለበት",
      "ቀዝቃዛ መሆን አለበት"
     ]
    ],
    [
     "Say “they believe” (one word).",
     [
      "ያምናሉ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ቶም የት ነው?",
   "lines": [
    [
     "A",
     "ቶም የት ነው? ቀጠሮው አሁን ነው።",
     "tom yet new? qeterow ahun new. — Where is Tom? The appointment is now."
    ],
    [
     "B",
     "እንጃ። ምናልባት ቤት ውስጥ ሊሆን ይችላል።",
     "inja. minalbat bet wist lihon yichlal. — I don’t know. Perhaps he is at home."
    ],
    [
     "A",
     "ትራፊክ ሊሆን ይችላል። ዛሬ ሰኞ ነው።",
     "tirafik lihon yichlal. zare segno new. — It may be traffic. Today is Monday."
    ],
    [
     "B",
     "ልክ ነው። ትራፊክ መሆን አለበት።",
     "lik new. tirafik mehon alebet. — That’s right. It must be traffic."
    ],
    [
     "A",
     "ቡና ትፈልጋለህ? ይህ የኢትዮጵያ ቡና ነው።",
     "buna tifelgaleh? yih yeityopya buna new. — Do you want coffee? This is Ethiopian coffee."
    ],
    [
     "B",
     "ጣፋጭ መሆን አለበት! አመሰግናለሁ።",
     "tafach mehon alebet! amesegnalehu. — It must be tasty! Thank you."
    ],
    [
     "A",
     "ቶም መጣ! ውጭ ቀዝቃዛ ነው፣ እሱም ቡና ይፈልጋል።",
     "tom meta! wich qezqaza new, isum buna yifelgal. — Tom has come! It’s cold outside, and he wants coffee too."
    ]
   ],
   "qs": [
    {
     "q": "What is A’s first guess about why Tom is late?",
     "a": [
      "Traffic",
      "It may be traffic"
     ]
    },
    {
     "q": "How sure is B about the traffic after hearing the day?",
     "a": [
      "Quite sure",
      "It must be traffic",
      "Sure"
     ]
    },
    {
     "q": "What must be tasty?",
     "a": [
      "The coffee",
      "The Ethiopian coffee"
     ]
    }
   ]
  },
  "text": {
   "title": "ሳፋሪ",
   "kind": "Article",
   "paras": [
    [
     "ሳፋሪ የሚባለው ቃል በተለመዶ የሚያምረውን የአፍሪካ የዱር ሕይወት በተለይም በሳቫና ላይ ለማየት በመሬት መጓዝን ያመለክታል።",
     "safari yemibalew qal betelemedo yemiyamrewin yeafrika yedur hiywet beteleyim besavana lay lemayet bemeret megwazin yamelektal. — The term safari in popular use refers to overland travel to view the stunning African wildlife, particularly on savanna."
    ],
    [
     "እንደ ዝሆኖች እና ቀጭኔዎች ያሉ አንዳንድ እንስሳት ወደ መኪናዎች የመቅረብ ዝንባሌ አላቸው ስለዚህ መደበኛ መሣሪያዎች ጥሩ እይታን ያስገኛሉ። አንበሶች፣ አቦ ሸማኔዎች እና ነብሮች አንዳንድ ጊዜ አይናፋር ናቸው እና በአጉሉ መነጽር የተሻለ ያዩአቸዋል።",
     "inde zihonoch ina qechnewoch yalu andand insisat wede mekinawoch yemeqreb zinbale alachew silezih medebegna mesariyawoch tiru iytan yasgegnalu. anbesoch, abo shemanewoch ina nebroch andand gize aynafar nachew ina beagulu menetsir yeteshale yayuachewal. — Some animals, such as elephants and giraffes, tend to approach closely to cars and standard equipment will allow good viewing. Lions, cheetahs and leopards are sometimes shy and you will see them better with binoculars."
    ],
    [
     "የዱር እንስሳት ዓይናፋር ወይም ጠበኛ ሊሆኑ ይችላሉ፡፡ አከባቢው ቀዝቃዛ፣ ሙቅ፣ ወይም አስፈሪ ሊሆን ይችላል።",
     "yedur insisat aynafar weyim tebegna lihonu yichlalu. akebabiw qezqaza, muq, weyim asferi lihon yichlal. — Wild animals might either be shy or aggressive. The environment might be cold, hot, or otherwise hostile."
    ]
   ],
   "qs": [
    {
     "q": "What does “safari” refer to in popular use?",
     "a": [
      "Overland travel to see African wildlife",
      "Travel to see wildlife"
     ]
    },
    {
     "q": "Which animals tend to come close to cars?",
     "a": [
      "Elephants and giraffes"
     ]
    },
    {
     "q": "What will help you see lions better?",
     "a": [
      "Binoculars"
     ]
    },
    {
     "q": "According to the last paragraph, what might wild animals be?",
     "a": [
      "Shy or aggressive"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Putting the weight on one part: የምትሄደው … ነው",
  "goal": "Single out the part of a sentence that matters most, as English does with “it is … that”.",
  "can": [
   "Split a sentence with የ- … ነው to stress one part",
   "Say where something comes from: የሚመጣው ከ … ነው",
   "Limit the focus with ብቻ"
  ],
  "words": [
   [
    "የምትሄደው",
    "(the way) you are going",
    "v",
    "yemithedew"
   ],
   [
    "በተሳሳተ",
    "in a wrong, mistaken …",
    "adj",
    "betesasate"
   ],
   [
    "አቅጣጫ",
    "direction",
    "n",
    "aqtacha"
   ],
   [
    "የሚመጣው",
    "what comes, (it) comes",
    "v",
    "yemimetaw"
   ],
   [
    "የሚታወቀው",
    "what is known, (it) is known",
    "v",
    "yemitaweqew"
   ],
   [
    "የሚወስደው",
    "the one who takes",
    "v",
    "yemiwesdew"
   ],
   [
    "ሃላፊነቱን",
    "the responsibility (as object)",
    "n",
    "halafinetun"
   ],
   [
    "ስኬት",
    "success",
    "n",
    "siket"
   ],
   [
    "ውድቀት",
    "failure",
    "n",
    "wədḳät"
   ],
   [
    "መሪው",
    "the leader",
    "n",
    "meriw"
   ],
   [
    "ቡድን",
    "team, group",
    "n",
    "budin"
   ],
   [
    "የሚበስለው",
    "(it) is cooked, what is cooked",
    "v",
    "yemibeslew"
   ],
   [
    "ርቀት",
    "distance",
    "n",
    "riqet"
   ],
   [
    "በመዋኘት",
    "by swimming",
    "v",
    "bemewagnet"
   ],
   [
    "በመብረር",
    "by flying",
    "v",
    "bemebrer"
   ]
  ],
  "grammar": {
   "title": "Focus sentences with የ- … ነው",
   "summary": "Turn the verb into a የ- form and put the stressed part before ነው: የምትሄደው በተሳሳተ አቅጣጫ ነው means “You’re going the wrong direction.”",
   "body": [
    "An ordinary Amharic sentence ends in its verb. To stress another part, change the verb into a **የ-** form ending in **-ው**, put it first, and let the stressed part stand directly before **ነው**: **የምትሄደው** በተሳሳተ አቅጣጫ **ነው** (You’re going the wrong direction; literally “your going is in a wrong direction”).",
    "The stressed part may be a person: ለቡድኑ ስኬት እና ውድቀት … ሃላፊነቱን **የሚወስደው መሪው ነው** (it is the leader who takes responsibility for the success and failure of the team).",
    "It may be a source or a manner. ሙሉ 20 በመቶ **የሚመጣው ከአማዞን ነው** stresses “from the Amazon”. እዚህ **የመጡት በመዋኘት፣ በመብረር ወይም በመንሳፈፍ ነው** stresses “by swimming, flying or floating”.",
    "**ብቻ** (only) before ነው narrows the focus further: መኖሩ **የሚታወቀው** … ተጽዕኖ ምክንያት **ብቻ ነው** (its existence is known only because of its effects)."
   ],
   "ex": [
    [
     "የምትሄደው በተሳሳተ አቅጣጫ ነው።",
     "yemithedew betesasate aqtacha new. — You're going the wrong direction."
    ],
    [
     "የHangi ምግብ የሚበስለው በትኩስ የጉድጓድ መሬት ውስጥ ነው።",
     "yeHangi migib yemibeslew betkus yegudgwad meret wist new. — A Hangi Meal is cooked in a hot pit in the ground."
    ],
    [
     "ያም ሆነ ይሄ፣ ለቡድኑ ስኬት እና ውድቀት ውሎ አድሮ ሃላፊነቱን የሚወስደው መሪው ነው።",
     "yam hone yihe, lebudnu siket ina widqet wilo adro halafinetun yemiwesdew meriw new. — After all, the leader is ultimately responsible for the success and failure of the team."
    ],
    [
     "ከፕላኔትዋ ወንዞች ፈሶ ወደ ውቂያኖሶች የሚገባው ውሃ ሙሉ 20 በመቶ የሚመጣው ከአማዞን ነው።",
     "keplanetwa wenzoch feso wede wiqiyanosoch yemigebaw wiha mulu 20 bemeto yemimetaw keamazon new. — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ],
    [
     "ወደ ደሴቶቹ ቀድመው የደረሱት እንሳቶች ሁሉ እዚህ የመጡት በመዋኘት፣ በመብረር ወይም በመንሳፈፍ ነው።",
     "wede desetochu qedmew yederesut insatoch hulu izih yemetut bemewagnet, bemebrer weyim bemensafef new. — All animals that originally arrived in the islands came here either by swimming, flying or floating."
    ],
    [
     "መኖሩ የሚታወቀው በአጽናፈ ሰማይ መስፋፋት ላይ ባሳደረው ተጽዕኖ ምክንያት ብቻ ነው።",
     "menoru yemitaweqew beatsnafe semay mesfafat lay basaderew tetsino mikniyat bicha new. — Its existence is known only because of its effects on the expansion of the universe."
    ]
   ],
   "drills": [
    [
     "Say in Amharic: “You’re going the wrong direction.”",
     [
      "የምትሄደው በተሳሳተ አቅጣጫ ነው።"
     ]
    ],
    [
     "Complete with “comes”: ውሃው … ከአማዞን ነው። (It is from the Amazon that the water comes.)",
     [
      "የሚመጣው"
     ]
    ],
    [
     "Say “it is the leader” (two words).",
     [
      "መሪው ነው",
      "መሪው ነው።"
     ]
    ],
    [
     "Complete with “the one who takes”: ሃላፊነቱን … መሪው ነው።",
     [
      "የሚወስደው"
     ]
    ],
    [
     "Say “by swimming” (one word).",
     [
      "በመዋኘት"
     ]
    ],
    [
     "Say “by flying” (one word).",
     [
      "በመብረር"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "የምትሄደው ወዴት ነው?",
   "lines": [
    [
     "A",
     "እባክህ፣ ባቡር ጣቢያው ሩቅ ነው?",
     "ibakih, babur tabiyaw ruq new? — Excuse me, is the railway station far?"
    ],
    [
     "B",
     "የምትሄደው በተሳሳተ አቅጣጫ ነው።",
     "yemithedew betesasate aqtacha new. — You're going the wrong direction."
    ],
    [
     "A",
     "ባቡር ጣቢያው የት ነው?",
     "babur tabiyaw yet new? — Where is the railway station?"
    ],
    [
     "B",
     "እዚያ ነው። ቅርብ ነው። አንተ ከየት ነህ?",
     "iziya new. qirb new. ante keyet neh? — It’s over there. It’s nearby. Where are you from?"
    ],
    [
     "A",
     "የመጣሁት ከካናዳ ነው።",
     "yemetahut kekanada new. — I come from Canada."
    ],
    [
     "B",
     "አማርኛ እየተማርክ ነው?",
     "amargna iyetemark new? — Are you learning Amharic?"
    ],
    [
     "A",
     "አዎ። ቋንቋውን የተቀበልኩት ከእናቴ ነው።",
     "awo. qwanqwawin yeteqebelkut keinate new. — Yes. It is from my mother that I received the language."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong at the beginning?",
     "a": [
      "A is going the wrong way",
      "The wrong direction"
     ]
    },
    {
     "q": "Where does A come from?",
     "a": [
      "Canada"
     ]
    },
    {
     "q": "Who taught A Amharic?",
     "a": [
      "A’s mother",
      "The mother"
     ]
    }
   ]
  },
  "text": {
   "title": "የጋላፓጎስ እንስሳት",
   "kind": "Article",
   "paras": [
    [
     "ወደ ደሴቶቹ ቀድመው የደረሱት እንሳቶች ሁሉ እዚህ የመጡት በመዋኘት፣ በመብረር ወይም በመንሳፈፍ ነው።",
     "wede desetochu qedmew yederesut insatoch hulu izih yemetut bemewagnet, bemebrer weyim bemensafef new. — All animals that originally arrived in the islands came here either by swimming, flying or floating."
    ],
    [
     "ከአህጉሩ ባለው ረጅም ርቀት ምክንያት አጥቢዎች ጉዞውን ማድረግ ስላልቻሉ ግዙፉ ኤሊ የጋላፓጎስ ዋነኛ ሳር የሚግጥ እንሰሳ ሆኗል።",
     "keahguru balew rejim riqet mikniyat atbiwoch guzowin madreg silalchalu gizufu eli yegalapagos wanegna sar yemigit insesa honwal. — Due to the long distance from the continent mammals were unable to make the journey making the giant tortoise the primary grazing animal in the Galapagos."
    ],
    [
     "ሰው ጋላፓጎስ ከደረሰ ወዲህ ፍየሎችን፣ ፈረሶችን፣ ላሞችን፣ አይጦችን፣ ድመቶችን፣ እና ውሻዎችን ጨምሮ ብዙ አጥቢዎች ተዋውቀዋል።",
     "sew galapagos kederese wedih fiyelochin, feresochin, lamochin, aytochin, dimetochin, ina wishawochin chemro bizu atbiwoch tewawqewal. — Since the arrival of man to the Galapagos, many mammals have been introduced including goats, horses, cows, rats, cats and dogs."
    ]
   ],
   "qs": [
    {
     "q": "How did the first animals reach the islands?",
     "a": [
      "By swimming, flying or floating",
      "Swimming, flying or floating"
     ]
    },
    {
     "q": "Why could mammals not make the journey?",
     "a": [
      "The long distance from the continent",
      "The distance"
     ]
    },
    {
     "q": "Which animal became the main grazing animal?",
     "a": [
      "The giant tortoise",
      "A tortoise"
     ]
    },
    {
     "q": "Who brought goats, horses and cats?",
     "a": [
      "Man",
      "People",
      "Humans"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal respect for a third person: ብሏል or ብለዋል",
  "goal": "Report the words of a friend plainly and the words of an official with the respectful plural.",
  "can": [
   "Use plain ብሏል for a friend and respectful ብለዋል for an official",
   "Use formal reporting verbs: ገልጸዋል, አስታውቀዋል",
   "Switch between a formal report and an informal retelling"
  ],
  "words": [
   [
    "ብለዋል",
    "they said; he/she said (respectful)",
    "v",
    "bilewal"
   ],
   [
    "ገልጸዋል",
    "they explained; he/she explained (respectful)",
    "v",
    "geltsewal"
   ],
   [
    "አስታውቀዋል",
    "they announced; he/she announced (respectful)",
    "v",
    "astawqewal"
   ],
   [
    "ጠይቀዋል",
    "they asked; he/she asked (respectful)",
    "v",
    "teyqewal"
   ],
   [
    "መግለጫ",
    "statement",
    "n",
    "meglecha"
   ],
   [
    "ፕሬዝዳንት",
    "president",
    "n",
    "pərezdant"
   ],
   [
    "ባለሥልጣናት",
    "officials, authorities",
    "n",
    "baleslitanat"
   ],
   [
    "ኃላፊዎች",
    "people in charge, officials",
    "n",
    "halafiwoch"
   ],
   [
    "አስተዳዳሪ",
    "administrator",
    "n",
    "astedadari"
   ],
   [
    "በቃለ መጠይቅ",
    "in an interview",
    "adv",
    "beqale meteyq"
   ],
   [
    "ስብሰባ",
    "meeting",
    "n",
    "sibseba"
   ],
   [
    "ባልደረባዎች",
    "colleagues",
    "n",
    "balderebawoch"
   ],
   [
    "ሰራተኞች",
    "workers, staff",
    "n",
    "serategnoch"
   ],
   [
    "መመሪያዎች",
    "instructions, guidelines",
    "n",
    "memeriyawoch"
   ],
   [
    "በይፋ",
    "officially",
    "adv",
    "beyfa"
   ]
  ],
  "grammar": {
   "title": "Respectful plural for one person (ብሏል, ብለዋል)",
   "summary": "Formal Amharic speaks about one respected person in the plural: a friend ብሏል (said), an official ብለዋል.",
   "body": [
    "You know ብሏል (he said). It is the plain singular, used for a man with no special respect, for an office or for the police as a body: አርስጥሮኮስ የተባለ አንድ ሰው የሶላር ሲስተሙ በፀሐይ ዙሪያ ይዘዋወራል **ብሏል** (a man called Aristarchus said that the Solar System moved around the Sun).",
    "For one respected person, formal Amharic uses the plural ending **-ዋል**. In the sentence about the Commons administrator there is one man, but the verbs are plural: አደም ኩርደን … ሲነጋገሩ … ብስጭት **ገልጸዋል** (Adam Cuerden expressed his frustration when he spoke). In the same way, one person who spoke in an interview (በቃለ መጠይቅ ላይ) “said” is **ብለዋል**.",
    "Announcements use **አስታውቀዋል**: ፕሬዝዳንት ዶናልድ ትራምፕ … **አስታውቀዋል** (President Donald Trump announced). News style places the statement first and the verb last.",
    "The plural also has its ordinary meaning, so only the subject tells you whether one person or several spoke: ኃላፊዎች **ገልፀዋል** is “officials said”, with the spelling ፀ for ጸ. News writers are not always consistent, and you will also meet the plain form for an official; in your own formal writing the respectful plural is the courteous choice."
   ],
   "ex": [
    [
     "ከሺዎች ዓመታት በፊት አርስጥሮኮስ የተባለ አንድ ሰው የሶላር ሲስተሙ በፀሐይ ዙሪያ ይዘዋወራል ብሏል።",
     "keshiwoch ametat befit arsitrokos yetebale and sew yesolar sistemu betsehay zuriya yizewaweral bilwal. — Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ],
    [
     "የ Commons አስተዳዳሪ አደም ኩርደን ባለፈው ወር ከ Wikinews ጋር ሲነጋገሩ በስረዛው ላይ የተሰማቸውን ብስጭት ገልጸዋል።",
     "ye Commons astedadari adem kurden balefew wer ke Wikinews gar sinegageru besrezaw lay yetesemachewin bischit geltsewal. — Commons Administrator Adam Cuerden expressed his frustration over the deletions when he spoke to Wikinews last month."
    ],
    [
     "እሁድ ማለዳ ላይ የዩናይትድ ስቴትስ ፕሬዝዳንት ዶናልድ ትራምፕ በፕሬስ ፀሃፊው በኩል በሰጡት መግለጫ የአሜሪካ ወታደሮች ከሶሪያ እንደሚለቁ አስታውቀዋል።",
     "ihud maleda lay yeyunaytid sitetis pirezdant donald tiramp bepres tsehafiw bekul besetut meglecha yeamerika wetaderoch kesoriya indemilequ astawqewal. — Late on Sunday, the United States President Donald Trump, in a statement delivered via the press secretary, announced US troops would be leaving Syria."
    ],
    [
     "የመደበኛ አመታዊ በዓል ቀን ለሌላ ጊዜ ቀጠሮ መያዙን ኃላፊዎች ገልፀዋል።",
     "yemedebegna ametawi beal qen lelela gize qetero meyazun halafiwoch geltsewal. — A formal anniversary event was scheduled for a later date, officials said."
    ],
    [
     "በቃለ መጠይቅ ላይ አዲሱ ልዩነት “ይህ በጣም ከፍተኛ በሆነ የሞት መጠን ምክንያት በጣም የሚያስጨንቅ እና የሚያስፈራ” ነው ብለዋል።",
     "beqale meteyq lay adisu liyunet “yih betam keftegna behone yemot meten mikniyat betam yemiyaschenq ina yemiyasfera” new bilewal. — In an interview, he said the new variant was \"very highly troubling and alarming because of the very high fatality rate.\""
    ],
    [
     "ፖሊስ አስከሬኑ ለአንድ ቀን ያህል የቆየ ይመስላል ብሏል።",
     "polis askerenu leand qen yahil yeqoye yimeslal bilwal. — Police said that the body appeared to have been there for about a day."
    ]
   ],
   "drills": [
    [
     "Say “he said” about a friend (one word).",
     [
      "ብሏል"
     ]
    ],
    [
     "Say “he said” about a minister, respectfully (one word).",
     [
      "ብለዋል"
     ]
    ],
    [
     "Say “she explained” about the president, respectfully (one word).",
     [
      "ገልጸዋል",
      "ገልፀዋል"
     ]
    ],
    [
     "Complete respectfully with “announced”: ፕሬዝዳንቱ …",
     [
      "አስታውቀዋል",
      "ፕሬዝዳንቱ አስታውቀዋል"
     ]
    ],
    [
     "Say “officials said/explained” (two words).",
     [
      "ኃላፊዎች ገልፀዋል",
      "ኃላፊዎች ገልጸዋል"
     ]
    ],
    [
     "Say “statement” (one word).",
     [
      "መግለጫ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ስለ ስብሰባው ንገረኝ",
   "lines": [
    [
     "A",
     "ዛሬ ስብሰባ ነበር። ሚኒስትሩ ምን አሉ?",
     "zare sibseba neber. ministiru min alu? — There was a meeting today. What did the minister say? (respectful አሉ)"
    ],
    [
     "B",
     "ሚኒስትሩ ሥራው ዛሬ ይጀምራል ብለዋል።",
     "ministiru siraw zare yijemral bilewal. — The minister said that the work starts today."
    ],
    [
     "A",
     "ቶምስ ምን አለ?",
     "toms min ale? — And what did Tom say? (plain አለ)"
    ],
    [
     "B",
     "ቶም ስብሰባው አሰልቺ ነበር ብሏል።",
     "tom sibsebaw aselchi neber bilwal. — Tom said the meeting was boring."
    ],
    [
     "A",
     "አዲስ መግለጫ አለ?",
     "adis meglecha ale? — Is there a new statement?"
    ],
    [
     "B",
     "አዎ። ኃላፊዎች ነገ መግለጫ ይሰጣሉ።",
     "awo. halafiwoch nege meglecha yisetalu. — Yes. The officials will give a statement tomorrow."
    ],
    [
     "A",
     "እሺ፣ አመሰግናለሁ።",
     "ishi, amesegnalehu. — All right, thank you."
    ]
   ],
   "qs": [
    {
     "q": "What did the minister say?",
     "a": [
      "The work starts today",
      "Work starts today"
     ]
    },
    {
     "q": "What did Tom think of the meeting?",
     "a": [
      "It was boring",
      "Boring"
     ]
    },
    {
     "q": "Which word for “said” is used for the minister?",
     "a": [
      "ብለዋል",
      "አሉ"
     ]
    },
    {
     "q": "When will the officials give a statement?",
     "a": [
      "Tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "የጃፓን የሥራ ባህል",
   "kind": "Article",
   "paras": [
    [
     "የጃፓን የሥራ ባህል ምዕራባውያን ከለመዱት ሁኔታ በተለየ መልኩ የበለጠ ተዋረድ ያለው እና ደንቡን የጠበቀ ነው።",
     "yejapan yesra bahil miirabawyan kelemedut huneta beteleye melku yebelete tewared yalew ina denbun yetebeqe new. — Japanese work culture is more hierarchical and formal that what Westerners may be used to."
    ],
    [
     "ሱፍ መደበኛ የስራ ልብስ ነው እና ባልደረባዎች እርስ በርስ የሚጠራሩት በቤተሰብ ስሞቻቸው ወይም በስራ መደባቸው ነው። የስራ ቦታ ስምምነት የግል ስኬቶችን ከማድነቅ ይልቅ የቡድን ጥረት ላይ ትኩረት በማድረግ አስፈላጊ ነው።",
     "suf medebegna yesra libis new ina balderebawoch irs bers yemiterarut bebeteseb simochachew weyim besra medebachew new. yesra bota simminet yegil siketochin kemadneq yiliq yebudin tiret lay tikuret bemadreg asfelagi new. — Suits are standard business attire, and coworkers call each other by their family names or by job titles. Workplace harmony is crucial, emphasizing group effort rather than praising individual accomplishments."
    ],
    [
     "ሰራተኞች ለሚሰጡት ውሳኔዎች በሙሉ የበላዮቻቸውን በአብዝኛው ተቀባይነት ሊያገኙ ይገባል፣ እና የበላዮቻቸውን መመሪያዎች ያለ ጥያቄ ሊቀበሉ ይጠበቅባቸዋል።",
     "serategnoch lemisetut wisanewoch bemulu yebelayochachewin beabzignaw teqebaynet liyagegnu yigebal, ina yebelayochachewin memeriyawoch yale tiyaqe liqebelu yitebeqbachewal. — Workers must often get their superiors' approval for any decisions they make, and are expected to obey their superiors' instructions without question."
    ]
   ],
   "qs": [
    {
     "q": "How does Japanese work culture differ from what Westerners may be used to?",
     "a": [
      "It is more hierarchical and formal",
      "More formal",
      "More hierarchical"
     ]
    },
    {
     "q": "What do co-workers call each other?",
     "a": [
      "Family names or job titles",
      "By family name or job title"
     ]
    },
    {
     "q": "What matters more than praising individuals?",
     "a": [
      "Group effort"
     ]
    },
    {
     "q": "What are workers expected to do with their superiors’ instructions?",
     "a": [
      "Follow them without question",
      "Accept them without question",
      "Obey them"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You write the minutes of a meeting for your office. The minister said that the work starts today. Report this in one sentence.",
    "criteria": [
     "Uses the respectful ብለዋል or ተናግረዋል",
     "Puts the reporting verb at the end"
    ],
    "model": [
     "ሚኒስትሩ ሥራው ዛሬ ይጀምራል ብለዋል።",
     "ministiru siraw zare yijemral bilewal. — The minister said that the work starts today."
    ],
    "evidence": [
     "በቃለ መጠይቅ ላይ አዲሱ ልዩነት “ይህ በጣም ከፍተኛ በሆነ የሞት መጠን ምክንያት በጣም የሚያስጨንቅ እና የሚያስፈራ” ነው ብለዋል።",
     "beqale meteyq lay adisu liyunet “yih betam keftegna behone yemot meten mikniyat betam yemiyaschenq ina yemiyasfera” new bilewal. — In an interview, he said the new variant was \"very highly troubling and alarming because of the very high fatality rate.\""
    ]
   },
   {
    "prompt": "At home you tell your sister what your friend Tom thought of the film: he said it was good. Report this in one sentence.",
    "criteria": [
     "Uses the plain ብሏል, not ብለዋል",
     "Keeps the film’s description before the verb"
    ],
    "model": [
     "ቶም ፊልሙ ጥሩ ነበር ብሏል።",
     "tom filmu tiru neber bilwal. — Tom said the film was good."
    ],
    "evidence": [
     "ከሺዎች ዓመታት በፊት አርስጥሮኮስ የተባለ አንድ ሰው የሶላር ሲስተሙ በፀሐይ ዙሪያ ይዘዋወራል ብሏል።",
     "keshiwoch ametat befit arsitrokos yetebale and sew yesolar sistemu betsehay zuriya yizewaweral bilwal. — Thousands of years ago, a man called Aristarchus said that the Solar System moved around the Sun."
    ]
   },
   {
    "prompt": "You read the news aloud on a local radio station. The officials have said that there is a meeting tomorrow. Announce this in one sentence.",
    "criteria": [
     "Uses a formal reporting verb: ገልጸዋል, ገልፀዋል or አስታውቀዋል",
     "Names the officials: ኃላፊዎች",
     "Does not use the plain ብሏል"
    ],
    "model": [
     "ነገ ስብሰባ እንዳለ ኃላፊዎች ገልፀዋል።",
     "nege sibseba indale halafiwoch geltsewal. — Officials said that there is a meeting tomorrow."
    ],
    "evidence": [
     "የመደበኛ አመታዊ በዓል ቀን ለሌላ ጊዜ ቀጠሮ መያዙን ኃላፊዎች ገልፀዋል።",
     "yemedebegna ametawi beal qen lelela gize qetero meyazun halafiwoch geltsewal. — A formal anniversary event was scheduled for a later date, officials said."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Turning verbs and qualities into nouns: -ነት, መሆኑን",
  "goal": "Talk about abstract ideas such as freedom, safety and courtesy, and turn a whole statement into an object.",
  "can": [
   "Recognise and use nouns in -ነት: ነጻነት, ደህንነት",
   "Turn “that it is” into an object with መሆኑን",
   "Use an infinitive as the subject of a sentence"
  ],
  "words": [
   [
    "ነጻነት",
    "freedom",
    "n",
    "näṣanät"
   ],
   [
    "ደህንነት",
    "safety, security, well-being",
    "n",
    "dähnənät"
   ],
   [
    "ፈቃደኝነት",
    "willingness",
    "n",
    "feqadegnnet"
   ],
   [
    "ጨዋነት",
    "courtesy, good manners",
    "n",
    "chewanet"
   ],
   [
    "ብቸኝነት",
    "isolation, loneliness",
    "n",
    "bichegnnet"
   ],
   [
    "እምነት",
    "belief, faith",
    "n",
    "ʾəmnät"
   ],
   [
    "መሆኑን",
    "that it is (as object)",
    "v",
    "mehonun"
   ],
   [
    "መሆናቸውን",
    "that they are (as object)",
    "v",
    "mehonachewin"
   ],
   [
    "መኖሩን",
    "that there is, its existence (as object)",
    "v",
    "menorun"
   ],
   [
    "ትዕግስት",
    "patience",
    "n",
    "tiigsit"
   ],
   [
    "ማስተዋል",
    "understanding, discernment",
    "n",
    "mastewal"
   ],
   [
    "ባህሪ",
    "behaviour, character",
    "n",
    "bahri"
   ],
   [
    "ዜጎች",
    "citizens",
    "n",
    "zegoch"
   ],
   [
    "ሰነዶች",
    "documents",
    "n",
    "senedoch"
   ],
   [
    "ግለሰቦች",
    "individuals",
    "n",
    "gileseboch"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns in -ነት and the object clause መሆኑን",
   "summary": "-ነት makes a quality into a noun (ነጻ “free”, ነጻነት “freedom”), and መሆኑን makes a statement into an object: ደህና መሆኑን ለማየት “to see that he is all right”.",
   "body": [
    "**-ነት** turns a describing word into the name of the quality: ነጻ (free) gives **ነጻነት** (freedom), ብቸኛ (alone) gives **ብቸኝነት** (isolation). Such a noun behaves like any other noun and can be the subject: ይሄ **ነጻነት** ሊያበቃ ይችላል (this freedom might end).",
    "The same ending is found in **ፈቃደኝነት** (willingness), from ፈቃደኛ (willing): … የማክበር **ፈቃደኝነት** … በሰፊው ይለያያል (willingness to honour … varies widely). It condenses what would otherwise be a full clause, “how far governments are willing to honour”.",
    "A whole statement becomes an object with the infinitive መሆን + person + -ን. One person or thing: ጉዳተኛው ደህና **መሆኑን** ለማየት (to see that the victim is all right). Several: አስፈላጊ **መሆናቸውንም** ሰዎች አይረዱም (people do not realise that they are necessary; here with -ም “also”).",
    "**መኖሩን** does the same for “there is” or “exists”: የውስጥ መመረዝ **መኖሩን** የሚያሳይ … ምልክት (the sign that shows that there is internal poisoning)."
   ],
   "ex": [
    [
     "በዚህ ሁኔታ ውስጥ፣ ይሄ ነጻነት ሊያበቃ ይችላል።",
     "bezih huneta wist, yihe netsanet liyabeqa yichlal. — With this arrangement in place, this freedom might end."
    ],
    [
     "በ1920ዎቹ፣ የብዙ ዜጎች እና ሃገራት የጎላው ፀባይ ፀረ ጦርነት እና ብቸኝነት ነበር።",
     "be1920wochu, yebzu zegoch ina hagerat yegolaw tsebay tsere tornet ina bichegnnet neber. — During the 1920s, the prevailing attitudes of most citizens and nations was that of pacifism and isolation."
    ],
    [
     "የውጭ መንግስታት እነዚህን ሰነዶች የማክበር ፈቃደኝነት እንደዚያው በሰፊው ይለያያል።",
     "yewch mengistat inezihin senedoch yemakber feqadegnnet indeziyaw besefiw yileyayal. — Willingness of foreign governments to honour these documents is just as widely variable."
    ],
    [
     "ትዕግሥትና ማስተዋል ወደ አገራቸው ለሚመለሱ ተጓዦች አስፈላጊ መሆናቸውንም ሰዎች አይረዱም።",
     "tiigsitna mastewal wede agerachew lemimelesu tegwazhoch asfelagi mehonachewnim sewoch ayredum. — People may not anticipate that patience and understanding are also necessary for travellers returning home."
    ],
    [
     "ጉዳተኛው ደህና መሆኑን ለማየት፣ በመጀመሪያ አካባቢውን በመቃኘት የራስዎን ደህነት ማረጋገጥ አለብዎት።",
     "gudategnaw dehna mehonun lemayet, bemejemeriya akababiwin bemeqagnet yeraswon dehnet maregaget alebwot. — To Check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "መሰረታዊ ጨዋነቶችን ካሳዩ የፓሪሳዊያን ድንገተኛ ውጫዊ ባህሪ በፍጥነት ይተናል።",
     "meseretawi chewanetochin kasayu yeparisawiyan dingetegna wichawi bahri beftinet yitenal. — Parisians' abrupt exteriors will rapidly evaporate if you display some basic courtesies."
    ]
   ],
   "drills": [
    [
     "Make the noun “freedom” from ነጻ (free).",
     [
      "ነጻነት"
     ]
    ],
    [
     "Make the noun “isolation” from ብቸኛ (alone).",
     [
      "ብቸኝነት"
     ]
    ],
    [
     "Make the noun “willingness” from ፈቃደኛ (willing).",
     [
      "ፈቃደኝነት"
     ]
    ],
    [
     "Complete with “that he is”: ደህና … ለማየት (to see that he is all right)",
     [
      "መሆኑን",
      "ደህና መሆኑን ለማየት"
     ]
    ],
    [
     "Say “this freedom might end”.",
     [
      "ይሄ ነጻነት ሊያበቃ ይችላል።",
      "ይህ ነጻነት ሊያበቃ ይችላል።"
     ]
    ],
    [
     "Say “that they are” as an object (one word).",
     [
      "መሆናቸውን"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "አዲሱ ሥራ",
   "lines": [
    [
     "A",
     "አዲሱ ሥራ እንዴት ነው?",
     "adisu sira indet new? — How is the new job?"
    ],
    [
     "B",
     "ጥሩ ነው። ብዙ ነጻነት አለኝ።",
     "tiru new. bizu netsanet alegn. — It’s good. I have a lot of freedom."
    ],
    [
     "A",
     "ሥራው ከባድ መሆኑን አውቃለሁ።",
     "siraw kebad mehonun awqalehu. — I know that the work is hard."
    ],
    [
     "B",
     "ልክ ነው። ትዕግስት ያስፈልጋል።",
     "lik new. tiigsit yasfelgal. — That’s right. Patience is needed."
    ],
    [
     "A",
     "ባልደረባዎችህ እንዴት ናቸው?",
     "balderebawochih indet nachew? — How are your colleagues?"
    ],
    [
     "B",
     "ጥሩ ሰዎች ናቸው። ጨዋነት አስፈላጊ መሆኑን ያውቃሉ።",
     "tiru sewoch nachew. chewanet asfelagi mehonun yawqalu. — They are good people. They know that courtesy is important."
    ],
    [
     "A",
     "በጣም ጥሩ ነው።",
     "betam tiru new. — It's very good."
    ]
   ],
   "qs": [
    {
     "q": "What does B have a lot of at work?",
     "a": [
      "Freedom"
     ]
    },
    {
     "q": "What does the work require?",
     "a": [
      "Patience"
     ]
    },
    {
     "q": "What do the colleagues know?",
     "a": [
      "That courtesy is important",
      "Courtesy is important"
     ]
    }
   ]
  },
  "text": {
   "title": "የድርጅት ባህል",
   "kind": "Article",
   "paras": [
    [
     "ግለሰቦችን በግል፣ በቤተሰብ እና በድርጅታቸው ያጋጠማቸውን በመስማት፣ ወደ ኋላ ተመልሰን በድርጅቱ ላይ ጥሩ እና መጥፎ ባህል ማን እንዳስተዋወቀ ጥሩ ግንዛቤ አግኝተናል።",
     "gilesebochin begil, bebeteseb ina bedrijtachew yagatemachewin bemesmat, wede hwala temelsen bedrijtu lay tiru ina metfo bahil man indastewaweqe tiru ginzabe aggnitenal. — While listening to individuals share their individual, family, and organizational stories, we gained valuable insight into the past and some of the personalities who influenced for good or ill the culture of the organization."
    ],
    [
     "ስለ አንድ ታሪክ መረዳት ባህልን መረዳት ማለት ባይሆንም፣ ቢያንስ ሰዎች በድርጅቱ ታሪክ ውስጥ የቱ ጋር እንዳሉ እንዲያውቁ ይረዳል።",
     "sile and tarik meredat bahlin meredat malet bayhonim, biyans sewoch bedrijtu tarik wist yetu gar indalu indiyawqu yiredal. — While understanding one’s history does not assume understanding of culture, it does at least help people gain a sense of where they fall within the history of the organization."
    ],
    [
     "ስኬቶችን በመመዘንና ውድቀቶችን በመገንዘብ፣ ግለሰቦች እንዲሁም ሁሉም ተሳታፊ ሰዎች የድርጅቱን እሴቶች፣ ተልዕኮ እና የሚያንቀሳቅሱትን ሀይሎች በጥልቅ ማወቅ ይችላሉ።",
     "siketochin bememezenna widqetochin bemegenzeb, gileseboch indihum hulum tesatafi sewoch yedrijtun isetoch, teliko ina yemiyanqesaqsutin hayloch betliq maweq yichlalu. — While assessing the successes and becoming aware of failures, individuals and the whole of the participating persons discover more deeply the values, mission, and driving forces of the organization."
    ]
   ],
   "qs": [
    {
     "q": "How did the writers learn about the organisation’s past?",
     "a": [
      "By listening to individuals’ stories",
      "Listening to people"
     ]
    },
    {
     "q": "Is understanding history the same as understanding culture?",
     "a": [
      "No"
     ]
    },
    {
     "q": "What does knowing the history help people see?",
     "a": [
      "Where they fall within the organisation’s history",
      "Their place in its history"
     ]
    },
    {
     "q": "What can be discovered by weighing successes and failures?",
     "a": [
      "The values and mission of the organisation",
      "Values, mission and driving forces"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an opinion of 100–130 words: what matters most when people from different countries work together? Use at least three abstract nouns and one clause with መሆኑን.",
   "sub": "A good answer states a view, gives two reasons with abstract nouns such as ትዕግስት or ጨዋነት, allows one difficulty and ends with a conclusion.",
   "use": [
    "ትዕግስት",
    "ጨዋነት",
    "መሆኑን"
   ],
   "model": [
    "በአሁኑ ጊዜ ብዙ ሰዎች ከሌሎች ሀገሮች ሰዎች ጋር ይሠራሉ። በእኔ አስተያየት፣ በጣም አስፈላጊው ነገር ጨዋነት ነው። የስራ ቦታ ስምምነት የግል ስኬቶችን ከማድነቅ ይልቅ የቡድን ጥረት ላይ ትኩረት በማድረግ አስፈላጊ ነው። ስለዚህ ሁሉም ሰው ሌሎች ሰዎችን መስማት አለበት። ትዕግስት አስፈላጊ መሆኑን ብዙ ሰዎች ያውቃሉ፣ ግን ሁልጊዜ ቀላል አይደለም። ለምሳሌ፣ አንድ ሰው አዲስ ቋንቋ ሲናገር፣ ብዙ ጊዜ ያስፈልገዋል። በዚህ ጊዜ ትዕግስት እና ማስተዋል ያስፈልጋል። በሌላ በኩል፣ ነጻነት ጠቃሚ ነው። ሰራተኞች ነጻነት ከሌላቸው፣ ጥሩ ሥራ መሥራት አይችሉም። እውነት ነው፣ የተለያዩ ባህሎች ችግር ሊያስከትሉ ይችላሉ። ያም ሆነ ይሄ፣ ለቡድኑ ስኬት እና ውድቀት ውሎ አድሮ ሃላፊነቱን የሚወስደው መሪው ነው። ስለዚህ መሪው የሁሉም ሰው ደህንነት አስፈላጊ መሆኑን ማወቅ አለበት። በመጨረሻም፣ አብዛኛዎቹ ሰዎች ከሌሎች ጋር በጋራ መስራት ጥሩ አማራጭ መሆኑን ይረዳሉ። ጨዋነት፣ ትዕግስት እና ነጻነት ካሉ፣ ሥራው ቀላል ይሆናል።",
    "The model names its ideas with abstract nouns and uses መሆኑን to say what people know or must know."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Steering an argument: በእርግጥ, በተለይም, በአጠቃላይ",
  "goal": "Guide a listener or reader through an argument with signpost words.",
  "can": [
   "Single out a case with በተለይም",
   "Generalise with በአጠቃላይ and shorten with በአጭሩ",
   "Admit a point with በእርግጥ and return to your own with የሆነ ሆኖ"
  ],
  "words": [
   [
    "በእርግጥ",
    "of course, indeed",
    "adv",
    "beirgit"
   ],
   [
    "በተለይም",
    "especially",
    "adv",
    "beteleyim"
   ],
   [
    "በአጠቃላይ",
    "in general",
    "adv",
    "beateqalay"
   ],
   [
    "በአጭሩ",
    "in short",
    "adv",
    "bäʾäč̣ru"
   ],
   [
    "እንዲያውም",
    "even, in fact",
    "adv",
    "indiyawim"
   ],
   [
    "የሆነ ሆኖ",
    "nevertheless",
    "phrase",
    "yehone hono"
   ],
   [
    "ያም ሆነ ይሄ",
    "in any case, after all",
    "phrase",
    "yam hone yihe"
   ],
   [
    "በተመሳሳይ",
    "likewise, in the same …",
    "adv",
    "betemesasay"
   ],
   [
    "በዓል",
    "holiday, festival",
    "n",
    "beal"
   ],
   [
    "ገና",
    "Christmas; still, yet",
    "n",
    "gäna"
   ],
   [
    "ፋሲካ",
    "Easter",
    "n",
    "fasika"
   ],
   [
    "ይከበራል",
    "it is celebrated",
    "v",
    "yikeberal"
   ],
   [
    "ባህላዊ",
    "traditional, cultural",
    "adj",
    "bahlawi"
   ],
   [
    "የቱሪስት ወቅት",
    "tourist season",
    "n",
    "yeturist weqit"
   ],
   [
    "ዌብሳይቶች",
    "websites",
    "n",
    "websaytoch"
   ]
  ],
  "grammar": {
   "title": "Signposts in an argument (በእርግጥ, በተለይም, በአጠቃላይ)",
   "summary": "A signpost word tells the reader what the next sentence does: በአጠቃላይ generalises, በተለይም singles out, በአጭሩ sums up.",
   "body": [
    "**በአጠቃላይ** (in general) announces a rule with possible exceptions: **በአጠቃላይ**፣ በማንኛውም የውጭ ሀገር ረዘም ላለ ጊዜ መቆየት፣ ቪዛ አስቀድመው እንዲያገኙ ያስገድዳል (In general, a long stay in any foreign country requires a visa in advance).",
    "**በተለይም** (especially) does the opposite and picks out the strongest case: እነዚህ ዌብሳይቶች **በተለይም** በትምህርቱ ሁኔታ ከፍተኛ ትኩረት አግኝተዋል (These websites have gotten a lot of attention, especially in education).",
    "**በእርግጥ** (of course) admits something the listener already has in mind; a contrast with ነገር ግን often follows, as in the Easter sentence **በእርግጥ** ለዚህ ባህል … መግለጫዎች አሉ፣ **ነገር ግን** …. **እንዲያውም** (even, in fact) goes one step further than expected: ፎቶኖች … **እንዲያውም** በጣም ያንሳሉ!",
    "**የሆነ ሆኖ** (nevertheless) returns to your own line after a detour: **የሆነ ሆኖ**፣ በዓለም ዙሪያ … ቡና የሚጠጣበት ብዙ መንገዶች አሉ. **በአጭሩ** (in short) closes: **በአጭሩ**፣ ለጉዞ … የራስዎን መኪና መጠቀም ጥሩ ነው."
   ],
   "ex": [
    [
     "እነዚህ ዌብሳይቶች በተለይም በትምህርቱ ሁኔታ ከፍተኛ ትኩረት አግኝተዋል።",
     "inezih websaytoch beteleyim betmihritu huneta keftegna tikuret aggnitewal. — These websites have gotten a lot of attention, especially in the education setting."
    ],
    [
     "ለኮረብታ ጣቢያዎች የቱሪስት ወቅት በአጠቃላይ በሕንድ የበጋ ወቅት በጣም ከፍተኛ ነው።",
     "lekorebta tabiyawoch yeturist weqit beateqalay behnid yebega weqit betam keftegna new. — The tourist season for the hill stations generally peaks during the Indian summer."
    ],
    [
     "በአጠቃላይ፣ በማንኛውም የውጭ ሀገር ረዘም ላለ ጊዜ መቆየት፣ ቪዛ አስቀድመው እንዲያገኙ ያስገድዳል።",
     "beateqalay, bemangnawim yewch hager rezem lale gize meqoyet, viza asqedmew indiyagegnu yasgeddal. — In general, staying in any foreign country for an extended period of time will require you to obtain a visa in advance."
    ],
    [
     "በእርግጥ ለዚህ ባህል የክርስቲያን ኃይማኖታዊ መግለጫዎች አሉ፣ ነገር ግን የቅደመ-ክርስትና ፀደይ እና የውልደት የአምልኮ ስርዓትም ሊሆን ይችላል።",
     "beirgit lezih bahil yekristiyan haymanotawi meglechawoch alu, neger gin yeqdeme-kirsitna tsedey ina yewlidet yeamliko siratim lihon yichlal. — There are of course Christian theological explanations for this tradition, but it may well be a pre-Christian Spring and Fertility ritual."
    ],
    [
     "የሆነ ሆኖ፣ በዓለም ዙሪያ ሊጎበኙ የሚገባቸው ቡና የሚጠጣበት ብዙ መንገዶች አሉ።",
     "yehone hono, bealem zuriya ligobegnu yemigebachew buna yemitetabet bizu mengedoch alu. — Nevertheless, there are many distinctive ways of drinking coffee around the world that are worth experiencing."
    ],
    [
     "በአጭሩ፣ ለጉዞ ሲሆን የራስዎን መኪና መጠቀም ጥሩ ነው ግን ይህ በራሱ ለ\"ካምፕ\" አይሆንም።",
     "beachru, leguzo sihon yeraswon mekina meteqem tiru new gin yih berasu le\"kamp\" ayhonim. — In short, using your car is a great way to take a road trip but seldom in itself a way to \"camp\"."
    ]
   ],
   "drills": [
    [
     "Which word opens a general rule (“in general”)?",
     [
      "በአጠቃላይ"
     ]
    ],
    [
     "Which word singles out the strongest case (“especially”)?",
     [
      "በተለይም",
      "በተለይ"
     ]
    ],
    [
     "Which word admits a point (“of course”)?",
     [
      "በእርግጥ"
     ]
    ],
    [
     "Which word introduces a short summary (“in short”)?",
     [
      "በአጭሩ"
     ]
    ],
    [
     "Which two-word phrase means “nevertheless”?",
     [
      "የሆነ ሆኖ"
     ]
    ],
    [
     "Complete with “even, in fact”: ፎቶኖች … በጣም ያንሳሉ!",
     [
      "እንዲያውም"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ፋሲካ ወይስ ገና?",
   "lines": [
    [
     "A",
     "ነገ በዓል ነው። በዓል ትወዳለህ?",
     "nege beal new. beal tiwedaleh? — Tomorrow is a holiday. Do you like holidays?"
    ],
    [
     "B",
     "በአጠቃላይ እወዳለሁ፣ በተለይም ፋሲካ።",
     "beateqalay iwedalehu, beteleyim fasika. — In general I do, especially Easter."
    ],
    [
     "A",
     "እኔ ገና እወዳለሁ። ሙዚቃው ቆንጆ ነው።",
     "ine gena iwedalehu. muziqaw qonjo new. — I like Christmas. The music is beautiful."
    ],
    [
     "B",
     "በእርግጥ ሙዚቃው ቆንጆ ነው። ነገር ግን ፋሲካ ላይ ምግቡ በጣም ጥሩ ነው።",
     "beirgit muziqaw qonjo new. neger gin fasika lay migbu betam tiru new. — Of course the music is beautiful. But at Easter the food is very good."
    ],
    [
     "A",
     "ልክ ነው። እንዲያውም፣ ያለ ምግብ በዓል የለም!",
     "lik new. indiyawim, yale migib beal yelem! — True. In fact, there is no holiday without food!"
    ],
    [
     "B",
     "በአጭሩ፣ ሁለቱም ጥሩ ናቸው።",
     "beachru, huletum tiru nachew. — In short, both are good."
    ],
    [
     "A",
     "ያም ሆነ ይሄ፣ በዓል ከቤተሰብ ጋር ነው።",
     "yam hone yihe, beal kebeteseb gar new. — In any case, a holiday is with the family."
    ]
   ],
   "qs": [
    {
     "q": "Which holiday does B like most?",
     "a": [
      "Easter"
     ]
    },
    {
     "q": "What does B admit about Christmas?",
     "a": [
      "The music is beautiful",
      "Its music is beautiful"
     ]
    },
    {
     "q": "What, according to A, does every holiday need?",
     "a": [
      "Food"
     ]
    },
    {
     "q": "How does B sum up?",
     "a": [
      "Both are good"
     ]
    }
   ]
  },
  "text": {
   "title": "የበዓል ባህሎች",
   "kind": "Article",
   "paras": [
    [
     "የገና በዓል በጣም ጠቃሚ ከሆኑት የክርስትና በዓላት አንዱ ሲሆን የኢየሱስ ልደት ተብሎ ይከበራል። በዓላትን የሚከቡ ብዙዎቹ ባህሎች ከክርስቲያን አማኝ ካልሆኑ አገራት እና ከዓለም ላይ ካሉ በክርስትና ከማያምኑ ሰዎች የተወረሱ ናቸው።",
     "yegena beal betam teqami kehonut yekristina bealat andu sihon yeiyesus lidet teblo yikeberal. bealatin yemikebu bizuwochu bahloch kekristiyan amagn kalhonu agerat ina kealem lay kalu bekristina kemayamnu sewoch yeteweresu nachew. — Christmas is one of the most important holidays of Christianity, and is celebrated as the birthday of Jesus. Many of the traditions surrounding the holiday have been adopted also by non-believers in Christian countries and non-Christians around the world."
    ],
    [
     "የፋሲካ ምሽትን ፀሃይ ስትወጣ ለማየት በሆነ በተጋለጠ ቦታ ነቅቶ የማሳለፍ ባህል አለ።",
     "yefasika mishtin tsehay sitweta lemayet behone betegalete bota neqto yemasalef bahil ale. — There's a tradition to pass the Easter night awake at some exposed point to see the sunrise."
    ],
    [
     "በእርግጥ ለዚህ ባህል የክርስቲያን ኃይማኖታዊ መግለጫዎች አሉ፣ ነገር ግን የቅደመ-ክርስትና ፀደይ እና የውልደት የአምልኮ ስርዓትም ሊሆን ይችላል።",
     "beirgit lezih bahil yekristiyan haymanotawi meglechawoch alu, neger gin yeqdeme-kirsitna tsedey ina yewlidet yeamliko siratim lihon yichlal. — There are of course Christian theological explanations for this tradition, but it may well be a pre-Christian Spring and Fertility ritual."
    ]
   ],
   "qs": [
    {
     "q": "What is celebrated at Christmas?",
     "a": [
      "The birth of Jesus",
      "Jesus’ birth"
     ]
    },
    {
     "q": "Who else has adopted many Christmas traditions?",
     "a": [
      "Non-believers and non-Christians",
      "Non-Christians"
     ]
    },
    {
     "q": "Why do some people stay awake on Easter night?",
     "a": [
      "To see the sunrise"
     ]
    },
    {
     "q": "What other origin may the Easter custom have?",
     "a": [
      "A pre-Christian spring ritual",
      "A pre-Christian ritual"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Figures and trends: በመቶ, አድጓል, ቢያንስ",
  "goal": "Report shares, estimates and changes precisely.",
  "can": [
   "Give shares with በመቶ, ግማሽ and አንድ አራተኛ",
   "Mark a figure as minimum or approximate with ቢያንስ and ያህል",
   "Describe growth and decline with አድጓል and እየቀነሰ"
  ],
  "words": [
   [
    "በመቶ",
    "per cent",
    "adv",
    "bemeto"
   ],
   [
    "ፐርሰንት",
    "per cent",
    "n",
    "persent"
   ],
   [
    "ግማሽ",
    "half",
    "n",
    "gəmaš"
   ],
   [
    "አንድ አራተኛ",
    "a quarter",
    "n",
    "and arategna"
   ],
   [
    "ሁለት ሶስተኛው",
    "two thirds",
    "n",
    "hulet sostegnaw"
   ],
   [
    "ቢያንስ",
    "at least",
    "adv",
    "biyans"
   ],
   [
    "ያህል",
    "about, as much as",
    "adv",
    "yahil"
   ],
   [
    "በግምት",
    "approximately",
    "adv",
    "begmit"
   ],
   [
    "ግምቶች",
    "estimates",
    "n",
    "gimtoch"
   ],
   [
    "አኃዝ",
    "figure, number",
    "n",
    "ahaz"
   ],
   [
    "ብዛት",
    "quantity, number",
    "n",
    "bəzat"
   ],
   [
    "አድጓል",
    "it has grown",
    "v",
    "adgwal"
   ],
   [
    "እየቀነሰ",
    "decreasing",
    "v",
    "iyeqenese"
   ],
   [
    "በከፍተኛ ደረጃ",
    "to a high degree, greatly",
    "adv",
    "bekeftegna dereja"
   ],
   [
    "ሥራ አጥ",
    "unemployed",
    "adj",
    "sira at"
   ]
  ],
  "grammar": {
   "title": "Precise figures: shares, limits and change",
   "summary": "A figure can be exact (በመቶ), a minimum (ቢያንስ) or approximate (ያህል): የሟቾች ቁጥር ቢያንስ 15 ነው means “The death toll is at least 15.”",
   "body": [
    "Shares are built as “from X, N per cent”: **ከ**ቬንዙዌላውያኑ አሥራ ስምንት **በመቶ የሚሆኑት** ሥራ አጥ ሲሆኑ (eighteen per cent of Venezuelans are unemployed). የሚሆኑት, “those who amount to”, turns the figure into a group of people that can be the subject. The loan **ፐርሰንት** has the same meaning as በመቶ.",
    "Limits and estimates stand next to the number. **ቢያንስ** comes before it: **ቢያንስ** 15. **ያህል** comes after it: 800 ሚሊዮን **ያህል** (as many as 800 million). A range uses ከ … እስከ …: **ከ** 340 ሚሊዮን **እስከ** 500 ሚሊዮን.",
    "Change over a period uses a completed verb with the size of the change in front: የቻይና የኢኮኖሚ ስፋት **ለ90 ጊዜ አድጓል** (has grown by 90 times); አማራጮች ብዛት **በከፍተኛ ደረጃ አድጓል** (the number of options has grown greatly).",
    "A change still going on is written as እየ- + verb + ይሄዳል, “goes on …ing”: መመሳሰል **እየቀነሰ ይሄዳል** (the resemblance becomes less and less). Forecasts are kept at a distance with ተብሎ ይጠበቃል, “it is expected that”: ይህ አኃዝ ከፍ ሊል ይችላል **ተብሎ ይጠበቃል**."
   ],
   "ex": [
    [
     "የሟቾች ቁጥር ቢያንስ 15 ነው ፣ ይህ አኃዝ ከፍ ሊል ይችላል ተብሎ ይጠበቃል።",
     "yemwachoch qutir biyans 15 new , yih ahaz kef lil yichlal teblo yitebeqal. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "ከዛ በኋላ፣ የቻይና የኢኮኖሚ ስፋት ለ90 ጊዜ አድጓል።",
     "keza behwala, yechayna yeikonomi sifat le90 gize adgwal. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "ባለፉት 20 ዓመታት ውስጥ በአፕታውን ቻርሎት፣ ውስጥ ለልጆች ተስማሚ የሆኑ አማራጮች ብዛት በከፍተኛ ደረጃ አድጓል።",
     "balefut 20 ametat wist beaptawin charlot, wist leljoch tesmami yehonu amarachoch bizat bekeftegna dereja adgwal. — In the past 20 years, the amount of child-friendly options in Uptown Charlotte has grown exponentially."
    ],
    [
     "ከ 340 ሚሊዮን እስከ 500 ሚሊዮን ተናጋሪዎች የሚገመቱ ሲሆን፣ 800 ሚሊዮን ያህል የሚሆኑት ሰዎች ቋንቋውን ይረዳሉ።",
     "ke 340 miliyon iske 500 miliyon tenagariwoch yemigemetu sihon, 800 miliyon yahil yemihonut sewoch qwanqwawin yiredalu. — Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language."
    ],
    [
     "ከቬንዙዌላውያኑ አሥራ ስምንት በመቶ የሚሆኑት ሥራ አጥ ሲሆኑ የተቀጠሩትም አብዛኞቹ መደበኛ ባልሆነ ኢኮኖሚ ውስጥ ይሰራሉ።",
     "kevenzuwelawyanu asra simnit bemeto yemihonut sira at sihonu yeteqeterutim abzagnochu medebegna balhone ikonomi wist yiseralu. — Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "በጊዜ ሂደት፣ አዲሱ ህዝብ አዲሱን አካባቢውን መልመድ ሲጀምር፣ ከሌሎች ህዝቦች ጋር ያላቸው መመሳሰል እየቀነሰ ይሄዳል።",
     "begize hidet, adisu hizib adisun akababiwin melmed sijemir, keleloch hizboch gar yalachew memesasel iyeqenese yihedal. — Over time, as the new population begins to adapt to their new environment, they start to look less and less like the other population."
    ]
   ],
   "drills": [
    [
     "Say “at least 15” (digits are fine).",
     [
      "ቢያንስ 15"
     ]
    ],
    [
     "Say “eighteen per cent” in words.",
     [
      "አሥራ ስምንት በመቶ",
      "አስራ ስምንት በመቶ"
     ]
    ],
    [
     "Complete with “has grown”: ብዛት በከፍተኛ ደረጃ …",
     [
      "አድጓል",
      "ብዛት በከፍተኛ ደረጃ አድጓል"
     ]
    ],
    [
     "Say “as many as 800 million”.",
     [
      "800 ሚሊዮን ያህል"
     ]
    ],
    [
     "Complete with “decreasing”: መመሳሰል … ይሄዳል።",
     [
      "እየቀነሰ"
     ]
    ],
    [
     "Say “a quarter” (two words).",
     [
      "አንድ አራተኛ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ቁጥሮቹ ምን ይላሉ?",
   "lines": [
    [
     "A",
     "አዲሱን ሪፖርት አየህ?",
     "adisun riport ayeh? — Did you see the new report?"
    ],
    [
     "B",
     "አዎ። የተማሪዎች ብዛት በከፍተኛ ደረጃ አድጓል።",
     "awo. yetemariwoch bizat bekeftegna dereja adgwal. — Yes. The number of students has grown greatly."
    ],
    [
     "A",
     "ስንት በመቶ አድጓል?",
     "sint bemeto adgwal? — By what per cent has it grown?"
    ],
    [
     "B",
     "ቢያንስ ሃያ በመቶ። ግን ይህ ግምት ነው።",
     "biyans haya bemeto. gin yih gimt new. — At least twenty per cent. But this is an estimate."
    ],
    [
     "A",
     "የአስተማሪዎች ቁጥርስ? እሱም አድጓል?",
     "yeastemariwoch qutris? isum adgwal? — And the number of teachers? Has it grown too?"
    ],
    [
     "B",
     "ቁጥሩ እየቀነሰ ነው። ችግሩ ይህ ነው።",
     "qutru iyeqenese new. chigru yih new. — The number is decreasing. That is the problem."
    ],
    [
     "A",
     "ስለዚህ አዲስ አስተማሪዎች ያስፈልጋሉ።",
     "silezih adis astemariwoch yasfelgalu. — So new teachers are needed."
    ]
   ],
   "qs": [
    {
     "q": "What has grown greatly?",
     "a": [
      "The number of students",
      "Students"
     ]
    },
    {
     "q": "By how much, at least?",
     "a": [
      "Twenty per cent",
      "20 per cent"
     ]
    },
    {
     "q": "What is falling?",
     "a": [
      "The number of teachers",
      "Teachers"
     ]
    },
    {
     "q": "What conclusion does A draw?",
     "a": [
      "New teachers are needed"
     ]
    }
   ]
  },
  "text": {
   "title": "ሂንዲ ስንት ተናጋሪዎች አሉት?",
   "kind": "Article",
   "paras": [
    [
     "ምን ያህል ሰዎች ሂንዲ እንደሚናገሩ እጅግ የሚለያዩ ግምቶች አሉ። በዓለም ላይ በብዛት ከሚነገሩ ከሁለተኛ እስከ በአራተኛ ቋንቋ መካከል እንደሆነ ይገመታል።",
     "min yahil sewoch hindi indeminageru ijig yemileyayu gimtoch alu. bealem lay bebzat keminegeru kehuletegna iske bearategna qwanqwa mekakel indehone yigemetal. — There are varying estimates for how many people speak Hindi. It is estimated to be between the second and fourth most commonly spoken language in the world."
    ],
    [
     "በጣም በቅርብ የሚዛመዱ ዘዬዎች መቆጠር ወይም አለመቆጠር መሠረት የተወላጅ ተናጋሪዎች ብዛት ይለያያል። ከ 340 ሚሊዮን እስከ 500 ሚሊዮን ተናጋሪዎች የሚገመቱ ሲሆን፣ 800 ሚሊዮን ያህል የሚሆኑት ሰዎች ቋንቋውን ይረዳሉ።",
     "betam beqrib yemizamedu zeyewoch meqoter weyim alemeqoter meseret yetewelaj tenagariwoch bizat yileyayal. ke 340 miliyon iske 500 miliyon tenagariwoch yemigemetu sihon, 800 miliyon yahil yemihonut sewoch qwanqwawin yiredalu. — The number of native speakers varies depending on whether or not very closely related dialects are counted. Estimates range from 340 million to 500 million speakers, and as many as 800 million people can understand the language."
    ],
    [
     "ህንዲኛ እና ኡርዱ በመዝገበ ቃላታቸው ተመሳሳይ ነገር ግን በጽሁፍ የተለያዩ ናቸው; በሁሉም ንግግሮች፣ የሁለቱም ቋንቋ ተናጋሪዎች ብዙ ጊዜ መግባባት ይችላሉ።",
     "hindigna ina urdu bemezgebe qalatachew temesasay neger gin betshuf yeteleyayu nachew; behulum niggiroch, yehuletum qwanqwa tenagariwoch bizu gize megbabat yichlalu. — Hindi and Urdu are similar in vocabulary but different in script; in everyday conversations, speakers of both languages can usually understand each other."
    ]
   ],
   "qs": [
    {
     "q": "Where is Hindi estimated to rank among the world’s languages?",
     "a": [
      "Between second and fourth",
      "Second to fourth"
     ]
    },
    {
     "q": "What does the number of native speakers depend on?",
     "a": [
      "Whether closely related dialects are counted",
      "Which dialects are counted"
     ]
    },
    {
     "q": "How many people can understand the language?",
     "a": [
      "As many as 800 million",
      "800 million"
     ]
    },
    {
     "q": "How do Hindi and Urdu differ most clearly?",
     "a": [
      "In writing",
      "In script"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Building long sentences with ሲሆን",
  "goal": "Follow and write the long descriptive sentences of Amharic reference prose.",
  "can": [
   "Join two facts about one subject with ሲሆን … ነው",
   "Set two measurements side by side with ሲሆን … ደግሞ",
   "Describe a place: size, position and surroundings in one sentence"
  ],
  "words": [
   [
    "ሲሆን",
    "being; while it is (joins two facts)",
    "conj",
    "sihon"
   ],
   [
    "ዋልታ",
    "pole (of the earth)",
    "n",
    "walta"
   ],
   [
    "ይከብባል",
    "it surrounds",
    "v",
    "yikebbal"
   ],
   [
    "ጥንታዊ",
    "ancient",
    "adj",
    "ṭəntawi"
   ],
   [
    "ስልጣኔ",
    "civilisation",
    "n",
    "səlṭane"
   ],
   [
    "ሸለቆ",
    "valley, canyon",
    "n",
    "šäläḳo"
   ],
   [
    "ውፍረት",
    "thickness",
    "n",
    "wəfrät"
   ],
   [
    "ከፍታ",
    "height, altitude",
    "n",
    "käfta"
   ],
   [
    "ቁመት",
    "height, length",
    "n",
    "qumet"
   ],
   [
    "ስፋት",
    "width, area",
    "n",
    "səfat"
   ],
   [
    "ማማዎች",
    "towers",
    "n",
    "mamawoch"
   ],
   [
    "ምድረ በዳ",
    "wilderness, desert",
    "n",
    "midre beda"
   ],
   [
    "አምባ",
    "plateau",
    "n",
    "amba"
   ],
   [
    "የተሸፈነ",
    "covered",
    "adj",
    "yeteshefene"
   ],
   [
    "ጎብኚዎች",
    "visitors",
    "n",
    "gobgniwoch"
   ]
  ],
  "grammar": {
   "title": "Chaining facts with ሲሆን",
   "summary": "ሲሆን closes the first fact without ending the sentence: አንታርክቲካ በምድር ላይ በጣም ቀዝቃዛ ቦታ ሲሆን … “Antarctica is the coldest place on Earth, and …”",
   "body": [
    "ሲሆን is literally “when it is”, but in reference prose it simply joins: “X is A, and it also …”. The final verb closes both halves: አንታርክቲካ በምድር ላይ በጣም ቀዝቃዛ ቦታ **ሲሆን**፣ የደቡብ ዋልታ ዙሪያን **ይከብባል**.",
    "The first half may itself end in a verb form; ሲሆን then follows it: ከሆነው የላቲን ቃል **የመጣ ሲሆን** ትንሽ ክፍል ማለት ነው (it comes from the Latin word …, which means “small room”).",
    "To set two figures against each other, add **ደግሞ** in the second half: በአቅራቢያው በኩል 70 ኪሜ ውፍረት ያለው **ሲሆን** በርቀት በኩል **ደግሞ** 100 ኪሜ ነው (70 km thick on the near side and 100 km on the far side).",
    "After a past form with ነበር, the link is **የነበረ ሲሆን** (had been, and): ተንሰራፍቶ **የነበረ ሲሆን** ስሙንም ያገኘው ከዚያው ነው. When you read a long sentence, find ሲሆን first and translate it as a full stop; then look for the subject, which usually stays the same."
   ],
   "ex": [
    [
     "አንታርክቲካ በምድር ላይ በጣም ቀዝቃዛ ቦታ ሲሆን፣ የደቡብ ዋልታ ዙሪያን ይከብባል።",
     "antarkitika bemdir lay betam qezqaza bota sihon, yedebub walta zuriyan yikebbal. — Antarctica is the coldest place on Earth, and surrounds the South Pole."
    ],
    [
     "ሴል የሚለው ቃል ሴላ ከሆነው የላቲን ቃል የመጣ ሲሆን ትንሽ ክፍል ማለት ነው።",
     "sel yemilew qal sela kehonew yelatin qal yemeta sihon tinsh kifil malet new. — Cell comes from the Latin word cella which means small room."
    ],
    [
     "ሳንስክሪት ጥንታዊ ቋንቋ ሲሆን በአውሮፓ ከሚነገር የላቲን ቋንቋ ጋር ሊወዳደር የሚችል ነው።",
     "sansikrit tintawi qwanqwa sihon beawropa kemineger yelatin qwanqwa gar liwedader yemichil new. — Sanskrit is an ancient language and is comparable to the Latin language spoken in Europe."
    ],
    [
     "ጠርዙ በአቅራቢያው በኩል 70 ኪሜ ውፍረት ያለው ሲሆን በርቀት በኩል ደግሞ 100 ኪሜ.ነው።",
     "terzu beaqrabiyaw bekul 70 kime wifret yalew sihon berqet bekul degmo 100 kime.new. — The crust is about 70 km thick on the near side and 100 km thick on the far side."
    ],
    [
     "ስልጣኔው በኢንደስ ወንዝ ሸለቆዎች ውስጥ ተንሰራፍቶ የነበረ ሲሆን ስሙንም ያገኘው ከዚያው ነው።",
     "siltanew beindes wenz sheleqowoch wist tenserafto yenebere sihon simunim yagegnew keziyaw new. — The civilisation flourished in the basins of the Indus River wherefore it derives its name."
    ],
    [
     "ሁለቱ ማማዎች ከፍታቸው 83 ሜትር ነው፣ ቁመቱ 378 ሜትር ሲሆን 3.50 ሜትር ስፋት ያለው ሁለት መንገድ አለው።",
     "huletu mamawoch keftachew 83 metir new, qumetu 378 metir sihon 3.50 metir sifat yalew hulet menged alew. — The two towers rise to a height of 83 meters, it's 378 meters long and it has two lanes of 3.50 m wide."
    ]
   ],
   "drills": [
    [
     "Which word joins the two facts in “Antarctica is the coldest place …, and surrounds the South Pole”?",
     [
      "ሲሆን"
     ]
    ],
    [
     "Complete with “surrounds”: የደቡብ ዋልታ ዙሪያን …",
     [
      "ይከብባል",
      "የደቡብ ዋልታ ዙሪያን ይከብባል"
     ]
    ],
    [
     "Say “an ancient language” (two words).",
     [
      "ጥንታዊ ቋንቋ"
     ]
    ],
    [
     "Complete the contrast with “on the other hand, and”: በርቀት በኩል … 100 ኪሜ ነው።",
     [
      "ደግሞ"
     ]
    ],
    [
     "Join “it comes from” to the next fact (two words): ከላቲን ቃል …",
     [
      "የመጣ ሲሆን"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "የትኛው ሀገር?",
   "lines": [
    [
     "A",
     "ስለ አንድ ቦታ ንገረኝ።",
     "sile and bota nigeregn. — Tell me about a place."
    ],
    [
     "B",
     "እሺ። በጣም ቀዝቃዛ ቦታ ሲሆን በጣም ሰፊ ነው።",
     "ishi. betam qezqaza bota sihon betam sefi new. — OK. It’s a very cold place, and it’s very large."
    ],
    [
     "A",
     "ካናዳ ነው?",
     "kanada new? — Is it Canada?"
    ],
    [
     "B",
     "አይደለም። ከተማ የለም። በበጋ ጥቂት ሰዎች አሉ።",
     "aydelem. ketema yelem. bebega tiqit sewoch alu. — No. There is no town. In summer there are a few people."
    ],
    [
     "A",
     "በክረምትስ? ምን አለ?",
     "bekremtis? min ale? — And in winter? What is there?"
    ],
    [
     "B",
     "በክረምት በጣም ጨለማ ሲሆን ጎብኚዎች የሉም።",
     "bekremt betam chelema sihon gobgniwoch yelum. — In winter it is very dark, and there are no visitors."
    ],
    [
     "A",
     "አንታርክቲካ ነው!",
     "antarkitika new! — It’s Antarctica!"
    ],
    [
     "B",
     "ልክ ነው።",
     "lik new. — It's correct."
    ]
   ],
   "qs": [
    {
     "q": "What is A’s first guess?",
     "a": [
      "Canada"
     ]
    },
    {
     "q": "Who is there in summer?",
     "a": [
      "A few people"
     ]
    },
    {
     "q": "What is winter like there?",
     "a": [
      "Very dark",
      "Dark, with no visitors"
     ]
    },
    {
     "q": "Which place is it?",
     "a": [
      "Antarctica"
     ]
    }
   ]
  },
  "text": {
   "title": "አንታርክቲካ",
   "kind": "Article",
   "paras": [
    [
     "አንታርክቲካ በምድር ላይ በጣም ቀዝቃዛ ቦታ ሲሆን፣ የደቡብ ዋልታ ዙሪያን ይከብባል።",
     "antarkitika bemdir lay betam qezqaza bota sihon, yedebub walta zuriyan yikebbal. — Antarctica is the coldest place on Earth, and surrounds the South Pole."
    ],
    [
     "የጎብኚዎች ጉብኝት ብዙ ገንዘብ የሚጠይቅ፣ የአካል ብቃት የሚያስፈልገው፣ በበጋ ከኖቬምበር - ፌብራሪ ብቻ ሊካሄድ የሚችል እና በአብዛኛው ከፔኒንሱላ፣ ከደሴቶች እና ከሮስ ባህር የማይወጣ ነው። በአብዛኛው በእነዚያ አካባቢዎች ሁለት ሺህ ሰራተኞች በበጋ በአራት ደርዘን የሚሆኑ መሰረቶች/መጠሊያዎች እዚህ ይኖራሉ፡ አነስተኛ ቁጥር ያላቸው በክረምት እዚህ ይቆያሉ።",
     "yegobgniwoch gubgnit bizu genzeb yemiteyq, yeakal biqat yemiyasfelgew, bebega kenovember - febrari bicha likahed yemichil ina beabzagnaw kepeninsula, kedesetoch ina keros bahir yemayweta new. beabzagnaw beineziya akababiwoch hulet shih serategnoch bebega bearat derzen yemihonu meseretoch/meteliyawoch izih yinoralu  anestegna qutir yalachew bekremt izih yiqoyalu. — Tourist visits are costly, demand physical fitness, can only take place in summer Nov-Feb, and are largely limited to the Peninsula, Islands and Ross Sea. A couple of thousand staff live here in summer in some four dozen bases mostly in those areas; a small number stay over winter."
    ],
    [
     "ከዳርቻ ገባ ያለው የአንታርክቲካ መሬት በ 2-3 ኪሜ በረዶ የተሸፈነ ምድረ በዳ አምባ ነው። አንዳንድ ጊዜ የአየር ጉዞዎች ባለሙያዎች፣ በተራራ ለመወጣጣት ወይም ወደ ፖሉ ለመድረስ በመሬት ይሄዳሉ፤ ይህም ትልቅ ጣቢያ አለው።",
     "kedarcha geba yalew yeantarkitika meret be 2-3 kime beredo yeteshefene midre beda amba new. andand gize yeayer guzowoch balemuyawoch, beterara lemewetatat weyim wede polu lemedres bemeret yihedalu; yihim tiliq tabiya alew. — Inland Antarctica is a desolate plateau covered by 2-3 km of ice. Occasional specialist air tours go inland, for mountaineering or to reach the Pole, which has a large base."
    ]
   ],
   "qs": [
    {
     "q": "When can tourists visit?",
     "a": [
      "In summer",
      "November to February"
     ]
    },
    {
     "q": "Besides money, what does a visit demand?",
     "a": [
      "Physical fitness",
      "Fitness"
     ]
    },
    {
     "q": "About how many staff live there in summer?",
     "a": [
      "Two thousand",
      "A couple of thousand"
     ]
    },
    {
     "q": "What covers the inland plateau?",
     "a": [
      "2–3 km of ice",
      "Ice"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Holding a text together: ይህም, እነዚህም",
  "goal": "Refer back to a whole statement, a group or a name so that paragraphs hang together.",
  "can": [
   "Comment on a whole statement with ይህም",
   "Pick up a group just mentioned with እነዚህም or እንደነዚህ ያሉት",
   "Explain a name with ይህም ማለት"
  ],
  "words": [
   [
    "ይህም",
    "and this, which",
    "conj",
    "yihim"
   ],
   [
    "እነዚህም",
    "and these, who",
    "conj",
    "inezihim"
   ],
   [
    "እንደነዚህ ያሉት",
    "such (things) as these",
    "phrase",
    "indenezih yalut"
   ],
   [
    "ፊደል",
    "alphabet, letter",
    "n",
    "fidäl"
   ],
   [
    "ንጉስ",
    "king",
    "n",
    "nəgus"
   ],
   [
    "የግዛት ዘመን",
    "reign",
    "n",
    "yegzat zemen"
   ],
   [
    "ተፈጠረ",
    "it was created, it happened",
    "v",
    "tefetere"
   ],
   [
    "ሰየመው",
    "he named it",
    "v",
    "seyemew"
   ],
   [
    "መመሪያ",
    "instruction, guide",
    "n",
    "mämäriya"
   ],
   [
    "ትክክለኛ",
    "correct, exact",
    "adj",
    "tikkilegna"
   ],
   [
    "ድምጾች",
    "sounds",
    "n",
    "dimtsoch"
   ],
   [
    "መፍትሄ",
    "solution",
    "n",
    "meftihe"
   ],
   [
    "ያተኮረ",
    "focused",
    "adj",
    "yatekore"
   ],
   [
    "ጀልባዎች",
    "boats",
    "n",
    "jelbawoch"
   ],
   [
    "ሕገ-መንግስቱን",
    "the constitution (as object)",
    "n",
    "hige-mengistun"
   ]
  ],
  "grammar": {
   "title": "Referring back with ይህም and እነዚህም",
   "summary": "ይህም takes up everything just said: … ይህም ማለት “ለሕዝቡ መመሪያ ትክክለኛ ድምጾች” ማለት ነው, “which means ‘the correct sounds for the instruction of the people’”.",
   "body": [
    "**ይህም** is ይህ (this) + -ም. After a comma it refers to the whole preceding statement, like English “which”: እራስዎን እንደ እጽ አስተላላፊ ሆነው ሊያገኙት ይችላሉ፣ **ይህም** ብዙ ችግር ውስጥ ያስገባዎታል (… which will land you in a great deal of trouble).",
    "In brackets or after a comma, **ይህም** … ስለ- … **ነው** gives the reason for what was said: ብዙ ሰዎች ቦታ የሚያስይዙት አስቀድመው ነው (**ይህም** ጀልባዎች … ሙሉ **ስለሚሆኑ ነው**).",
    "For people or things in the plural use **እነዚህም**: ሌላ ጎሳ ይገኝ የነበር ሲሆን **እነዚህም** ከኒውዚላንድ ተሰደው የመጡ … ነበሩ (these were people who had migrated from New Zealand). **እንደነዚህ ያሉት ነገሮች** (such things) gathers up a whole list.",
    "A report can be summed up and quoted with **ይህም** … **የሚል ነበር**: ይህ ከቀደሙት ሪፖርቶች ጋር ይቃረናል፣ **ይህም** … **የሚል ነበር** (this contradicts earlier reports, which said that …)."
   ],
   "ex": [
    [
     "እሱ በመጀመሪያ የሃንጉልን ፊደል ሐንሚን ጆንጂዬም ብሎ ሰየመው፣ ይህም ማለት “ለሕዝቡ መመሪያ ትክክለኛ ድምጾች” ማለት ነው።",
     "isu bemejemeriya yehangulin fidel hanmin jonjiyem bilo seyemew, yihim malet “lehzibu memeriya tikkilegna dimtsoch” malet new. — He originally named the Hangeul alphabet Hunmin Jeongeum, which means \"the correct sounds for the instruction of the people\"."
    ],
    [
     "እርስዎ ሳያውቁ እራስዎን እንደ እጽ አስተላላፊ ሆነው ሊያገኙት ይችላሉ፣ ይህም ብዙ ችግር ውስጥ ያስገባዎታል።",
     "irsiwo sayawqu iraswon inde its astelalafi honew liyagegnut yichlalu, yihim bizu chigir wist yasgebawotal. — You could find yourself being used as a drug carrier without your knowledge, which will land you in a great deal of trouble."
    ],
    [
     "ብዙ ሰዎች ቦታ የሚያስይዙት አስቀድመው ነው (ይህም ጀልባዎች ስራ በሚበዛባቸው ወራቶች በተለምዶ ሙሉ ስለሚሆኑ ነው)።",
     "bizu sewoch bota yemiyasyizut asqedmew new (yihim jelbawoch sira bemibezabachew weratoch betelemdo mulu silemihonu new). — Most people book their place well in advance (as the boats are usually full during the high season)."
    ],
    [
     "በChatham ደሴቶች ላይ ሌላ ጎሳ ይገኝ የነበር ሲሆን እነዚህም ከኒውዚላንድ ተሰደው የመጡ የMaori ጎሳ ነበሩ።",
     "beChatham desetoch lay lela gosa yigegn yeneber sihon inezihim keniwziland tesedew yemetu yeMaori gosa neberu. — There was also another tribe on the Chatham islands these were Maori who migrated away from New Zealand."
    ],
    [
     "እንደነዚህ ያሉት ነገሮች የተለዩ ስርዓቶች ሆነዋል ፣ ይህም ለእውነተኛ የሕይወት ችግሮች መፍትሄ መስጠት ላይ ያተኮረ ነው።",
     "indenezih yalut negeroch yeteleyu siratoch honewal , yihim leiwnetegna yehyiwet chigroch meftihe mestet lay yatekore new. — Such things have become separate disciplines, which focus on providing solutions to real life problems."
    ],
    [
     "ይህ ከቀደሙት ሪፖርቶች ጋር ይቃረናል ፣ ይህም ለሁለተኛ ዙር መሰረዝ ሕገ-መንግስቱን ይፃረራል የሚል ነበር።",
     "yih keqedemut riportoch gar yiqarenal , yihim lehuletegna zur meserez hige-mengistun yitsareral yemil neber. — This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution."
    ]
   ],
   "drills": [
    [
     "Which word means “which” when it refers to a whole statement?",
     [
      "ይህም"
     ]
    ],
    [
     "Which word refers back to several people (“and these”)?",
     [
      "እነዚህም"
     ]
    ],
    [
     "Say “such things” (three words).",
     [
      "እንደነዚህ ያሉት ነገሮች"
     ]
    ],
    [
     "Introduce the meaning of a name: “which means” (two words).",
     [
      "ይህም ማለት"
     ]
    ],
    [
     "Say “correct sounds” (two words).",
     [
      "ትክክለኛ ድምጾች"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "የስሙ ትርጉም",
   "lines": [
    [
     "A",
     "ስምህ ማን ነው?",
     "simih man new? — What is your name?"
    ],
    [
     "B",
     "ስሜ አዲስ ነው፣ ይህም ጥሩ ትርጉም አለው።",
     "sime adis new, yihim tiru tirgum alew. — My name is Addis, which has a good meaning."
    ],
    [
     "A",
     "ምን ማለት ነው?",
     "min malet new? — What does it mean?"
    ],
    [
     "B",
     "በእንግሊዝኛ “new” ማለት ነው።",
     "beingilizgna “new” malet new. — In English it means “new”."
    ],
    [
     "A",
     "በጣም ቆንጆ ስም ነው። ቤተሰቦችህስ?",
     "betam qonjo sim new. betesebochhis? — It’s a very beautiful name. And your family?"
    ],
    [
     "B",
     "ሁለት እህቶች አሉኝ። እነዚህም ተማሪዎች ናቸው።",
     "hulet ihtoch alugn. inezihim temariwoch nachew. — I have two sisters. They are students."
    ],
    [
     "A",
     "እኔ አንድ ወንድም አለኝ፣ ይህም በጣም ጥሩ ነው!",
     "ine and wendim alegn, yihim betam tiru new! — I have one brother, which is very good!"
    ]
   ],
   "qs": [
    {
     "q": "What is B’s name?",
     "a": [
      "Addis",
      "Adis"
     ]
    },
    {
     "q": "What does the name mean?",
     "a": [
      "New"
     ]
    },
    {
     "q": "What do B’s sisters do?",
     "a": [
      "They are students",
      "Students"
     ]
    }
   ]
  },
  "text": {
   "title": "የኮሪያ ፊደል",
   "kind": "Article",
   "paras": [
    [
     "በታዋቂ ዕለታዊ አጠቃቀም ሃንጉል ሆን ተብሎ የተፈጠረ ብቸኛ ፊደል ነው። ፊደሉ በ 1444 በንጉስ ሴጆንግ የግዛት ዘመን (1418 - 1450) ተፈጠረ።",
     "betawaqi iletawi ateqaqem hangul hon teblo yetefetere bichegna fidel new. fidelu be 1444 bengus sejong yegzat zemen (1418 - 1450) tefetere. — Hangeul is the only purposely invented alphabet in popular daily use. The alphabet was invented in 1444 during the reign of King Sejong (1418 - 1450)."
    ],
    [
     "ንጉስ ሴጆንግ የ ጆሴን ዳይነስቲይ አራተኛ ንጉስ ነበር እናም እጅግ ከፍ ካሉ ሰዎች መካከል አንዱ ነው።",
     "nigus sejong ye josen daynestiy arategna nigus neber inam ijig kef kalu sewoch mekakel andu new. — King Sejong was the fourth king of the Joseon Dynasty and is one of the most highly regarded."
    ],
    [
     "እሱ በመጀመሪያ የሃንጉልን ፊደል ሐንሚን ጆንጂዬም ብሎ ሰየመው፣ ይህም ማለት “ለሕዝቡ መመሪያ ትክክለኛ ድምጾች” ማለት ነው።",
     "isu bemejemeriya yehangulin fidel hanmin jonjiyem bilo seyemew, yihim malet “lehzibu memeriya tikkilegna dimtsoch” malet new. — He originally named the Hangeul alphabet Hunmin Jeongeum, which means \"the correct sounds for the instruction of the people\"."
    ]
   ],
   "qs": [
    {
     "q": "In what way is Hangeul unique among alphabets in daily use?",
     "a": [
      "It was purposely invented",
      "Purposely created"
     ]
    },
    {
     "q": "When was it invented?",
     "a": [
      "1444",
      "In 1444"
     ]
    },
    {
     "q": "Which king of the dynasty was Sejong?",
     "a": [
      "The fourth"
     ]
    },
    {
     "q": "What does the original name mean?",
     "a": [
      "The correct sounds for the instruction of the people",
      "Correct sounds for the people’s instruction"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "The academic voice: ጥናቶች እንደሚያመለክቱት",
  "goal": "Present findings and theories with their source and at the right distance.",
  "can": [
   "Introduce evidence with እንደሚያሳየው and እንደሚያመለክቱት",
   "Say that a theory contradicts or supports a claim",
   "Report a general assumption with ተብሎ ይታሰባል"
  ],
  "words": [
   [
    "ጥናት",
    "study, research",
    "n",
    "ṭənat"
   ],
   [
    "ጥናቶች",
    "studies",
    "n",
    "tinatoch"
   ],
   [
    "ተመራማሪዎች",
    "researchers",
    "n",
    "temeramariwoch"
   ],
   [
    "ሳይንቲስቶች",
    "scientists",
    "n",
    "saynitistoch"
   ],
   [
    "ምሁራን",
    "scholars",
    "n",
    "mihuran"
   ],
   [
    "ፅንሰ ሐሳብ",
    "theory, concept",
    "n",
    "tsinse hasab"
   ],
   [
    "ሐሳብ",
    "idea, claim",
    "n",
    "ḥäsab"
   ],
   [
    "ይቃረናል",
    "it contradicts",
    "v",
    "yiqarenal"
   ],
   [
    "እንደሚያሳየው",
    "as … shows",
    "v",
    "indemiyasayew"
   ],
   [
    "እንደሚያመለክቱት",
    "as … indicate",
    "v",
    "indemiyamelektut"
   ],
   [
    "ተብሎ ይታሰባል",
    "it is supposed, it is assumed",
    "phrase",
    "teblo yitasebal"
   ],
   [
    "ግንኙነት",
    "relationship, connection",
    "n",
    "gənñunät"
   ],
   [
    "ተሞክሮ",
    "experience",
    "n",
    "temokro"
   ],
   [
    "ፍላጎቶች",
    "needs, desires, interests",
    "n",
    "filagotoch"
   ],
   [
    "ተጠንቷል",
    "it has been studied",
    "v",
    "tetentwal"
   ]
  ],
  "grammar": {
   "title": "Citing evidence: እንደሚያሳየው, እንደሚያመለክቱት, ተብሎ ይታሰባል",
   "summary": "Name the source, then እንደሚ- + verb: አንዳንድ ጥናቶች እንደሚያመለክቱት … “Some studies suggest that …”",
   "body": [
    "The frame is source + **እንደሚ-** verb + **-ው** (one source) or **-ት** (several): የእርሱ ጥናት **እንደሚያሳየው** (his research shows) and አንዳንድ ጥናቶች **እንደሚያመለክቱት** (some studies suggest). The finding follows as an ordinary sentence. The choice of verb matters: ማሳየት “show” is stronger than ማመልከት “point to”.",
    "A theory or claim that is contradicted takes -ን before **ይቃረናል**: ይህ ፅንሰ ሐሳብ … **የሚለውን ሐሳብ ይቃረናል** (this theory contradicts the claim that …). የሚለውን ሐሳብ, “the idea that says”, lets you quote a claim without adopting it.",
    "A general assumption without a named author is **ተብሎ ይታሰባል**: … ሁሉንም አስፈላጊ ነገሮች ይሰጣል **ተብሎ ይታሰባል** (foster care is supposed to provide all the necessities). The reader hears that the writer does not vouch for it.",
    "Impersonal passives keep the researcher out of sight: ጊዜ በእምነት፣ በፍልስፍናና በሳይንስ ምሁራን ለሺ አመታት **ተጠንቷል** (time has been studied by religious, philosophical and scientific scholars for thousands of years)."
   ],
   "ex": [
    [
     "የእርሱ ጥናት እንደሚያሳየው ሆርሞን ከተሰጠ የሕፃኑን የፅንስ የሳንባ ብስለት ያፋጥናል።",
     "yeirsu tinat indemiyasayew hormon ketesete yehtsanun yetsnis yesanba bislet yafatnal. — His research showed that if a hormone was administered it would speed up the baby's foetal lung maturation."
    ],
    [
     "አንዳንድ ጥናቶች እንደሚያመለክቱት በሽታው ዓለም አቀፍ ወረርሽኝ ከመሆኑ በፊት ገዳይነቱ ያነሰ መሆን አለበት፤ የሚለውን ተገነዘበ።",
     "andand tinatoch indemiyamelektut beshtaw alem aqef werershign kemehonu befit gedaynetu yanese mehon alebet; yemilewin tegenezebe. — Some studies suggest that the disease must become less lethal before it can cause a global epidemic, he noted."
    ],
    [
     "ይህ ፅንሰ ሐሳብ ጨረቃ በሥነ ምድራዊ ዑደት ውስጥ ምንም ሚና የለውም የሚለውን ሐሳብ ይቃረናል።",
     "yih tsinse hasab chereqa besne midrawi udet wist minim mina yelewim yemilewin hasab yiqarenal. — This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ],
    [
     "እነዚህ ፅንሰ-ሀሳቦች እንደሚያመለክቱት ሰዎች ወደ አዋቂነት ሲያድጉ በውስጣቸው የተቀየሱ የተወሰኑ ፍላጎቶች እና/ወይም ምኞቶች ያሏቸው ናቸው።",
     "inezih tsinse-hasaboch indemiyamelektut sewoch wede awaqinet siyadgu bewsitachew yeteqeyesu yetewesenu filagotoch ina/weyim mignotoch yalwachew nachew. — These theories suggest that people have certain needs and/or desires which have been internalized as they mature to adulthood."
    ],
    [
     "የአሳዳጊዎች እንክብካቤ ከዚህ ቀደም በተወሰዱበት ቤት ውስጥ የጎደላቸውን ሁሉንም አስፈላጊ ነገሮች ይሰጣል ተብሎ ይታሰባል።",
     "yeasadagiwoch inkibkabe kezih qedem betewesedubet bet wist yegodelachewin hulunim asfelagi negeroch yisetal teblo yitasebal. — Foster care is supposed to provide all the necessities that were lacking in the home they were previously taken from."
    ],
    [
     "ጊዜ በእምነት፣ በፍልስፍናና በሳይንስ ምሁራን ለሺ አመታት ተጠንቷል።",
     "gize beimnet, beflisfinana besaynis mihuran leshi ametat tetentwal. — Time has been studied by religious, philosophical, and scientific scholars for thousands of years."
    ]
   ],
   "drills": [
    [
     "Complete with “shows”: የእርሱ ጥናት …",
     [
      "እንደሚያሳየው",
      "የእርሱ ጥናት እንደሚያሳየው"
     ]
    ],
    [
     "Say “some studies suggest” (three words).",
     [
      "አንዳንድ ጥናቶች እንደሚያመለክቱት"
     ]
    ],
    [
     "Say “it is supposed” (two words).",
     [
      "ተብሎ ይታሰባል"
     ]
    ],
    [
     "Say “this theory” (three words).",
     [
      "ይህ ፅንሰ ሐሳብ"
     ]
    ],
    [
     "Say “it contradicts” (one word).",
     [
      "ይቃረናል"
     ]
    ],
    [
     "Say “it has been studied” (one word).",
     [
      "ተጠንቷል"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ጥናቱ ምን ያሳያል?",
   "lines": [
    [
     "A",
     "ጥናቱ ምን ያሳያል?",
     "tinatu min yasayal? — What does the study show?"
    ],
    [
     "B",
     "ጥናቱ እንደሚያሳየው፣ እንቅልፍ ለተማሪዎች በጣም አስፈላጊ ነው።",
     "tinatu indemiyasayew, inqilf letemariwoch betam asfelagi new. — The study shows that sleep is very important for students."
    ],
    [
     "A",
     "ይህ አዲስ ሐሳብ አይደለም።",
     "yih adis hasab aydelem. — That is not a new idea."
    ],
    [
     "B",
     "ልክ ነው። ግን አንዳንድ ተማሪዎች ማታ መማር ጥሩ ነው ይላሉ።",
     "lik new. gin andand temariwoch mata memar tiru new yilalu. — True. But some students say that studying at night is good."
    ],
    [
     "A",
     "ጥናቱ ይህን ሐሳብ ይቃረናል?",
     "tinatu yihin hasab yiqarenal? — Does the study contradict this idea?"
    ],
    [
     "B",
     "አዎ፣ ግን ጥናቱ ትንሽ ነው። በእርግጠኝነት አናውቅም።",
     "awo, gin tinatu tinsh new. beirgitegnnet anawqim. — Yes, but the study is small. We do not know for certain."
    ],
    [
     "A",
     "ስለዚህ ሌላ ጥናት ያስፈልጋል።",
     "silezih lela tinat yasfelgal. — So another study is needed."
    ]
   ],
   "qs": [
    {
     "q": "What does the study show?",
     "a": [
      "Sleep is very important for students",
      "Sleep is important"
     ]
    },
    {
     "q": "Which idea does it contradict?",
     "a": [
      "That studying at night is good",
      "Studying at night is good"
     ]
    },
    {
     "q": "Why is B cautious?",
     "a": [
      "The study is small",
      "It is a small study"
     ]
    }
   ]
  },
  "text": {
   "title": "ጊዜ ምንድን ነው?",
   "kind": "Article",
   "paras": [
    [
     "ጊዜ በዙሪያችን ያለ ነገር ነው፣ እና የምናደርገውን ነገር ላይ ሁሉ ተጽእኖ የሚያደርግ ነገር ነው፣ ግን ለመረዳት አስቸጋሪ ነው። ጊዜ በእምነት፣ በፍልስፍናና በሳይንስ ምሁራን ለሺ አመታት ተጠንቷል።",
     "gize bezuriyachin yale neger new, ina yemnadergewin neger lay hulu tetsino yemiyaderg neger new, gin lemeredat aschegari new. gize beimnet, beflisfinana besaynis mihuran leshi ametat tetentwal. — Time is something that is all around us, and affects everything we do, yet is difficult to understand. Time has been studied by religious, philosophical, and scientific scholars for thousands of years."
    ],
    [
     "እኛ ጊዜን በተሞክሮ የምናየው ከወደፊቱ፣ እስከ አሁን ብሎም እስከ ድሮው እንደሚያልፍ ተደጋጋሚ ድርጊቶች ነው።",
     "igna gizen betemokro yemnayew kewedefitu, iske ahun bilom iske dirow indemiyalf tedegagami dirgitoch new. — We experience time as a series of events passing from the future through the present to the past."
    ],
    [
     "በተጨማሪ ጊዜ የድርጊቶችን ቆይታ (የርዝመት) የምናወዳድርበት ነው። እየተመላለሰ የሚከናወን ድርጊትን በተደጋጋሚ በማስተዋል የጊዜ ማለፍን እርስዎም ማረጋገጥ የሚችሉ ሲሆን እየተመላለሰ የሚከናወን ድርጊት ማለት በመደበኛነት እየተደጋገመ የሚከናወን ድርጊት ማለት ነው።",
     "betechemari gize yedrigitochin qoyta (yerzimet) yemnawedadribet new. iyetemelalese yemikenawen dirgitin betedegagami bemastewal yegize malefin irsiwom maregaget yemichlu sihon iyetemelalese yemikenawen dirgit malet bemedebegnanet iyetedegageme yemikenawen dirgit malet new. — Time is also how we compare the duration (length) of events. You can mark the passing of time yourself by observing the repetition of a cyclical event. A cyclical event is something that happens again and again regularly."
    ]
   ],
   "qs": [
    {
     "q": "Why is time a problem for us, although it is all around us?",
     "a": [
      "It is difficult to understand",
      "Hard to understand"
     ]
    },
    {
     "q": "Who has studied time for thousands of years?",
     "a": [
      "Religious, philosophical and scientific scholars",
      "Scholars"
     ]
    },
    {
     "q": "In what direction do we experience events passing?",
     "a": [
      "From the future through the present to the past",
      "From future to past"
     ]
    },
    {
     "q": "How can you mark the passing of time yourself?",
     "a": [
      "By observing a repeated event",
      "By observing a cyclical event"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Fixed partners: ተፅእኖ ሊያሳድር, ትኩረትን ሊስብ",
  "goal": "Use the verb that Amharic expects with nouns such as influence, attention, measures and opportunity.",
  "can": [
   "Combine ተፅእኖ with ሊያሳድሩ (have an influence) and ትኩረት with ይስጡ or ሊስብ (give or attract attention)",
   "Say that measures are being taken: እርምጃዎች እየተወሰዱ",
   "Say that something may improve your chances: እድልዎትን ሊያሻሽል ይችላል"
  ],
  "words": [
   [
    "ተፅእኖ",
    "influence, effect",
    "n",
    "tetsino"
   ],
   [
    "አሳድሯል",
    "it exerted (an influence)",
    "v",
    "asadrwal"
   ],
   [
    "ሊያሳድሩ",
    "that they may exert",
    "v",
    "liyasadru"
   ],
   [
    "ትኩረት ይስጡ",
    "pay attention (polite)",
    "phrase",
    "tikuret yistu"
   ],
   [
    "ትኩረትን",
    "attention (as object)",
    "n",
    "tikuretin"
   ],
   [
    "ሊስብ",
    "that it may attract",
    "v",
    "lisib"
   ],
   [
    "እርምጃዎች",
    "steps, measures",
    "n",
    "irmijawoch"
   ],
   [
    "እየተወሰዱ",
    "being taken",
    "v",
    "iyetewesedu"
   ],
   [
    "ውሳኔዎች",
    "decisions",
    "n",
    "wisanewoch"
   ],
   [
    "ጥረት",
    "effort",
    "n",
    "ṭərät"
   ],
   [
    "እድል",
    "chance, opportunity",
    "n",
    "idil"
   ],
   [
    "ሊያሻሽል",
    "that it may improve",
    "v",
    "liyashashil"
   ],
   [
    "ሚዛን",
    "balance, scales",
    "n",
    "mizan"
   ],
   [
    "ክፍያ",
    "payment, fee",
    "n",
    "kəfya"
   ],
   [
    "አማራጭ",
    "option, alternative",
    "n",
    "amarach"
   ]
  ],
  "grammar": {
   "title": "Noun and verb partners: influence, attention, measures",
   "summary": "Some nouns choose their verb: ከፍተኛ ተፅእኖ ሊያሳድሩ ይችላሉ, “they can have a great effect”.",
   "body": [
    "“Influence” is *exerted* with the verb **አሳደረ** (ሊያሳድሩ “that they may exert”, አሳድሯል “it exerted”), and the thing influenced takes ላይ: በወጣት አትሌቶች አጠቃላይ ደህንነት **ላይ** ከፍተኛ **ተፅእኖ ሊያሳድሩ** (can significantly affect young athletes’ wellness). The word is also spelled ተጽዕኖ and ተጽእኖ.",
    "“Attention” has three partners. You *give* it: ለደህንነት ማስጠንቀቂያዎች የቅርብ **ትኩረት ይስጡ** (pay close attention to safety warnings). You *attract* it, with መሳብ “to pull”: አላስፈላጊ **ትኩረትን** በቀላሉ **ሊስብ** ይችላል. And something *gets* it: ከፍተኛ **ትኩረት አግኝተዋል**.",
    "“Measures” are *taken*, as in English: **እርምጃዎች እየተወሰዱ** መሆኑን (that steps were being taken).",
    "“Chances” are *improved*: ወደ ከፍተኛ ትምህርት የመግባት **እድልዎትን ሊያሻሽል** ይችላል (can improve your chances of moving into higher education). Learn each pair as one unit; translating the English verb word for word often gives the wrong partner."
   ],
   "ex": [
    [
     "አግባብ የሆኑ የተመጣጠነ ምግብን የመውሰድ ልማዶች ለብቻቸው የላቀ ውጤቶችን ማምጣት አይችሉም፣ ሆኖም ግን በወጣት አትሌቶች አጠቃላይ ደህንነት ላይ ከፍተኛ ተፅእኖ ሊያሳድሩ ይችላል።",
     "agbab yehonu yetemetatene migbin yemewsed limadoch lebchachew yelaqe witetochin mamtat aychilum, honom gin bewetat atletoch ateqalay dehninet lay keftegna tetsino liyasadru yichlal. — Proper nutritional practices alone cannot generate elite performances, but they can significantly affect young athletes' overall wellness."
    ],
    [
     "አሁንም ከባለስልጣናቱ ምክር ይውሰዱ፣ ሁሉንም ምልክቶች ይታዘዙ፣ እና ለደህንነት ማስጠንቀቂያዎች የቅርብ ትኩረት ይስጡ።",
     "ahunim kebaleslitanatu mikir yiwsedu, hulunim milkitoch yitazezu, ina ledehninet mastenqeqiyawoch yeqrib tikuret yistu. — Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "በግል ንብረት ላይ ወይም ማንኛውም መጠን ያለው ሰፈር ላይ ድንኳን መደኮን አላስፈላጊ ትኩረትን በቀላሉ ሊስብ ይችላል።",
     "begil nibret lay weyim mangnawim meten yalew sefer lay dinkwan medekon alasfelagi tikuretin beqelalu lisib yichlal. — Setting up a tent on private property or in a town of any size can easily attract unwanted attention."
    ],
    [
     "እነዚህ ዌብሳይቶች በተለይም በትምህርቱ ሁኔታ ከፍተኛ ትኩረት አግኝተዋል።",
     "inezih websaytoch beteleyim betmihritu huneta keftegna tikuret aggnitewal. — These websites have gotten a lot of attention, especially in the education setting."
    ],
    [
     "በነዚያ ባለሥልጣናት ታጅቦ፣ የህብረተሰቡን ደህንነት ለመጠበቅ እርምጃዎች እየተወሰዱ መሆኑን ለቴክሳስ ዜጎች አስታወቀ።",
     "beneziya baleslitanat tajbo, yehbiretesebun dehninet lemetebeq irmijawoch iyetewesedu mehonun leteksas zegoch astaweqe. — Accompanied by those officials, he assured Texas citizens that steps were being taken to protect the public's safety."
    ],
    [
     "በብዙ ሁኔታዎች ለአንድ ክፍት-አመት ትምህርት በውጭ ሃገር መመዝገብ በተግባር በትውልድ ሃገርዎ ወደ ከፍተኛ ትምህርት የመግባት እድልዎትን ሊያሻሽል ይችላል።",
     "bebzu hunetawoch leand kift-amet timhirt bewch hager memezgeb betegbar betwild hagerwo wede keftegna timhirt yemegbat idliwotin liyashashil yichlal. — In many cases, enrolling on a gap-year course abroad can actually improve your chances of moving into higher education back in your home country."
    ]
   ],
   "drills": [
    [
     "Complete with “that they may exert”: ከፍተኛ ተፅእኖ … ይችላሉ።",
     [
      "ሊያሳድሩ"
     ]
    ],
    [
     "Say politely: “pay attention” (two words).",
     [
      "ትኩረት ይስጡ"
     ]
    ],
    [
     "Complete with “that it may attract”: ትኩረትን በቀላሉ … ይችላል።",
     [
      "ሊስብ"
     ]
    ],
    [
     "Complete with “being taken”: እርምጃዎች … ነው።",
     [
      "እየተወሰዱ"
     ]
    ],
    [
     "Complete with “that it may improve”: እድልዎትን … ይችላል።",
     [
      "ሊያሻሽል"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "አንድ ዓመት ውጭ ሀገር",
   "lines": [
    [
     "A",
     "ከዩኒቨርሲቲ በፊት አንድ ዓመት መሥራት እፈልጋለሁ።",
     "keyuniversiti befit and amet mesrat ifelgalehu. — I want to work for a year before university."
    ],
    [
     "B",
     "ጥሩ አማራጭ ነው። የት መሥራት ትፈልጋለህ?",
     "tiru amarach new. yet mesrat tifelgaleh? — It’s a good option. Where do you want to work?"
    ],
    [
     "A",
     "ውጭ ሀገር። እድል ሊሆን ይችላል።",
     "wich hager. idil lihon yichlal. — Abroad. It may be an opportunity."
    ],
    [
     "B",
     "እውነት ነው። ግን ለትምህርት ትኩረት መስጠት አለብህ።",
     "iwnet new. gin letmihrit tikuret mestet alebih. — True. But you have to pay attention to your education."
    ],
    [
     "A",
     "አውቃለሁ። እንግሊዝኛ መማር እድሌን ሊያሻሽል ይችላል።",
     "awqalehu. ingilizgna memar idlen liyashashil yichlal. — I know. Learning English may improve my chances."
    ],
    [
     "B",
     "ልክ ነው። ክፍያው ስንት ነው?",
     "lik new. kifyaw sint new? — Right. How much is the fee?"
    ],
    [
     "A",
     "ውድ ነው፣ ስለዚህ ብዙ ጥረት ያስፈልጋል።",
     "wid new, silezih bizu tiret yasfelgal. — It’s expensive, so a lot of effort is needed."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to do before university?",
     "a": [
      "Work abroad for a year",
      "Work for a year"
     ]
    },
    {
     "q": "What must A still pay attention to?",
     "a": [
      "Education",
      "His education"
     ]
    },
    {
     "q": "What may improve A’s chances?",
     "a": [
      "Learning English",
      "English"
     ]
    }
   ]
  },
  "text": {
   "title": "መጓዝ እና መማር",
   "kind": "Article",
   "paras": [
    [
     "የዓመት-እረፍት ለሚያቅዱ ሰዎች ይበልጥ እየጨመረ የሄደው አማራጭ ጉዞ መሄድ እና መማር ነው። ይህ ትምህርታቸውን ሳያበላሽ ከዩኒቨርሲቲ በፊት አንድ አመት እንዲወስዱ ስለሚፈቅድ በተለየ በትምህርት ቤት አቋራጮች ታዋቂ ነው።",
     "yeamet-ireft lemiyaqdu sewoch yibelt iyechemere yehedew amarach guzo mehed ina memar new. yih timhirtachewin sayabelash keyuniversiti befit and amet indiwesdu silemifeqid beteleye betmihrit bet aqwarachoch tawaqi new. — An increasingly more popular option for those planning a gap-year is to travel and learn. This is especially popular with school leavers, allowing them to take a year out before university, without compromising their education."
    ],
    [
     "በብዙ ሁኔታዎች ለአንድ ክፍት-አመት ትምህርት በውጭ ሃገር መመዝገብ በተግባር በትውልድ ሃገርዎ ወደ ከፍተኛ ትምህርት የመግባት እድልዎትን ሊያሻሽል ይችላል።",
     "bebzu hunetawoch leand kift-amet timhirt bewch hager memezgeb betegbar betwild hagerwo wede keftegna timhirt yemegbat idliwotin liyashashil yichlal. — In many cases, enrolling on a gap-year course abroad can actually improve your chances of moving into higher education back in your home country."
    ],
    [
     "በእነዚህ የትምህርት መርሃ ግብሮች ውስጥ ለመመዝገብ በአይነተኝነት የትምህርት ክፍያ ይኖራል።",
     "beinezih yetmihrit merha gibroch wist lememezgeb beaynetegnnet yetmihrit kifya yinoral. — Typically there will be a tuition fee to enroll in these educational programs."
    ]
   ],
   "qs": [
    {
     "q": "What is becoming a more popular gap-year option?",
     "a": [
      "Travelling and learning",
      "To travel and learn"
     ]
    },
    {
     "q": "With whom is it especially popular?",
     "a": [
      "School leavers"
     ]
    },
    {
     "q": "What can a gap-year course abroad improve?",
     "a": [
      "Your chances of entering higher education at home",
      "Chances of higher education"
     ]
    },
    {
     "q": "What will you typically have to pay?",
     "a": [
      "A tuition fee",
      "Tuition"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Persuading by contrast: ብቻ ሳይሆን, ይልቅ, እንጂ",
  "goal": "Sharpen an argument by setting the right idea against the wrong one.",
  "can": [
   "Go further with X ብቻ ሳይሆን Y (not only X but Y)",
   "Prefer one thing with ከ … ይልቅ",
   "Correct a belief with እንጂ"
  ],
  "words": [
   [
    "ሳይሆን",
    "not being, rather than",
    "conj",
    "sayhon"
   ],
   [
    "ይልቅ",
    "rather, more than",
    "adv",
    "yiliq"
   ],
   [
    "እንጂ",
    "but rather",
    "conj",
    "inji"
   ],
   [
    "ይሁን እንጂ",
    "however",
    "phrase",
    "yihun inji"
   ],
   [
    "ሳይቀር",
    "even, not excepting",
    "adv",
    "sayqer"
   ],
   [
    "የተጻፉ",
    "written",
    "adj",
    "yetetsafu"
   ],
   [
    "አድራሻ",
    "address",
    "n",
    "ʾädraša"
   ],
   [
    "ተናጋሪዎች",
    "speakers",
    "n",
    "tenagariwoch"
   ],
   [
    "እውቀት",
    "knowledge",
    "n",
    "ʾəwḳät"
   ],
   [
    "ስኬቶችን",
    "successes (as object)",
    "n",
    "siketochin"
   ],
   [
    "የተረጋጉ",
    "stable, calm",
    "adj",
    "yeteregagu"
   ],
   [
    "ይወርዳሉ",
    "they go down",
    "v",
    "yiwerdalu"
   ],
   [
    "ቅጠሎችን",
    "leaves (as object)",
    "n",
    "qitelochin"
   ],
   [
    "ሥሮችን",
    "roots (as object)",
    "n",
    "sirochin"
   ],
   [
    "ጠንካራ",
    "strong, tough",
    "adj",
    "tenkara"
   ]
  ],
  "grammar": {
   "title": "Not only, rather than, but rather (ብቻ ሳይሆን, ይልቅ, እንጂ)",
   "summary": "Put the weaker idea first and cancel or extend it: ቅጠሎችን ብቻ ሳይሆን … ሥሮችን ሳይቀር, “not only leaves but even roots”.",
   "body": [
    "**ብቻ ሳይሆን** is literally “not being only”. It follows the weaker item, and the stronger one comes next: ቅጠሎችን **ብቻ ሳይሆን** በጣም ጠንካራ ቅርንጫፎችን እና ሥሮችን **ሳይቀር** (not only leaves but even very tough branches and roots). ሳይቀር, “without being left out”, adds the surprise of English “even”.",
    "**ከ … ይልቅ** ranks two choices; the rejected one carries ከ-: የግል ስኬቶችን **ከማድነቅ ይልቅ** የቡድን ጥረት ላይ ትኩረት በማድረግ (emphasising group effort rather than praising individual accomplishments). With a describing word it makes a comparison: የተጻፉ ቃላቶች … **ይልቅ** ለመረዳት **ቀላል** ናቸው.",
    "**እንጂ** corrects a mistaken belief. It follows the idea you accept, and the rejected one comes after it with a negative verb: የአዋቂ ላባዎች ስብስብ **እንጂ** የዶሮ **እንዳልሆነ** (adult plumage and not a chick’s down). The denial can also come first, with እንጂ closing the sentence: የበረዶ ግግር ክምሮች የተረጋጉ **አይደሉም**፣ ከተራራው ይወርዳሉ **እንጂ** (The glaciers are not stable, but flow down the mountain).",
    "At the start of a sentence **ይሁን እንጂ** is simply “however”: **ይሁን እንጂ**፣ የመጀመሪያዎቹ እውነተኛ ቴሌስኮፖች የተሰሩት በአውሮፓ ውስጥ … ነበር."
   ],
   "ex": [
    [
     "የ ትራይሰራፕቶፕ ጥርስ ቅጠሎችን ብቻ ሳይሆን በጣም ጠንካራ ቅርንጫፎችን እና ሥሮችን ሳይቀር መሰባበር ይችል ነበር።",
     "ye tirayseraptop tirs qitelochin bicha sayhon betam tenkara qirnichafochin ina sirochin sayqer mesebaber yichil neber. — A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots."
    ],
    [
     "የስራ ቦታ ስምምነት የግል ስኬቶችን ከማድነቅ ይልቅ የቡድን ጥረት ላይ ትኩረት በማድረግ አስፈላጊ ነው።",
     "yesra bota simminet yegil siketochin kemadneq yiliq yebudin tiret lay tikuret bemadreg asfelagi new. — Workplace harmony is crucial, emphasizing group effort rather than praising individual accomplishments."
    ],
    [
     "የተጻፉ ቃላቶች ከተነግሩ ቃላቶች ይልቅ ለመረዳት ቀላል ናቸው። በአብዛኛው በትክክል ለመናገር ስለሚያስቸግሩ ይህ ለአድራሻዎች እውነት ይሆናል።",
     "yetetsafu qalatoch ketenegru qalatoch yiliq lemeredat qelal nachew. beabzagnaw betkikil lemenager silemiyaschegru yih leadrashawoch iwnet yihonal. — Written words are often easier to understand than spoken words, also. This is especially true of addresses, which are often difficult to pronounce intelligibly."
    ],
    [
     "የበረዶ ግግር ክምሮች የተረጋጉ አይደሉም ፣ ከተራራው ይወርዳሉ እንጂ። ይህ በበረዶ ድልድዮች ሊደበቁ የሚችሉትን ስንጥቆች ፣ ክፍተቶችን ሊያስከትል ይችላል።",
     "yeberedo gigir kimroch yeteregagu aydelum , keteraraw yiwerdalu inji. yih beberedo dildiyoch lidebequ yemichlutin sintiqoch , kiftetochin liyasketil yichlal. — The glaciers are not stable, but flow down the mountain. This will cause cracks, crevasses, which may be obscured by snow bridges."
    ],
    [
     "ተመራማሪዎች ይህ የልጅ ዳይኖሰር ጭራ ቢሆንም፣ ናሙናው የአዋቂ ላባዎች ስብስብ እንጂ የዶሮ እንዳልሆነ ተናግረዋል።",
     "temeramariwoch yih yelj daynoser chira bihonim, namunaw yeawaqi labawoch sibsib inji yedoro indalhone tenagrewal. — The researchers suggested that, even though this is the tail of a young dinosaur, the sample shows adult plumage and not a chick's down."
    ],
    [
     "ይሁን እንጂ፣ የመጀመሪያዎቹ እውነተኛ ቴሌስኮፖች የተሰሩት በአውሮፓ ውስጥ በ16ኛው ክፍለ ዘመን ነበር።",
     "yihun inji, yemejemeriyawochu iwnetegna teleskopoch yeteserut beawropa wist be16gnaw kifle zemen neber. — However, the first true telescopes were made in Europe in the late 16th century."
    ]
   ],
   "drills": [
    [
     "Say “not only” as it follows a noun (two words).",
     [
      "ብቻ ሳይሆን"
     ]
    ],
    [
     "Complete with “not only leaves”: … ሥሮችን ሳይቀር",
     [
      "ቅጠሎችን ብቻ ሳይሆን"
     ]
    ],
    [
     "Complete with “rather”: ስኬቶችን ከማድነቅ … የቡድን ጥረት",
     [
      "ይልቅ"
     ]
    ],
    [
     "Which word closes a correction: አይደሉም፣ ከተራራው ይወርዳሉ …",
     [
      "እንጂ"
     ]
    ],
    [
     "Say “however” at the start of a sentence (two words).",
     [
      "ይሁን እንጂ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "መጻፍ ወይስ መናገር?",
   "lines": [
    [
     "A",
     "አማርኛ መናገር ብቻ ሳይሆን መጻፍ እፈልጋለሁ።",
     "amargna menager bicha sayhon metsaf ifelgalehu. — I want not only to speak Amharic but to write it."
    ],
    [
     "B",
     "መጻፍ ከመናገር ይልቅ ከባድ ነው።",
     "metsaf kemenager yiliq kebad new. — Writing is harder than speaking."
    ],
    [
     "A",
     "እኔ ግን መናገር ከባድ ነው እላለሁ።",
     "ine gin menager kebad new ilalehu. — But I say that speaking is hard."
    ],
    [
     "B",
     "ለምን? ጥሩ ትናገራለህ።",
     "lemin? tiru tinageraleh. — Why? You speak well."
    ],
    [
     "A",
     "አነጋግሬ ለየት ያለ ሊሆን ይችላል።",
     "anegagre leyet yale lihon yichlal. — My accent is probably strange."
    ],
    [
     "B",
     "ችግር አይደለም። ቋንቋ ለመናገር እንጂ ለፈተና አይደለም!",
     "chigir aydelem. qwanqwa lemenager inji lefetena aydelem! — It’s not a problem. A language is for speaking, not for an exam!"
    ],
    [
     "A",
     "ልክ ነው። ይሁን እንጂ፣ ነገ ፈተና አለኝ!",
     "lik new. yihun inji, nege fetena alegn! — True. However, I have an exam tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want to do besides speaking?",
     "a": [
      "Write Amharic",
      "Write"
     ]
    },
    {
     "q": "What does A fear about speaking?",
     "a": [
      "A strange accent",
      "The accent"
     ]
    },
    {
     "q": "What, for B, is a language for?",
     "a": [
      "For speaking, not for an exam",
      "Speaking"
     ]
    },
    {
     "q": "What does A have tomorrow?",
     "a": [
      "An exam"
     ]
    }
   ]
  },
  "text": {
   "title": "የዓለም ቋንቋዎች",
   "kind": "Article",
   "paras": [
    [
     "አለም ከ 50 ሚሊዮን እና ከዚያ በላይ ተናጋሪዎች ያሏቸውን ሀያ ቋንቋዎች ጨምሮ 5,000 በላይ የተለያዩ ቋንቋዎች አሉት።",
     "alem ke 50 miliyon ina keziya belay tenagariwoch yalwachewin haya qwanqwawoch chemro 5,000 belay yeteleyayu qwanqwawoch alut. — The world has over 5,000 different languages, including more than twenty with 50 million or more speakers."
    ],
    [
     "የተጻፉ ቃላቶች ከተነግሩ ቃላቶች ይልቅ ለመረዳት ቀላል ናቸው። በአብዛኛው በትክክል ለመናገር ስለሚያስቸግሩ ይህ ለአድራሻዎች እውነት ይሆናል።",
     "yetetsafu qalatoch ketenegru qalatoch yiliq lemeredat qelal nachew. beabzagnaw betkikil lemenager silemiyaschegru yih leadrashawoch iwnet yihonal. — Written words are often easier to understand than spoken words, also. This is especially true of addresses, which are often difficult to pronounce intelligibly."
    ],
    [
     "በርካታ ሀገሮች በአጠቃላይ መልኩ እንግሊዘኛ ቋንቋን ሙሉ በሙሉ መናገር የሚችሉ ሲሆን በተጨማሪም ደግሞ የተወሰነ እውቀት በተለይም በወጣቶች መሀል ልታገኝ ትችላለህ።",
     "berkata hageroch beateqalay melku ingilizegna qwanqwan mulu bemulu menager yemichlu sihon betechemarim degmo yetewesene iwqet beteleyim bewetatoch mehal litagegn tichlaleh. — Many entire nations are completely fluent in English, and in even more you can expect a limited knowledge - especially among younger people."
    ]
   ],
   "qs": [
    {
     "q": "How many languages does the world have, according to the text?",
     "a": [
      "Over 5,000",
      "More than 5,000"
     ]
    },
    {
     "q": "Which are easier to understand: written or spoken words?",
     "a": [
      "Written words",
      "Written"
     ]
    },
    {
     "q": "Why is this true of addresses in particular?",
     "a": [
      "They are difficult to pronounce",
      "Hard to pronounce correctly"
     ]
    },
    {
     "q": "Among whom can you expect some knowledge of English in many countries?",
     "a": [
      "Young people",
      "Younger people"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a persuasive text of 120–150 words for a school website: why should people learn more than one language? Use ብቻ ሳይሆን, ይልቅ and እንጂ, and answer one objection.",
   "sub": "A good answer opens with a fact, builds two contrasts, concedes one difficulty and closes with an appeal.",
   "use": [
    "ሳይሆን",
    "ይልቅ",
    "እንጂ"
   ],
   "model": [
    "አለም ከ 50 ሚሊዮን እና ከዚያ በላይ ተናጋሪዎች ያሏቸውን ሀያ ቋንቋዎች ጨምሮ 5,000 በላይ የተለያዩ ቋንቋዎች አሉት። ታዲያ ለምን አንድ ቋንቋ ብቻ እንማራለን? በመጀመሪያ፣ አዲስ ቋንቋ ቃላትን ብቻ ሳይሆን የሰዎችን ባህል እና ታሪክ ያሳያል። አንድ ሰው ቋንቋውን ሲናገር፣ ሰዎችን በቀላሉ መረዳት ይችላል። በተጨማሪ፣ ቋንቋ ለሥራ በጣም ጠቃሚ ነው። ብዙ ድርጅቶች አንድ ቋንቋ ብቻ ከሚናገር ሰው ይልቅ ሁለት ቋንቋ የሚናገር ሰው ይፈልጋሉ። እውነት ነው፣ ቋንቋ መማር ብዙ ጊዜ ይወስዳል። አንዳንድ ሰዎች \"ሁሉም ሰው እንግሊዝኛ ይናገራል\" ይላሉ። ይሁን እንጂ፣ ይህ ልክ አይደለም። በብዙ ሀገሮች እንግሊዝኛ የሚናገሩ ሰዎች ጥቂት ናቸው። ቋንቋ ለፈተና ብቻ አይደለም፣ ለሕይወት ነው እንጂ። በትንሽ ጥረት በየቀኑ መማር ይችላሉ። ለምሳሌ፣ ሙዚቃ መስማት ወይም ፊልም ማየት ጥሩ ዘዴ ነው። ከጓደኛ ጋር መናገር ደግሞ ከማንበብ ይልቅ ቀላል ሊሆን ይችላል። በአጭሩ፣ አዲስ ቋንቋ አዲስ ዓለም ነው። ስለዚህ ነገ ሳይሆን ዛሬ ይጀምሩ! አንድ ቃል ብቻ ቢሆንም፣ ጥሩ መጀመሪያ ነው።",
    "The model answers “everyone speaks English” with ይሁን እንጂ and ends on the contrast ነገ ሳይሆን ዛሬ, “not tomorrow but today”."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Moving through time: በወቅቱ, ቀደም ሲል, እስካሁን",
  "goal": "Tell a history that moves between an earlier past, a past moment and the present.",
  "can": [
   "Place events at a past moment with በወቅቱ",
   "Step further back with ቀደም ሲል and … ነበር",
   "Connect the past with today through እስካሁን and ከ … ጀምሮ"
  ],
  "words": [
   [
    "በወቅቱ",
    "at the time",
    "adv",
    "beweqtu"
   ],
   [
    "ቀደም ሲል",
    "previously, earlier",
    "adv",
    "qedem sil"
   ],
   [
    "እስካሁን",
    "until now, so far",
    "adv",
    "iskahun"
   ],
   [
    "ጀምሮ",
    "since, starting from",
    "prep",
    "jemro"
   ],
   [
    "እንደገና",
    "again",
    "adv",
    "indegena"
   ],
   [
    "ግኝት",
    "discovery, finding",
    "n",
    "gəñt"
   ],
   [
    "ጎሳዎች",
    "tribes",
    "n",
    "gosawoch"
   ],
   [
    "ነዋሪዎች",
    "residents",
    "n",
    "newariwoch"
   ],
   [
    "አብዮት",
    "revolution",
    "n",
    "ʾäbyot"
   ],
   [
    "ሕንፃዎች",
    "buildings",
    "n",
    "hintsawoch"
   ],
   [
    "ግንዛቤ",
    "understanding, awareness",
    "n",
    "gənzabe"
   ],
   [
    "የመልሶ ግንባታ",
    "of reconstruction",
    "adj",
    "yemelso ginbata"
   ],
   [
    "ቤተ መቅደስ",
    "temple",
    "n",
    "betä mäḳdäs"
   ],
   [
    "ቱሪስቶች",
    "tourists",
    "n",
    "turistoch"
   ],
   [
    "ይቀጥላል",
    "it continues",
    "v",
    "yiqetlal"
   ]
  ],
  "grammar": {
   "title": "Shifting between past and present (በወቅቱ, ቀደም ሲል, እስካሁን)",
   "summary": "A time word tells the reader where the story stands: የኤስኪሞ ጎሳዎች በወቅቱ እዚያ ይኖሩ ነበር, “Eskimo tribes were already living there at the time.”",
   "body": [
    "**በወቅቱ** (at the time) holds the camera on the past moment just mentioned. A state that was already going on uses ይ- verb + ነበር: የኤስኪሞ ጎሳዎች **በወቅቱ** እዚያ **ይኖሩ ነበር**; an event uses the completed form: **በወቅቱ** ወደ 100 የሚጠጉ ነዋሪዎች ከአከባቢው **ወጥተዋል**.",
    "**ቀደም ሲል** steps back to an earlier state that no longer holds: የዛሬዎቹ የቤልጅየም ክፍሎች **ቀደም ሲል** የሉክሰምበርግ አካል **ነበሩ** ግን … በኋላ ቤልጅየም **ሆነዋል**. Notice the change from ነበሩ (were) to ሆነዋል (have become).",
    "**እስካሁን** links the past to now. With a positive verb it is “to this day”: የመልሶ ግንባታ ሥራው **እስካሁን ይቀጥላል** (restoration continues till today). With a negative it is “not yet”: ስሙ ለባለሥልጣናት **እስካሁን አልታወቀም** (his name is still unknown).",
    "**ከ … ጀምሮ** gives the starting point of something that still holds: ነፃነቷ ግን **ከ** 1839 ዓ.ም **ጀምሮ** ነው (its independence dates from 1839)."
   ],
   "ex": [
    [
     "ግን የእሱ ግኝት ምንም ይሁን ምን፣ የኤስኪሞ ጎሳዎች በወቅቱ እዚያ ይኖሩ ነበር።",
     "gin yeisu gignit minim yihun min, yeeskimo gosawoch beweqtu iziya yinoru neber. — But regardless of his discovery, Eskimo tribes were already living there at the time."
    ],
    [
     "በወቅቱ ወደ 100 የሚጠጉ ነዋሪዎች ከአከባቢው ወጥተዋል።",
     "beweqtu wede 100 yemitegu newariwoch keakebabiw wettewal. — At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "የዛሬዎቹ የቤልጅየም ክፍሎች ቀደም ሲል የሉክሰምበርግ አካል ነበሩ ግን ከ 1830 ዎቹ የቤልጂየም አብዮት በኋላ ቤልጅየም ሆነዋል።",
     "yezarewochu yebeljiyem kifloch qedem sil yeluksemberg akal neberu gin ke 1830 wochu yebeljiyem abyot behwala beljiyem honewal. — Present-day parts of Belgium were part of Luxembourg in the past but became Belgian after the 1830s Belgian Revolution."
    ],
    [
     "በ1976 የማቹ ፒቹ ሰላሳ ፐርሰንት ተመልሶ ነበር እናም የመልሶ ግንባታ ሥራው እስካሁን ይቀጥላል።",
     "be1976 yemachu pichu selasa persent temelso neber inam yemelso ginbata siraw iskahun yiqetlal. — By 1976, thirty percent of Machu Picchu had been restored and restoration continues till today."
    ],
    [
     "የዩጎርስ ብሄረሰብ አባል እንደሆነ ቢያውቁም፣ ስሙ ለባለሥልጣናት እስካሁን አልታወቀም።",
     "yeyugors bihereseb abal indehone biyawqum, simu lebaleslitanat iskahun altaweqem. — His name is still unknown to authorities, although they do know he is a member of the Uighur ethnic group."
    ],
    [
     "ሉክሰምበርግ ረጅም ታሪክ ቢኖራትም ነፃነቷ ግን ከ 1839 ዓ.ም ጀምሮ ነው።",
     "luksemberg rejim tarik binoratim netsanetwa gin ke 1839 a.mi jemro new. — Luxembourg has a long history but its independence dates from 1839."
    ]
   ],
   "drills": [
    [
     "Say “at the time” (one word).",
     [
      "በወቅቱ"
     ]
    ],
    [
     "Say “previously” (two words).",
     [
      "ቀደም ሲል"
     ]
    ],
    [
     "Complete with “till today”: የመልሶ ግንባታ ሥራው … ይቀጥላል።",
     [
      "እስካሁን"
     ]
    ],
    [
     "Complete: “They were living there at the time.” በወቅቱ እዚያ …",
     [
      "ይኖሩ ነበር",
      "ይኖሩ ነበር።"
     ]
    ],
    [
     "Complete with “is still unknown”: ስሙ እስካሁን …",
     [
      "አልታወቀም",
      "አልታወቀም።"
     ]
    ],
    [
     "Complete with “since”: ከ 1839 ዓ.ም … ነው።",
     [
      "ጀምሮ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "የድሮው ቤት",
   "lines": [
    [
     "A",
     "ይህ ሕንፃ ምንድን ነው?",
     "yih hintsa mindin new? — What is this building?"
    ],
    [
     "B",
     "አሁን ሆቴል ነው። ቀደም ሲል ግን ትምህርት ቤት ነበር።",
     "ahun hotel new. qedem sil gin timhirt bet neber. — Now it’s a hotel. But previously it was a school."
    ],
    [
     "A",
     "አንተ እዚያ ተማሪ ነበርክ?",
     "ante iziya temari neberk? — Were you a pupil there?"
    ],
    [
     "B",
     "አዎ። በወቅቱ እዚህ ብዙ ቤቶች አልነበሩም።",
     "awo. beweqtu izih bizu betoch alneberum. — Yes. At the time there were not many houses here."
    ],
    [
     "A",
     "ከተማዋ እስካሁን እያደገች ነው?",
     "ketemawa iskahun iyadegech new? — Is the town still growing?"
    ],
    [
     "B",
     "አዎ። ከዚያን ጊዜ ጀምሮ ብዙ ሕንፃዎች ተሠርተዋል።",
     "awo. keziyan gize jemro bizu hintsawoch tesertewal. — Yes. Since then many buildings have been built."
    ],
    [
     "A",
     "አስተማሪዎቹስ የት ናቸው?",
     "astemariwochus yet nachew? — And where are the teachers?"
    ],
    [
     "B",
     "አንድ አስተማሪ እስካሁን እዚህ ይኖራል።",
     "and astemari iskahun izih yinoral. — One teacher lives here to this day."
    ]
   ],
   "qs": [
    {
     "q": "What was the building previously?",
     "a": [
      "A school"
     ]
    },
    {
     "q": "What was the area like at the time?",
     "a": [
      "There were not many houses",
      "Few houses"
     ]
    },
    {
     "q": "What has happened since then?",
     "a": [
      "Many buildings have been built"
     ]
    },
    {
     "q": "Who still lives there?",
     "a": [
      "One teacher",
      "A teacher"
     ]
    }
   ]
  },
  "text": {
   "title": "ማቹ ፒቹ",
   "kind": "Article",
   "paras": [
    [
     "ማቹ ፒቹ ኢንትኋታና፣ የጸሐይ ቤተ መቅደስ እና ሶስት መስታወት ያለው ክፍል ተብለው የሚጠሩ ሶስት ዋና አወቃቀሮችን ያካትታል።",
     "machu pichu intihwatana, yetsehay bete meqdes ina sost mestawet yalew kifil teblew yemiteru sost wana aweqaqerochin yakattal. — Machu Picchu consist of three main structures, namely Intihuatana, the Temple of the Sun, and the Room of the Three Windows."
    ],
    [
     "ቱሪስቶች መጀመሪያ እንዴት እንደመጡ የተሻለ ግንዛቤ እንዲኖራቸው ለማድረግ በግቢው ውስጥ የሚገኙት አብዛኛዎቹ ሕንፃዎች እንደገና ተገንብተዋል።",
     "turistoch mejemeriya indet indemetu yeteshale ginzabe indinorachew lemadreg begbiw wist yemigegnut abzagnawochu hintsawoch indegena tegenbitewal. — Most of the buildings on the edges of the complex have been rebuilt in order to give tourists a better idea of how they originally appeared."
    ],
    [
     "በ1976 የማቹ ፒቹ ሰላሳ ፐርሰንት ተመልሶ ነበር እናም የመልሶ ግንባታ ሥራው እስካሁን ይቀጥላል።",
     "be1976 yemachu pichu selasa persent temelso neber inam yemelso ginbata siraw iskahun yiqetlal. — By 1976, thirty percent of Machu Picchu had been restored and restoration continues till today."
    ]
   ],
   "qs": [
    {
     "q": "How many main structures does Machu Picchu have?",
     "a": [
      "Three"
     ]
    },
    {
     "q": "Why have most buildings on the site been rebuilt?",
     "a": [
      "To give tourists a better idea of how they originally looked",
      "So tourists understand how they looked"
     ]
    },
    {
     "q": "How much had been restored by 1976?",
     "a": [
      "Thirty per cent",
      "30 per cent"
     ]
    },
    {
     "q": "Has the restoration work ended?",
     "a": [
      "No",
      "No, it continues"
     ]
    }
   ]
  }
 }
]);
