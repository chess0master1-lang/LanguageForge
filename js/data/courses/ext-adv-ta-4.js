import { advBlock } from './_adv.js';

// Tamil B1–C2 depth block: 1 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TA_4 = advBlock('ta', 51, [
 {
  "level": "A1",
  "title": "அவனுக்கு பத்து வயது: ages, brothers and sisters",
  "goal": "Say how old people are, count your brothers, sisters and children, and read a short text about a girl and her friends.",
  "can": [
   "I can say someone’s age: அவனுக்கு பத்து வயது.",
   "I can count family members: அவருக்கு மூன்று மகன்கள்.",
   "I can read a very short text about a family and friends."
  ],
  "words": [
   [
    "பத்து",
    "ten",
    "num",
    "pattu"
   ],
   [
    "எட்டு",
    "eight",
    "num",
    "eṭṭu"
   ],
   [
    "மூன்று",
    "three",
    "num",
    "mūṉṟu"
   ],
   [
    "இரண்டு",
    "two",
    "num",
    "iraṇṭu"
   ],
   [
    "அவனுக்கு",
    "to him; he has (a boy or a man you know well)",
    "pron",
    "avaṉukku"
   ],
   [
    "அவளுக்கு",
    "to her; she has (a girl or a woman you know well)",
    "pron",
    "avaḷukku"
   ],
   [
    "அவருக்கு",
    "to him or her; he or she has (respectful)",
    "pron",
    "avarukku"
   ],
   [
    "தங்கை",
    "younger sister",
    "n",
    "taṅkai"
   ],
   [
    "மகன்",
    "son",
    "n",
    "makaṉ"
   ],
   [
    "மகள்",
    "daughter",
    "n",
    "makaḷ"
   ],
   [
    "பெண்",
    "girl, woman",
    "n",
    "peṇ"
   ],
   [
    "பல",
    "many",
    "adj",
    "pala"
   ],
   [
    "உண்டு",
    "there is, there are; (I) have",
    "v",
    "uṇṭu"
   ],
   [
    "அப்போது",
    "then, at that time",
    "adv",
    "appōtu"
   ]
  ],
  "grammar": {
   "title": "Age and family: -க்கு + number + noun",
   "summary": "Give the person the ending -க்கு, then say the number and the noun: அவனுக்கு பத்து வயது. (He is ten years old.)",
   "body": [
    "Tamil does not say “he is ten”. It says “to him, ten age”: **அவனுக்கு பத்து வயது.** The person takes the ending **-க்கு** (to), the number comes next, and **வயது** (age) comes last. No verb is needed.",
    "You already know **எனக்கு** (to me). The others work in the same way: **அவனுக்கு** (to him), **அவளுக்கு** (to her), **அவருக்கு** (to him or her, with respect) and **உங்களுக்கு** (to you, polite). Compare **அவளுக்கு எட்டு வயது** (She is eight).",
    "Use the same pattern to count family members: **அவருக்கு மூன்று மகன்கள்** (He has three sons). After “two” or more, a word for people takes the plural ending **-கள்**: மகன் → **மகன்கள்**, தங்கை → **தங்கைகள்**.",
    "You can also finish the sentence with a verb. For people, the long example below has **இருக்கிறார்கள்** (they are): **எனக்கு இரண்டு தங்கைகள் இருக்கிறார்கள்** (I have two younger sisters). **உண்டு** does the same job: **எனக்கு பல நண்பர்கள் உண்டு.** (I have many friends.)",
    "To ask “how many?”, put **எத்தனை** where the number goes: **உங்களுக்கு எத்தனை குழந்தைகள்?** (How many children do you have?)"
   ],
   "ex": [
    [
     "அவனுக்கு பத்து வயது.",
     "avaṉukku pattu vayatu. — He is ten years old."
    ],
    [
     "அவளுக்கு எட்டு வயது",
     "avaḷukku eṭṭu vayatu — She is eight."
    ],
    [
     "அப்போது அவனுக்கு மூன்று வயது.",
     "appōtu avaṉukku mūṉṟu vayatu. — He was three years old then."
    ],
    [
     "அவருக்கு மூன்று மகன்கள்",
     "avarukku mūṉṟu makaṉkaḷ — He has three sons."
    ],
    [
     "எனக்கு ஒரு தங்கை இல்லை, எனக்கு இரண்டு தங்கைகள் இருக்கிறார்கள்.",
     "eṉakku oru taṅkai illai, eṉakku iraṇṭu taṅkaikaḷ irukkiṟārkaḷ. — I don’t have one younger sister, I have two."
    ],
    [
     "எனக்கு பல நண்பர்கள் உண்டு.",
     "eṉakku pala naṇparkaḷ uṇṭu. — I have many friends."
    ]
   ],
   "drills": [
    [
     "Say in Tamil: He is ten years old. (a boy)",
     [
      "அவனுக்கு பத்து வயது."
     ]
    ],
    [
     "Say in Tamil: She is ten years old. (a girl)",
     [
      "அவளுக்கு பத்து வயது."
     ]
    ],
    [
     "Say in Tamil: She is eight. (a girl)",
     [
      "அவளுக்கு எட்டு வயது"
     ]
    ],
    [
     "Say in Tamil, with the respectful word for “he” and no verb: He has three sons.",
     [
      "அவருக்கு மூன்று மகன்கள்"
     ]
    ],
    [
     "Ask politely in Tamil: How many children do you have?",
     [
      "உங்களுக்கு எத்தனை குழந்தைகள்?"
     ]
    ],
    [
     "Say in Tamil, ending with உண்டு: I have many friends.",
     [
      "எனக்கு பல நண்பர்கள் உண்டு."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "எத்தனை குழந்தைகள்?",
   "lines": [
    [
     "A",
     "உங்களுக்கு எத்தனை குழந்தைகள்?",
     "uṅkaḷukku ettaṉai kuḻantaikaḷ? — How many children do you have?"
    ],
    [
     "B",
     "இரண்டு. ஒரு மகன், ஒரு மகள்.",
     "iraṇṭu. oru makaṉ, oru makaḷ. — Two. One son and one daughter."
    ],
    [
     "A",
     "அவனுக்கு எத்தனை வயது?",
     "avaṉukku ettaṉai vayatu? — How old is he?"
    ],
    [
     "B",
     "அவனுக்கு பத்து வயது.",
     "avaṉukku pattu vayatu. — He is ten years old."
    ],
    [
     "A",
     "அவளுக்கு எத்தனை வயது?",
     "avaḷukku ettaṉai vayatu? — And how old is she?"
    ],
    [
     "B",
     "அவளுக்கு எட்டு வயது.",
     "avaḷukku eṭṭu vayatu. — She is eight."
    ],
    [
     "A",
     "அவர் யார்? அவர் உங்களுடைய நண்பரா?",
     "avar yār? avar uṅkaḷuṭaiya naṇparā? — Who is he? Is he a friend of yours?"
    ],
    [
     "B",
     "ஆம். அவருக்கு மூன்று மகன்கள்.",
     "ām. avarukku mūṉṟu makaṉkaḷ. — Yes. He has three sons."
    ]
   ],
   "qs": [
    {
     "q": "How old is the son?",
     "a": [
      "ten",
      "10",
      "ten years old"
     ]
    },
    {
     "q": "How many sons does the friend have?",
     "a": [
      "three",
      "3",
      "three sons"
     ]
    }
   ]
  },
  "text": {
   "title": "என் நண்பர்கள்",
   "kind": "Story",
   "paras": [
    [
     "வணக்கம்! நான் பெரிய பெண். எனக்கு பத்து வயது.",
     "vaṇakkam! nāṉ periya peṇ. eṉakku pattu vayatu. — Hello! I am a big girl. I am ten years old."
    ],
    [
     "எனக்கு ஒரு தங்கை இருக்கிறாள். அவளுக்கு எட்டு வயது. அவளுக்கு பச்சை பிடிக்கும்.",
     "eṉakku oru taṅkai irukkiṟāḷ. avaḷukku eṭṭu vayatu. avaḷukku paccai piṭikkum. — I have a younger sister. She is eight. She likes green."
    ],
    [
     "எனக்கு பல நண்பர்கள் உண்டு. புத்தகங்களும் என் நண்பர்கள் தான்!",
     "eṉakku pala naṇparkaḷ uṇṭu. puttakaṅkaḷum eṉ naṇparkaḷ tāṉ! — I have many friends. Books are my friends too!"
    ],
    [
     "ஆனால் என் மிகச் சிறந்த நண்பர் யார்? என் அம்மா!",
     "āṉāl eṉ mikac ciṟanta naṇpar yār? eṉ ammā! — But who is my best friend? My mother!"
    ]
   ],
   "qs": [
    {
     "q": "How old is the girl who is speaking?",
     "a": [
      "ten",
      "10",
      "ten years old"
     ]
    },
    {
     "q": "How old is her younger sister?",
     "a": [
      "eight",
      "8",
      "eight years old"
     ]
    },
    {
     "q": "Which colour does her sister like?",
     "a": [
      "green"
     ]
    },
    {
     "q": "Which things are also her friends?",
     "a": [
      "books"
     ]
    },
    {
     "q": "Who is her best friend?",
     "a": [
      "her mother",
      "mother",
      "her mum",
      "her mom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 or 6 short sentences about yourself and your family: your age, your brothers, sisters or children, how old one of them is, and your friends.",
   "sub": "Use -க்கு + number + வயது for ages, and the same pattern to count people.",
   "use": [
    "தங்கை",
    "பல",
    "உண்டு"
   ],
   "model": [
    "வணக்கம்! எனக்கு பத்து வயது. எனக்கு ஒரு தங்கை இருக்கிறாள். அவளுக்கு எட்டு வயது. எனக்கு பல நண்பர்கள் உண்டு. புத்தகங்களும் என் நண்பர்கள் தான்!",
    "Every sentence about age or family starts with the person in -க்கு."
   ]
  }
 }
]);
