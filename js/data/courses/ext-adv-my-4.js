import { advBlock } from './_adv.js';

// Burmese B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MY_4 = advBlock('my', 37, [
 {
  "level": "A1",
  "title": "သူက ခန့်တယ်: describing people and things",
  "goal": "Describe how a person or thing is (handsome, beautiful, soft, fast) and what someone is good at.",
  "can": [
   "Describe a person with a quality verb and -တယ်: သူက ခန့်တယ်။",
   "Say “very” with အရမ်း before the verb: ထောမ်က စကားအရမ်းပြောတယ်။",
   "Say what someone is good at with … တော်တယ်: မသူဇာ က အက တော်တယ်။"
  ],
  "words": [
   [
    "ခန့်",
    "handsome",
    "adj",
    "hkan."
   ],
   [
    "လှ",
    "beautiful, pretty",
    "adj",
    "hla."
   ],
   [
    "ချော",
    "good-looking",
    "adj",
    "hkyau:"
   ],
   [
    "ကြည့်ကောင်း",
    "good-looking (literally “good to look at”)",
    "adj",
    "kyi kaung"
   ],
   [
    "ယောက်ျားပီသ",
    "manly, handsome",
    "adj",
    "yauk kya pi tha"
   ],
   [
    "ထောပတ်",
    "butter",
    "n",
    "htau:pat"
   ],
   [
    "ပြော့",
    "soft",
    "adj",
    "pyaw"
   ],
   [
    "အက",
    "dance, dancing",
    "n",
    "a.ka."
   ],
   [
    "တော်",
    "be good at, skilful",
    "adj",
    "tau"
   ],
   [
    "အရမ်း",
    "very, too",
    "adv",
    "a.ram:"
   ],
   [
    "ဆိုး",
    "bad",
    "adj",
    "hcui:"
   ],
   [
    "မျက်မှန်",
    "glasses",
    "n",
    "myakhman"
   ],
   [
    "လိုက်",
    "suit, look good on",
    "v",
    "luik"
   ],
   [
    "ပျော်ရွှင်",
    "cheerful, happy",
    "adj",
    "pyaw shwin"
   ]
  ],
  "grammar": {
   "title": "Describing with quality verbs",
   "summary": "A quality word works like a verb and takes -တယ်: သူက ခန့်တယ်။ (He is handsome.)",
   "body": [
    "In Burmese a quality word such as **ခန့်** (khant, handsome) or **လှ** (hla, beautiful) is used like a verb. It comes at the end of the sentence and takes the statement ending **-တယ်**; there is no separate word for “is”. Compare **သူက ခန့်တယ်။** (He is handsome.) and **မင်းက လှတယ်။** (You’re beautiful.).",
    "The person or thing you describe comes first, and in most examples it is followed by **က**: **သူက ကြည့်ကောင်းတယ်။** (He is handsome.). The marker can also be left out, as in **ထောပတ်ပြော့တယ်။** (Butter is soft.). Because Burmese puts the verb last, the quality word always closes the sentence.",
    "To say “very”, put **အရမ်း** (a yan) directly before the verb: **ထောမ်က စကားအရမ်းပြောတယ်။** (Tom is very chatty, literally “Tom talks speech very much”).",
    "A skill is described in the same way: name the activity, then **တော်** (taw, be good at) with -တယ်: **မသူဇာ က အက တော်တယ်။** (Ma Thuza dances well, literally “Ma Thuza is good at dancing”).",
    "Several quality verbs can express one idea. The corpus translates **သူက ခန့်တယ်။**, **သူ က ချော တယ်။**, **သူက ကြည့်ကောင်းတယ်။** and **သူ က ယောက်ျားပီသ တယ်။** all as “He is handsome.”"
   ],
   "ex": [
    [
     "သူက ခန့်တယ်။",
     "thu ka khant deh. — He is handsome."
    ],
    [
     "မင်းက လှတယ်။",
     "min ka hla deh. — You're beautiful."
    ],
    [
     "ထောပတ်ပြော့တယ်။",
     "htaw bat pyaw deh. — Butter is soft."
    ],
    [
     "မသူဇာ က အက တော်တယ်။",
     "ma thu za ka a ka taw deh. — Ma Thuza dances well."
    ],
    [
     "ထောမ်က စကားအရမ်းပြောတယ်။",
     "htawm ka za ga a yan pyaw deh. — Tom is very chatty."
    ],
    [
     "သူက ကြည့်ကောင်းတယ်။",
     "thu ka kyi kaung deh. — He is handsome."
    ]
   ],
   "drills": [
    [
     "Say in Burmese (to a friend): You’re beautiful.",
     [
      "မင်းက လှတယ်။",
      "မင်းက ချောတယ်။"
     ]
    ],
    [
     "Say in Burmese: Butter is soft.",
     [
      "ထောပတ်ပြော့တယ်။"
     ]
    ],
    [
     "Say in Burmese: Ma Thuza dances well.",
     [
      "မသူဇာ က အက တော်တယ်။"
     ]
    ],
    [
     "Say in Burmese: Tom is very chatty.",
     [
      "ထောမ်က စကားအရမ်းပြောတယ်။"
     ]
    ],
    [
     "Say in Burmese: He is handsome.",
     [
      "သူက ခန့်တယ်။",
      "သူက ကြည့်ကောင်းတယ်။",
      "သူ က ချော တယ်။",
      "သူ က ယောက်ျားပီသ တယ်။"
     ]
    ],
    [
     "Say in Burmese (to a friend): Those glasses look good on you.",
     [
      "ဒီ မျက်မှန် က နင် နဲ့ လိုက်တယ်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at a photo",
   "lines": [
    [
     "A",
     "သူက ဘယ်သူလဲ။",
     "thu ka beh thu leh? — Who is he?"
    ],
    [
     "B",
     "ထောမ်က ငါတို့ သူငယ်ချင်းပါ။",
     "htawm ka nga do tha nge gyin ba. — Tom is our friend."
    ],
    [
     "A",
     "သူက ခန့်တယ်။",
     "thu ka khant deh. — He is handsome."
    ],
    [
     "B",
     "ဟုတ်တယ်။ ထောမ်က စကားအရမ်းပြောတယ်။",
     "hote deh. htawm ka za ga a yan pyaw deh. — Yes. Tom is very chatty."
    ],
    [
     "A",
     "သူက အမြဲ ပျော်ရွှင်နေတာပဲ။",
     "thu ka a myeh pyaw shwin nei da beh. — He is always cheerful."
    ],
    [
     "B",
     "ဒီ မျက်မှန် က နင် နဲ့ လိုက်တယ်။",
     "di myet hman ka nin neh laik deh. — Those glasses look good on you."
    ],
    [
     "A",
     "ကျေးဇူးပဲ။",
     "kyei zu beh. — Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "Who is Tom?",
     "a": [
      "Their friend",
      "He is their friend",
      "Our friend"
     ]
    },
    {
     "q": "What does B say about Tom’s speech?",
     "a": [
      "He is very chatty",
      "He talks a lot"
     ]
    },
    {
     "q": "What does B compliment A on?",
     "a": [
      "A’s glasses",
      "The glasses look good on A"
     ]
    }
   ]
  },
  "text": {
   "title": "My friend Tom",
   "kind": "Story",
   "paras": [
    [
     "ထောမ်က ငါတို့ သူငယ်ချင်းပါ။ သူက ခန့်တယ်။ သူက အမြဲ ပျော်ရွှင်နေတာပဲ။",
     "htawm ka nga do tha nge gyin ba. thu ka khant deh. thu ka a myeh pyaw shwin nei da beh. — Tom is our friend. He is handsome. He is always cheerful."
    ],
    [
     "ထောမ်က စကားအရမ်းပြောတယ်။ ဒီ မျက်မှန် က ထောမ် နဲ့ လိုက်တယ်။",
     "htawm ka za ga a yan pyaw deh. di myet hman ka htawm neh laik deh. — Tom is very chatty. These glasses look good on Tom."
    ],
    [
     "မသူဇာ က အက တော်တယ်။ မသူဇာ က လှတယ်။",
     "ma thu za ka a ka taw deh. ma thu za ka hla deh. — Ma Thuza dances well. Ma Thuza is beautiful."
    ]
   ],
   "qs": [
    {
     "q": "How is Tom described?",
     "a": [
      "Handsome, cheerful and chatty",
      "He is handsome",
      "He is always cheerful"
     ]
    },
    {
     "q": "What is Ma Thuza good at?",
     "a": [
      "Dancing",
      "She dances well"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a friend or a family member in 4–6 short Burmese sentences: who the person is, how they look and what they are good at.",
   "sub": "Names the person and the relationship (… ပါ), uses at least two quality verbs with -တယ်, one with အရမ်း, and one skill with … တော်တယ်.",
   "use": [
    "ခန့်",
    "အက",
    "ပျော်ရွှင်"
   ],
   "model": [
    "ထောမ်က ငါတို့ သူငယ်ချင်းပါ။ သူက ခန့်တယ်။ ထောမ်က စကားအရမ်းပြောတယ်။ သူက အမြဲ ပျော်ရွှင်နေတာပဲ။ မသူဇာ က အက တော်တယ်။",
    "Each sentence ends in a quality verb with -တယ် (or ပါ after a noun), and အရမ်း sits directly before the verb it strengthens."
   ]
  }
 },
 {
  "level": "A2",
  "title": "တောင်းပန်ပါတယ်: apologies and sympathy on the phone",
  "goal": "Apologise for something you forgot, explain briefly, and show sympathy on the phone or in a message.",
  "can": [
   "Apologise with … လို့ / … တာ တောင်းပန်ပါတယ်",
   "Say you forgot to do something with V-ဖို့ မေ့သွားခဲ့",
   "Show sympathy with … အတွက် စိတ်မကောင်းပါဘူး"
  ],
  "words": [
   [
    "တောင်းပန်",
    "apologise",
    "v",
    "taung:pan"
   ],
   [
    "မေ့",
    "forget",
    "v",
    "me."
   ],
   [
    "ဖုန်း",
    "phone",
    "n",
    "hpun:"
   ],
   [
    "ဖုန်းခေါ်",
    "call on the phone",
    "v",
    "hpone khaw"
   ],
   [
    "ဖုန်းဆက်",
    "phone, ring up",
    "v",
    "hpun:hcak"
   ],
   [
    "စိတ်မကောင်း",
    "feel sorry, be sad",
    "phrase",
    "seik ma kaung"
   ],
   [
    "အလုပ်ရှုပ်",
    "be busy",
    "v",
    "a lote shote"
   ],
   [
    "အိမ်စာ",
    "homework",
    "n",
    "imca"
   ],
   [
    "နောက်ကျ",
    "be late",
    "v",
    "naukkya."
   ],
   [
    "နှုတ်ဆက်",
    "say goodbye, greet",
    "v",
    "hnuthcak"
   ],
   [
    "အချိန်",
    "time",
    "n",
    "a.hkyin"
   ]
  ],
  "grammar": {
   "title": "Apologising and showing sympathy",
   "summary": "Give the reason first, then apologise: ငါ နင့်ကို ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့လို့ ငါ တောင်းပန် ပါတယ်။ (I’m sorry that I forgot to call you.)",
   "body": [
    "To apologise, say first what happened, then **လို့** (because) or **-တာ** (the fact that), and end with **တောင်းပန်ပါတယ်** (I apologise). Both are attested: **… မေ့သွားခဲ့လို့ ငါ တောင်းပန် ပါတယ်။** and **… မေ့သွားခဲ့တာ ကျွန်တော် တောင်းပန် ပါတယ်။** The choice of pronoun sets the tone: ငါ / နင် with a friend, ကျွန်တော် / ခင်ဗျား politely.",
    "“Forget to do” is the verb + **-ဖို့** (to) + **မေ့သွား** (forget): **ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့** (forgot to call). **ဖုန်းခေါ်** and **ဖုန်းဆက်** both mean “to phone”: **ခင်ဗျား ကို ဖုန်းဆက်ဖို့ မေ့သွားခဲ့တာ**.",
    "To show sympathy, name the person + **အတွက်** (for) + **စိတ်မကောင်းပါဘူး**, literally “for you, (my) mind is not good”: **မင်းအတွက် စိတ်မကောင်းပါဘူး။** (I’m sorry for you.) The negative frame မ … ပါဘူး is the usual polite negative.",
    "To reassure someone, use the verb + **-လို့ရပါတယ်** (it is fine to, you may): **ဘယ်အချိန်ပဲဖြစ်ဖြစ် ကြိုက်တဲ့အချိန် ဖုန်းခေါ်လို့ရပါတယ်။** (You can call me anytime you like.) To play an offence down, put **ပဲ** (only) after the amount: **ကျွန်တော် ငါး မိနစ် ပဲ နောက်ကျ တာ ပါ ခင်ဗျား။** (I was only five minutes late.)"
   ],
   "ex": [
    [
     "ငါ နင့်ကို ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့လို့ ငါ တောင်းပန် ပါတယ်။",
     "nga nin go hpone khaw bo mei thwa geh lo nga taung ban ba deh. — I'm sorry that I forgot to call you."
    ],
    [
     "ကျွန်တော် ခင်ဗျား ကို ဖုန်းဆက်ဖို့ မေ့သွားခဲ့တာ ကျွန်တော် တောင်းပန် ပါတယ်။",
     "kya naw khin bya go hpone hset hpo mei thwa geh da kya naw taung ban ba deh. — I'm sorry I forgot to call you."
    ],
    [
     "မင်းအတွက် စိတ်မကောင်းပါဘူး။",
     "min a twet seik ma kaung ba bu. — I'm sorry for you."
    ],
    [
     "သူမအတွက် စိတ်မကောင်းပါဘူး။",
     "thu ma a twet seik ma kaung ba bu. — I feel sorry for her."
    ],
    [
     "ဘယ်အချိန်ပဲဖြစ်ဖြစ် ကြိုက်တဲ့အချိန် ဖုန်းခေါ်လို့ရပါတယ်။",
     "beh a chein beh hpyit hpyit kyaik teh a chein hpone khaw lo ya ba deh. — You can call me anytime you like."
    ],
    [
     "ကျွန်တော် ငါး မိနစ် ပဲ နောက်ကျ တာ ပါ ခင်ဗျား။",
     "kya naw nga mi nit beh nauk kya da ba khin bya. — I was only five minutes late."
    ]
   ],
   "drills": [
    [
     "Say in Burmese (to a friend): I’m sorry that I forgot to call you.",
     [
      "ငါ နင့်ကို ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့လို့ ငါ တောင်းပန် ပါတယ်။",
      "ငါ နင့်ကို ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့တာ ငါ တောင်းပန် ပါတယ်။"
     ]
    ],
    [
     "Say in Burmese (politely, as a man, to ခင်ဗျား): I’m sorry I forgot to call you.",
     [
      "ကျွန်တော် ခင်ဗျား ကို ဖုန်းဆက်ဖို့ မေ့သွားခဲ့တာ ကျွန်တော် တောင်းပန် ပါတယ်။",
      "ကျွန်တော် ခင်ဗျား ကို ဖုန်းဆက်ဖို့ မေ့သွားမိလို့ ကျွန်တော် တောင်းပန် ပါတယ်နော်။"
     ]
    ],
    [
     "Say in Burmese (to a friend): I’m sorry for you.",
     [
      "မင်းအတွက် စိတ်မကောင်းပါဘူး။"
     ]
    ],
    [
     "Say in Burmese: I feel sorry for her.",
     [
      "သူမအတွက် စိတ်မကောင်းပါဘူး။"
     ]
    ],
    [
     "Say in Burmese: You can call me anytime you like.",
     [
      "ဘယ်အချိန်ပဲဖြစ်ဖြစ် ကြိုက်တဲ့အချိန် ဖုန်းခေါ်လို့ရပါတယ်။"
     ]
    ],
    [
     "Say in Burmese (politely, as a man): I was only five minutes late.",
     [
      "ကျွန်တော် ငါး မိနစ် ပဲ နောက်ကျ တာ ပါ ခင်ဗျား။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A late phone call",
   "lines": [
    [
     "B",
     "ဟဲလို။",
     "heh lo. — Hello!"
    ],
    [
     "A",
     "ဟိုင်း၊ တွမ်။ ငါ နင့်ကို ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့လို့ ငါ တောင်းပန် ပါတယ်။",
     "haing, tom. nga nin go hpone khaw bo mei thwa geh lo nga taung ban ba deh. — Hi, Tom. I'm sorry that I forgot to call you."
    ],
    [
     "B",
     "ကိစ္စမရှိပါဘူး။",
     "keik sa ma shi ba bu. — Never mind!"
    ],
    [
     "A",
     "ငါ ငါ့အိမ်စာတွေနဲ့ အလုပ်ရှုပ်နေတယ်။",
     "nga nga ein za dwei neh a lote shote nei deh. — I'm busy with my homework."
    ],
    [
     "B",
     "မယ်ရီ က နည်းနည်း ဖျားနေ သလိုပဲ။",
     "meh ri ka neh neh hpya nei tha lo beh. — Mary looks a bit sick."
    ],
    [
     "A",
     "သူမအတွက် စိတ်မကောင်းပါဘူး။",
     "thu ma a twet seik ma kaung ba bu. — I feel sorry for her."
    ],
    [
     "B",
     "ဘယ်အချိန်ပဲဖြစ်ဖြစ် ကြိုက်တဲ့အချိန် ဖုန်းခေါ်လို့ရပါတယ်။",
     "beh a chein beh hpyit hpyit kyaik teh a chein hpone khaw lo ya ba deh. — You can call me anytime you like."
    ],
    [
     "A",
     "ကျေးဇူးပဲ။ နှုတ်ဆက် တယ်နော်!",
     "kyei zu beh. hnote hset teh naw! — Thanks! Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Why does A apologise?",
     "a": [
      "A forgot to call Tom",
      "For forgetting to call"
     ]
    },
    {
     "q": "Why was A busy?",
     "a": [
      "Homework",
      "Because of homework"
     ]
    },
    {
     "q": "Who seems to be ill?",
     "a": [
      "Mary"
     ]
    }
   ]
  },
  "text": {
   "title": "A message to a friend",
   "kind": "Letter",
   "paras": [
    [
     "ငါ နင့်ကို ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့လို့ ငါ တောင်းပန် ပါတယ်။ ငါ ငါ့အိမ်စာတွေနဲ့ အလုပ်ရှုပ်နေတယ်။",
     "nga nin go hpone khaw bo mei thwa geh lo nga taung ban ba deh. nga nga ein za dwei neh a lote shote nei deh. — I'm sorry that I forgot to call you. I'm busy with my homework."
    ],
    [
     "မယ်ရီ က နည်းနည်း ဖျားနေ သလိုပဲ။ သူမအတွက် စိတ်မကောင်းပါဘူး။",
     "meh ri ka neh neh hpya nei tha lo beh. thu ma a twet seik ma kaung ba bu. — Mary looks a bit sick. I feel sorry for her."
    ],
    [
     "ဘယ်အချိန်ပဲဖြစ်ဖြစ် ကြိုက်တဲ့အချိန် ဖုန်းခေါ်လို့ရပါတယ်။ နှုတ်ဆက် တယ်နော်!",
     "beh a chein beh hpyit hpyit kyaik teh a chein hpone khaw lo ya ba deh. hnote hset teh naw! — You can call me anytime you like. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "What did the writer forget?",
     "a": [
      "To call",
      "To phone the friend"
     ]
    },
    {
     "q": "When can the friend call?",
     "a": [
      "Anytime",
      "Anytime they like"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You forgot to phone a friend. Write a short message: apologise, give the reason, ask after someone who is ill and invite your friend to call back.",
   "sub": "An apology with … လို့ / … တာ တောင်းပန်ပါတယ်, a reason, a sympathy line with … အတွက် စိတ်မကောင်းပါဘူး, and V-လို့ရပါတယ် to invite a call.",
   "use": [
    "တောင်းပန်",
    "အလုပ်ရှုပ်",
    "ဖုန်းခေါ်"
   ],
   "model": [
    "ငါ နင့်ကို ဖုန်း ခေါ်ဖို့ မေ့သွားခဲ့လို့ ငါ တောင်းပန် ပါတယ်။ ငါ ငါ့အိမ်စာတွေနဲ့ အလုပ်ရှုပ်နေတယ်။ သူမအတွက် စိတ်မကောင်းပါဘူး။ ဘယ်အချိန်ပဲဖြစ်ဖြစ် ကြိုက်တဲ့အချိန် ဖုန်းခေါ်လို့ရပါတယ်။ နှုတ်ဆက် တယ်နော်!",
    "The message keeps the friendly ငါ / နင် register throughout and puts the reason before တောင်းပန် ပါတယ်."
   ]
  }
 },
 {
  "level": "B1",
  "title": "မျှော်လင့်ပါတယ်: hopes, wishes and decisions",
  "goal": "Talk about plans you have decided on, things you hope for and what you want others to do.",
  "can": [
   "Say what you hope with … လို့ မျှော်လင့်ပါတယ် and V-ဖို့ မျှော်လင့်တယ်",
   "Report a decision with … မယ်လို့ ဆုံးဖြတ်လိုက်ပြီ and V-ဖို့ ဆုံးဖြတ်",
   "Say what you want someone else to do with V-စေချင်"
  ],
  "words": [
   [
    "ဆန္ဒ",
    "wish, desire",
    "n",
    "hcanda."
   ],
   [
    "မင်္ဂလာပွဲ",
    "wedding",
    "n",
    "min ga la pweh"
   ],
   [
    "ကျင်းပ",
    "hold (an event)",
    "v",
    "pa."
   ],
   [
    "သီးသန့်",
    "private, separate",
    "adj",
    "san."
   ],
   [
    "ချယ်လို",
    "cello",
    "n",
    "cheh lo"
   ],
   [
    "စန္ဒယား",
    "piano",
    "n",
    "san da ya"
   ],
   [
    "တီးတတ်",
    "be able to play (an instrument)",
    "v",
    "ti tat"
   ],
   [
    "ထာဝရ",
    "forever",
    "adv",
    "htawa.ra."
   ],
   [
    "တည်မြဲ",
    "last, endure",
    "v",
    "ti myeh"
   ],
   [
    "အနမ်း",
    "kiss",
    "n",
    "a nan"
   ],
   [
    "လက်ထပ်",
    "marry",
    "v",
    "lakhtap"
   ],
   [
    "လက်စွပ်",
    "ring",
    "n",
    "lakcwap"
   ],
   [
    "ဂုဏ်ယူ",
    "be proud; congratulate",
    "v",
    "gone yu"
   ]
  ],
  "grammar": {
   "title": "Hoping, wishing and deciding",
   "summary": "Quote the plan with လို့ and add the verb of deciding: သီးသန့် မင်္ဂလာပွဲလေး ပဲ ကျင်းပ မယ်လို့ ငါတို့ ဆုံးဖြတ် လိုက် ပြီ။ (We’ve decided to have a private wedding ceremony.)",
   "body": [
    "To hope that something will happen, put the hoped-for event in the future with **-မယ်**, close it with **လို့**, and add **မျှော်လင့်ပါတယ်**: **ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ပျော်ရွှင် မယ် လို့ မျှော်လင့် ပါ တယ်။** (I hope that you enjoy this holiday season.)",
    "To hope or wish to do something yourself, use the verb + **-ဖို့** with **မျှော်လင့်** or with **ဆန္ဒ ရှိ** (have the wish): **ကျွန်တော် ချယ်လို ကောင်းကောင်း တီးတတ် ဖို့ မျှော်လင့် တယ်။** and **… တီးတတ် ဖို့ ဆန္ဒ ရှိတယ်။** The corpus translates both as “I wish that I could play the cello better.”",
    "A decision is reported in the same two ways: a quoted plan with **-မယ်လို့** before **ဆုံးဖြတ်**, as in **သီးသန့် မင်္ဂလာပွဲလေး ပဲ ကျင်းပ မယ်လို့ ငါတို့ ဆုံးဖြတ် လိုက် ပြီ။**, or the verb + **-ဖို့** before ဆုံးဖြတ်, as in **… တွမ် နေဖို့ ဆုံးဖြတ် လိုက် သည်။** (Tom decided to stay up …). **လိုက်** after the verb marks the decision as made.",
    "When you want something to happen or someone else to act, add **-စေ** before **-ချင်**: **တွမ် က သူတို့ ရဲ့ အနမ်း တွေ ကို ထာဝရ တည်မြဲ စေချင် ခဲ့တာ။** (Tom wished that their kiss would last forever.) and the question **ငါ့ ကို မင်း ဥ ဘယ် နှစ်လုံး လောက် ဝယ် စေချင်တာလဲ။** (How many eggs do you want me to buy?)."
   ],
   "ex": [
    [
     "ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ‌ပျော်ရွှင် မယ် လို့ မျှော်လင့် ပါ တယ်။",
     "di a lat yet ya thi hma khin bya pyaw shwin meh lo hmyaw lint ba deh. — I hope that you enjoy this holiday season."
    ],
    [
     "ကျွန်တော် ချယ်လို ကောင်းကောင်း တီးတတ် ဖို့ မျှော်လင့် တယ်။",
     "kya naw cheh lo kaung gaung ti tat hpo hmyaw lint deh. — I wish that I could play the cello better."
    ],
    [
     "ကျွန်တော် ချယ်လို ကောင်းကောင်း တီးတတ် ဖို့ ဆန္ဒ ရှိတယ်။",
     "kya naw cheh lo kaung gaung ti tat hpo hsan da shi deh. — I wish that I could play the cello better."
    ],
    [
     "သီးသန့် မင်္ဂလာပွဲလေး ပဲ ကျင်းပ မယ်လို့ ငါတို့ ဆုံးဖြတ် လိုက် ပြီ။",
     "thi thant min ga la pweh lei beh kyin pa meh lo nga do hsone hpyat laik pi. — We've decided to have a private wedding ceremony."
    ],
    [
     "မယ်ရီ အိမ် ပြန်ရောက် တဲ့ အထိ တွမ် နေဖို့ ဆုံးဖြတ် လိုက် သည်။",
     "meh ri ein pyan yauk teh a hti tom nei bo hsone hpyat laik thi. — Tom decided to stay up until Mary got home."
    ],
    [
     "တွမ် က သူတို့ ရဲ့ အနမ်း တွေ ကို ထာဝရ တည်မြဲ စေချင် ခဲ့တာ။",
     "tom ka thu do yeh a nan dwei go hta wa ra ti myeh zei chin geh da. — Tom wished that their kiss would last forever."
    ]
   ],
   "drills": [
    [
     "Say in Burmese (politely, to ခင်ဗျား): I hope that you enjoy this holiday season.",
     [
      "ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ‌ပျော်ရွှင် မယ် လို့ မျှော်လင့် ပါ တယ်။"
     ]
    ],
    [
     "Say in Burmese with မျှော်လင့်: I wish that I could play the cello better.",
     [
      "ကျွန်တော် ချယ်လို ကောင်းကောင်း တီးတတ် ဖို့ မျှော်လင့် တယ်။"
     ]
    ],
    [
     "Say in Burmese with ဆန္ဒ: I wish that I could play the cello better.",
     [
      "ကျွန်တော် ချယ်လို ကောင်းကောင်း တီးတတ် ဖို့ ဆန္ဒ ရှိတယ်။"
     ]
    ],
    [
     "Say in Burmese (informally): We’ve decided to have a private wedding ceremony.",
     [
      "သီးသန့် မင်္ဂလာပွဲလေး ပဲ ကျင်းပ မယ်လို့ ငါတို့ ဆုံးဖြတ် လိုက် ပြီ။"
     ]
    ],
    [
     "Say in Burmese (as a man): I already have the wedding rings.",
     [
      "ကျွန်တော့် မှာ လက်ထပ် လက်စွပ် တော့ ရှိထား ပြီးပြီ။"
     ]
    ],
    [
     "Say in Burmese (to a friend): How many eggs do you want me to buy?",
     [
      "ငါ့ ကို မင်း ဥ ဘယ် နှစ်လုံး လောက် ဝယ် စေချင်တာလဲ။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Wedding plans",
   "lines": [
    [
     "A",
     "သီးသန့် မင်္ဂလာပွဲလေး ပဲ ကျင်းပ မယ်လို့ ငါတို့ ဆုံးဖြတ် လိုက် ပြီ။",
     "thi thant min ga la pweh lei beh kyin pa meh lo nga do hsone hpyat laik pi. — We've decided to have a private wedding ceremony."
    ],
    [
     "B",
     "ဂုဏ်ယူပါတယ်။",
     "gone yu ba deh. — Congratulations!"
    ],
    [
     "A",
     "ငါ့မှာ လက်ထပ် လက်စွပ် တော့ ရှိထား ပြီးပြီ။",
     "nga hma let htat let swut taw shi hta pi bi. — I already have the wedding rings."
    ],
    [
     "B",
     "မင်းဘာပဲ လိုချင်လိုချင် ငါလုပ်ပေးမယ်။",
     "min ba beh lo chin lo chin nga lote pei meh. — I will do whatever you wish."
    ],
    [
     "A",
     "ငါ တွမ် နဲ့ စျေးဝယ်ထွက် ဖို့ ရှိတယ်။",
     "nga tom neh zei weh htwet hpo shi deh. — I have to go shopping with Tom."
    ],
    [
     "B",
     "ငါ့ ကို မင်း ဥ ဘယ် နှစ်လုံး လောက် ဝယ် စေချင်တာလဲ။",
     "nga go min u beh hna lone lauk weh zei chin da leh? — How many eggs do you want me to buy?"
    ],
    [
     "A",
     "ဥ ဆယ်လုံး ဝယ်ပေးပါ။",
     "u hseh lone weh pei ba. — Please buy ten eggs."
    ],
    [
     "B",
     "ပျော်ရွင်ပါစေ။",
     "pyaw shwin ba zei. — Have fun."
    ]
   ],
   "qs": [
    {
     "q": "What kind of wedding have they decided on?",
     "a": [
      "A private one",
      "A private wedding ceremony"
     ]
    },
    {
     "q": "What does A already have?",
     "a": [
      "The wedding rings",
      "The rings"
     ]
    },
    {
     "q": "What will B buy?",
     "a": [
      "Eggs",
      "Ten eggs"
     ]
    }
   ]
  },
  "text": {
   "title": "A letter about our plans",
   "kind": "Letter",
   "paras": [
    [
     "သီးသန့် မင်္ဂလာပွဲလေး ပဲ ကျင်းပ မယ်လို့ ကျွန်တော်တို့ ဆုံးဖြတ် လိုက် ပြီ။ ကျွန်တော့် မှာ လက်ထပ် လက်စွပ် တော့ ရှိထား ပြီးပြီ။",
     "thi thant min ga la pweh lei beh kyin pa meh lo kya naw do hsone hpyat laik pi. kya naw hma let htat let swut taw shi hta pi bi. — We've decided to have a private wedding ceremony. I already have the wedding rings."
    ],
    [
     "ကျွန်တော် ချယ်လို ကောင်းကောင်း တီးတတ် ဖို့ ဆန္ဒ ရှိတယ်။ ကျွန်တော် နဲ့ စစ်တုရင် ကစားဖို့ တယောက်ယောက် ကို ရှာ နေ တာ ပါ။",
     "kya naw cheh lo kaung gaung ti tat hpo hsan da shi deh. kya naw neh sit ta yin ga za bo ta yauk yauk go sha nei da ba. — I wish that I could play the cello better. I'm also looking for somebody to play chess with."
    ],
    [
     "ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ‌ပျော်ရွှင် မယ် လို့ မျှော်လင့် ပါ တယ်။ ကံကောင်းပါစေ။",
     "di a lat yet ya thi hma khin bya pyaw shwin meh lo hmyaw lint ba deh. kan kaung ba zei. — I hope that you enjoy this holiday season. Good luck."
    ]
   ],
   "qs": [
    {
     "q": "What has the writer decided?",
     "a": [
      "To have a private wedding",
      "A private wedding ceremony"
     ]
    },
    {
     "q": "Which instrument does the writer wish to play better?",
     "a": [
      "The cello",
      "Cello"
     ]
    },
    {
     "q": "What does the writer hope for the reader?",
     "a": [
      "That they enjoy the holiday season",
      "A happy holiday season"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend about a decision you have made and what you hope for: say what you decided, what is already ready, one personal wish and one good wish for your friend.",
   "sub": "A decision with … မယ်လို့ ဆုံးဖြတ်လိုက်ပြီ, a wish with V-ဖို့ ဆန္ဒ ရှိတယ် or မျှော်လင့်တယ်, and a hope for the reader with … မယ် လို့ မျှော်လင့်ပါတယ်.",
   "use": [
    "မင်္ဂလာပွဲ",
    "ချယ်လို",
    "လက်စွပ်"
   ],
   "model": [
    "သီးသန့် မင်္ဂလာပွဲလေး ပဲ ကျင်းပ မယ်လို့ ကျွန်တော်တို့ ဆုံးဖြတ် လိုက် ပြီ။ ကျွန်တော့် မှာ လက်ထပ် လက်စွပ် တော့ ရှိထား ပြီးပြီ။ ကျွန်တော် ချယ်လို ကောင်းကောင်း တီးတတ် ဖို့ ဆန္ဒ ရှိတယ်။ ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ‌ပျော်ရွှင် မယ် လို့ မျှော်လင့် ပါ တယ်။",
    "The model keeps the polite ကျွန်တော် / ခင်ဗျား register and uses three different frames: a quoted decision, a -ဖို့ wish and a -မယ် လို့ hope."
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ခြင်း and -မှု: turning verbs into nouns",
  "goal": "Talk about activities, feelings and events as things, using nouns made from verbs.",
  "can": [
   "Make an activity noun with -ခြင်း: ဆေးလိပ်သောက်ခြင်း (smoking)",
   "Make a state or event noun with -မှု: လူကြိုက်များမှု (popularity), မတော်တဆမှု (accident)",
   "Recognise abstract nouns with the prefix အ-: အချစ်, အမုန်း"
  ],
  "words": [
   [
    "ဆေးလိပ်သောက်ခြင်း",
    "smoking",
    "n",
    "hsei leik thauk chin"
   ],
   [
    "ကျန်းမာရေး",
    "health",
    "n",
    "kyan:mare:"
   ],
   [
    "ထိခိုက်",
    "harm, affect",
    "v",
    "hti.hkuik"
   ],
   [
    "ချစ်ခြင်း",
    "love (as an act)",
    "n",
    "chit chin"
   ],
   [
    "မုန်းခြင်း",
    "hatred",
    "n",
    "mone chin"
   ],
   [
    "ခံစားချက်",
    "feeling, emotion",
    "n",
    "khan za chet"
   ],
   [
    "အချစ်",
    "love",
    "n",
    "a.hkyac"
   ],
   [
    "အမုန်း",
    "hate",
    "n",
    "a.mun:"
   ],
   [
    "လူကြိုက်များမှု",
    "popularity",
    "n",
    "lu kyaik mya hmu"
   ],
   [
    "လျော့ကျ",
    "decline, decrease",
    "v",
    "shawt kya"
   ],
   [
    "မတော်တဆမှု",
    "accident",
    "n",
    "ma.tauta.hca.hmu."
   ],
   [
    "မီးခိုးမြူ",
    "smog",
    "n",
    "mi kho myu"
   ],
   [
    "ထိခိုက်မှု",
    "injury, harm",
    "n",
    "hti khaik hmu"
   ]
  ],
  "grammar": {
   "title": "Nominalisation: abstract nouns with -ခြင်း, -မှု and အ-",
   "summary": "Add -ခြင်း to a verb to name the activity: ဆေးလိပ်သောက်ခြင်းဟာ ကျန်းမာရေးကို ထိခိုက်စေတယ်။ (Smoking affects your health.)",
   "body": [
    "Burmese turns a verb into a noun with a suffix. **-ခြင်း** names the activity itself: **ဆေးလိပ်သောက်** (smoke) becomes **ဆေးလိပ်သောက်ခြင်း** (smoking), which then takes ordinary noun markers such as **ဟာ**: **ဆေးလိပ်သောက်ခြင်းဟာ ကျန်းမာရေးကို ထိခိုက်စေတယ်။** In the same way **ချစ်** (love) and **မုန်း** (hate) give **ချစ်ခြင်း** and **မုန်းခြင်း**.",
    "**-မှု** also makes nouns. In the corpus it turns **လူကြိုက်များ** (be popular) into **လူကြိုက်များမှု** (popularity) and **ထိခိုက်** (harm) into **ထိခိုက်မှု** (injury): **ဇိုင်ယတ်သည် မတော်တဆမှုတွင် ထိခိုက်မှုမရှိပါ။** (Zayat was unhurt in the accident.) Like any noun, the result can be counted as present or absent with ရှိ / မရှိ.",
    "The prefix **အ-** gives a third kind of noun: **အချစ်** (love) and **အမုန်း** (hate), as in **အချစ် နှင့် အမုန်း နှစ်ခုလုံး သည် ပြင်ထန်သော ခံစားချက်များ ဖြစ်သည်။** Compare the spoken version with -ခြင်း: **ချစ်ခြင်း ရော မုန်းခြင်း ရော က သိပ် အားကြီးတဲ့ ခံစားချက်တွေ ပဲ။** Both are translated “Love and hate are both strong emotions.”",
    "Because these words are nouns, they can be the cause in a sentence with **ကြောင့်** (because of) or the subject of a change with **-လာ**: **အဲ့ဒီ မတော်တဆမှုက မီးခိုးမြူတွေကြောင့် ဖြစ်ခဲ့တာ။** (The accident was due to the smog.) and **တွန်ရဲ့ လူကြိုက်များမှုက လျော့ကျလာခဲ့တယ်။** (Tom’s popularity has decreased.)"
   ],
   "ex": [
    [
     "ဆေးလိပ်သောက်ခြင်းဟာ ကျန်းမာရေးကို ထိခိုက်စေတယ်။",
     "hsei leik thauk chin ha kyan ma yei go hti khaik sei deh. — Smoking affects your health."
    ],
    [
     "ချစ်ခြင်း ရော မုန်းခြင်း ရော က သိပ် အားကြီးတဲ့ ခံစားချက်တွေ ပဲ။",
     "chit chin yaw mone chin yaw ka theik a kyi deh khan za chet dwei beh. — Love and hate are both strong emotions."
    ],
    [
     "အချစ် နှင့် အမုန်း နှစ်ခုလုံး သည် ပြင်ထန်သော ခံစားချက်များ ဖြစ်သည်။",
     "a chit hnin a mone hna khu lone thi pyin htan thaw khan za chet mya hpyit thi. — Love and hate are both strong emotions."
    ],
    [
     "တွန်ရဲ့ လူကြိုက်များမှုက လျော့ကျလာခဲ့တယ်။",
     "tom yeh lu kyaik mya hmu ka shawt kya la geh deh. — Tom's popularity has decreased."
    ],
    [
     "အဲ့ဒီ မတော်တဆမှုက မီးခိုးမြူတွေကြောင့် ဖြစ်ခဲ့တာ။",
     "eh di ma taw ta hsa hmu ka mi kho myu dwei gyaunt hpyit kheh da. — The accident was due to the smog."
    ],
    [
     "ဇိုင်ယတ်သည် မတော်တဆမှုတွင် ထိခိုက်မှုမရှိပါ။",
     "zaing yat thi ma taw ta hsa hmu dwin hti khaik hmu ma shi ba. — Zayat was unhurt in the accident."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: Smoking affects your health.",
     [
      "ဆေးလိပ်သောက်ခြင်းဟာ ကျန်းမာရေးကို ထိခိုက်စေတယ်။"
     ]
    ],
    [
     "Say in Burmese (spoken, with -ခြင်း): Love and hate are both strong emotions.",
     [
      "ချစ်ခြင်း ရော မုန်းခြင်း ရော က သိပ် အားကြီးတဲ့ ခံစားချက်တွေ ပဲ။"
     ]
    ],
    [
     "Write in formal Burmese (with အ-): Love and hate are both strong emotions.",
     [
      "အချစ် နှင့် အမုန်း နှစ်ခုလုံး သည် ပြင်ထန်သော ခံစားချက်များ ဖြစ်သည်။"
     ]
    ],
    [
     "Say in Burmese: Tom’s popularity has decreased.",
     [
      "တွန်ရဲ့ လူကြိုက်များမှုက လျော့ကျလာခဲ့တယ်။"
     ]
    ],
    [
     "Say in Burmese: The accident was due to the smog.",
     [
      "အဲ့ဒီ မတော်တဆမှုက မီးခိုးမြူတွေကြောင့် ဖြစ်ခဲ့တာ။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the accident",
   "lines": [
    [
     "A",
     "အဲ့ဒီ မတော်တဆမှုက မီးခိုးမြူတွေကြောင့် ဖြစ်ခဲ့တာ။",
     "eh di ma taw ta hsa hmu ka mi kho myu dwei gyaunt hpyit kheh da. — The accident was due to the smog."
    ],
    [
     "B",
     "တကယ်ပြောတာလား?",
     "da geh pyaw da la? — Are you serious?"
    ],
    [
     "A",
     "ဟုတ်ကဲ့။ မီးခိုးမြူတွေက ကျန်းမာရေးကို ထိခိုက်စေတယ်။",
     "hote keh. mi kho myu dwei ka kyan ma yei go hti khaik sei deh. — Yes. Smog affects your health."
    ],
    [
     "B",
     "ဆေးလိပ်သောက်ခြင်းလည်း ကျန်းမာရေးကို ထိခိုက်စေတယ်။",
     "hsei leik thauk chin leh kyan ma yei go hti khaik sei deh. — Smoking affects your health too."
    ],
    [
     "A",
     "မှန်တယ်။",
     "hman deh. — Correct."
    ],
    [
     "B",
     "ငါ့ရဲ့ ကိုယ်အလေးချိန်ကို စိတ်ပူတယ်။",
     "nga yeh ko a lei chein go seik pu deh. — I'm worried about my weight."
    ],
    [
     "A",
     "ဂရုစိုက်။",
     "ga yu saik. — Take care."
    ]
   ],
   "qs": [
    {
     "q": "What caused the accident?",
     "a": [
      "The smog",
      "Smog"
     ]
    },
    {
     "q": "What is B worried about?",
     "a": [
      "B’s weight",
      "Their weight"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note for a health leaflet (80–120 words in English terms): name two habits or conditions that harm health, give one consequence and end with a personal remark.",
   "sub": "At least two nouns made with -ခြင်း or -မှု used as subjects, one cause with ကြောင့်, and a clear link to ကျန်းမာရေး.",
   "use": [
    "ဆေးလိပ်သောက်ခြင်း",
    "ကျန်းမာရေး",
    "မီးခိုးမြူ"
   ],
   "model": [
    "ဆေးလိပ်သောက်ခြင်းဟာ ကျန်းမာရေးကို ထိခိုက်စေတယ်။ မီးခိုးမြူတွေက ကျန်းမာရေးကို ထိခိုက်စေတယ်။ အဲ့ဒီ မတော်တဆမှုက မီးခိုးမြူတွေကြောင့် ဖြစ်ခဲ့တာ။ ဟမ်ဘာဂါချည်းပဲ စားနေမယ်ဆိုရင် အာဟာရ မမျှဘဲ ဖြစ်နေမယ်နော်။ ငါ့ရဲ့ ကိုယ်အလေးချိန်ကို စိတ်ပူတယ်။",
    "Two nouns (ဆေးလိပ်သောက်ခြင်း, မတော်တဆမှု) act as subjects, and ကြောင့် names a cause, all in one spoken register."
   ]
  }
 },
 {
  "level": "B2",
  "title": "သာ, ချည်း and မှ: only, nothing but, not even",
  "goal": "Put emphasis on an amount or a reason: say “only”, “nothing but”, “nobody” and “not even a bit”.",
  "can": [
   "Say “only” with သာ after a noun or a reason: ကလေး အနည်းငယ် သာ, … ကြောင့်သာ",
   "Say “nothing but” with ချည်း: ဟမ်ဘာဂါချည်းပဲ",
   "Say “nobody / not even one” with မှ or တောင် and a negative verb"
  ],
  "words": [
   [
    "သာ",
    "only",
    "particle",
    "sa"
   ],
   [
    "ချည်း",
    "nothing but, exclusively",
    "particle",
    "hkyany:"
   ],
   [
    "အနည်းငယ်",
    "a few, a little",
    "adj",
    "a neh nge"
   ],
   [
    "ပန်းခြံ",
    "park, garden",
    "n",
    "pan:hkram"
   ],
   [
    "ဟမ်ဘာဂါ",
    "hamburger",
    "n",
    "hambhaga"
   ],
   [
    "အာဟာရ",
    "nutrition, diet",
    "n",
    "ahara."
   ],
   [
    "မျှ",
    "be balanced, equal",
    "v",
    "hmya."
   ],
   [
    "မြူ",
    "speck, dust",
    "n",
    "mru"
   ],
   [
    "တစ်စက်",
    "one drop",
    "n",
    "ta set"
   ],
   [
    "ပြောင်းလဲ",
    "change",
    "v",
    "lai:"
   ],
   [
    "တိုက်ခန်း",
    "apartment, flat",
    "n",
    "tuikhkan:"
   ],
   [
    "ဂရုမစိုက်",
    "be careless, not pay attention",
    "v",
    "ga yu ma saik"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: only, nothing but, not even",
   "summary": "Put သာ after what you limit: ပန်းခြံ ထဲ မှာ တော့ ကလေး အနည်းငယ် သာ ရှိနေခဲ့ တယ်။ (There were only a few children in the park.)",
   "body": [
    "**သာ** (only) follows the noun phrase it limits: **ကလေး အနည်းငယ် သာ ရှိနေခဲ့ တယ်** (there were only a few children). It can also attach to a reason, so that the reason is the only one: **ခင်ဗျား ရဲ့ ဂရုမစိုက်မှု့ တွေကြောင့်သာ ဒီလိုမျိုးတွေ ဖြစ်ပျက်ခဲ့ ရတာ။** (It happened only because you weren’t careful.) and **… ဂရုမစိုက်ခဲ့ လို့သာ …**.",
    "**ချည်း** means “nothing but” and, in the corpus, is followed by **ပဲ**: **ဟမ်ဘာဂါချည်းပဲ စားနေမယ်ဆိုရင် အာဟာရ မမျှဘဲ ဖြစ်နေမယ်နော်။** (Your diet is going to be really unbalanced if all you eat is hamburgers.)",
    "**မှ** after “one person” or a question word, with a negative verb, gives “not a single one / nobody”: **တိုက်ခန်းထဲမှာ တစ် ယောက်မှ မရှိခဲ့ပါဘူး။** (No one was inside the apartment.) and **ဘယ်သူ မှ မလာ ဘူး။** (Nobody came.) The verb keeps its full negative frame မ … ဘူး.",
    "To say “not even a little”, name a tiny amount and add **မှ** or **တောင်** (even) before the negative verb: **မင်း က တစ်စက်လေး မှ မပြောင်းလဲ ဘူး နော်။** (You haven’t changed one bit, literally “not even one drop”) and **မင်း က မြူ တစ်မှုန် လေးတောင် မ ပြောင်းလဲ ဘူး။** (not even one speck of dust)."
   ],
   "ex": [
    [
     "ပန်းခြံ ထဲ မှာ တော့ ကလေး အနည်းငယ် သာ ရှိနေခဲ့ တယ်။",
     "pan chan deh hma taw kha lei a neh nge tha shi nei geh deh. — There were only a few children in the park."
    ],
    [
     "ခင်ဗျား ရဲ့ ဂရုမစိုက်မှု့ တွေကြောင့်သာ ဒီလိုမျိုးတွေ ဖြစ်ပျက်ခဲ့ ရတာ။",
     "khin bya yeh ga yu ma saik hmu dwei gyaunt tha di lo myo dwei hpyit pyet kheh ya da. — The reason that happened was because you weren't careful."
    ],
    [
     "ဟမ်ဘာဂါချည်းပဲ စားနေမယ်ဆိုရင် အာဟာရ မမျှဘဲ ဖြစ်နေမယ်နော်။",
     "ham ba ga chi beh sa nei meh hso yin a ha ra ma hmya beh hpyit nei meh naw. — Your diet is going to be really unbalanced if all you eat is hamburgers."
    ],
    [
     "တိုက်ခန်းထဲမှာ တစ် ယောက်မှ မရှိခဲ့ပါဘူး။",
     "taik khan deh hma ta yauk hma ma shi geh ba bu. — No one was inside the apartment."
    ],
    [
     "ဘယ်သူ မှ မလာ ဘူး။",
     "beh thu hma ma la bu. — Nobody came."
    ],
    [
     "မင်း က တစ်စက်လေး မှ မပြောင်းလဲ ဘူး နော်။",
     "min ka ta set lei hma ma pyaung leh bu naw. — You haven't changed one bit."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: There were only a few children in the park.",
     [
      "ပန်းခြံ ထဲ မှာ တော့ ကလေး အနည်းငယ် သာ ရှိနေခဲ့ တယ်။"
     ]
    ],
    [
     "Say in Burmese: Nobody came.",
     [
      "ဘယ်သူ မှ မလာ ဘူး။"
     ]
    ],
    [
     "Say in Burmese (politely): No one was inside the apartment.",
     [
      "တိုက်ခန်းထဲမှာ တစ် ယောက်မှ မရှိခဲ့ပါဘူး။"
     ]
    ],
    [
     "Say in Burmese (to a friend): You haven’t changed one bit.",
     [
      "မင်း က တစ်စက်လေး မှ မပြောင်းလဲ ဘူး နော်။",
      "မင်း က မြူ တစ်မှုန်‌ လေးတောင် မ ပြောင်းလဲ ဘူး။"
     ]
    ],
    [
     "Say in Burmese (to a friend): Your diet is going to be really unbalanced if all you eat is hamburgers.",
     [
      "ဟမ်ဘာဂါချည်းပဲ စားနေမယ်ဆိုရင် အာဟာရ မမျှဘဲ ဖြစ်နေမယ်နော်။"
     ]
    ],
    [
     "Say in Burmese (to ခင်ဗျား): That happened to you only because you weren’t careful.",
     [
      "ခင်ဗျား ရဲ့ ဂရုမစိုက်မှု့ တွေကြောင့်သာ ဒီလိုမျိုးတွေ ဖြစ်ပျက်ခဲ့ ရတာ။",
      "ခင်ဗျား ဂရုမစိုက်ခဲ့ လို့သာ ခင်ဗျား မှာ ဒီလိုတွေ ဖြစ်ခဲ့ ရတာပဲ။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Old friends meet again",
   "lines": [
    [
     "A",
     "မင်္ဂလာပါ။ နေကောင်းလား။",
     "min ga la ba. nei kaung la? — Hi! How are you?"
    ],
    [
     "B",
     "မင်း က တစ်စက်လေး မှ မပြောင်းလဲ ဘူး နော်။",
     "min ka ta set lei hma ma pyaung leh bu naw. — You haven't changed one bit."
    ],
    [
     "A",
     "ကျေးဇူးပဲ။ ဟမ်ဘာဂါချည်းပဲ စားနေတယ်။",
     "kyei zu beh. ham ba ga chi beh sa nei deh. — Thanks! I eat nothing but hamburgers."
    ],
    [
     "B",
     "ဟမ်ဘာဂါချည်းပဲ စားနေမယ်ဆိုရင် အာဟာရ မမျှဘဲ ဖြစ်နေမယ်နော်။",
     "ham ba ga chi beh sa nei meh hso yin a ha ra ma hmya beh hpyit nei meh naw. — Your diet is going to be really unbalanced if all you eat is hamburgers."
    ],
    [
     "A",
     "စိတ်မပူပါနဲ့။ မနေ့က ပွဲ ကို ဘယ်သူ လာလဲ။",
     "seik ma pu ba neh. ma nei ga pweh go beh thu la leh? — Don’t worry. Who came to the event yesterday?"
    ],
    [
     "B",
     "ဘယ်သူ မှ မလာ ဘူး။",
     "beh thu hma ma la bu. — Nobody came."
    ],
    [
     "A",
     "တကယ်ပြောတာလား?",
     "da geh pyaw da la? — Are you serious?"
    ],
    [
     "B",
     "ပန်းခြံ ထဲ မှာ တော့ ကလေး အနည်းငယ် သာ ရှိနေခဲ့ တယ်။",
     "pan chan deh hma taw kha lei a neh nge tha shi nei geh deh. — There were only a few children in the park."
    ]
   ],
   "qs": [
    {
     "q": "What does B say about A’s appearance?",
     "a": [
      "A hasn’t changed at all",
      "A has not changed one bit"
     ]
    },
    {
     "q": "What does A eat?",
     "a": [
      "Nothing but hamburgers",
      "Only hamburgers"
     ]
    },
    {
     "q": "Who was in the park?",
     "a": [
      "Only a few children",
      "A few children"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "အကြံပြု၊ သတိပေး: reporting advice, warnings and requests",
  "goal": "Pass on what someone told, advised or warned another person to do, in speech and in formal written reports.",
  "can": [
   "Report a spoken request with V-ဖို့ ပြောလိုက်တယ်",
   "Pass on advice with … ကြောင်း … ကို ပြောလိုက်ပါ",
   "Read formal reports with V-ရန် သတိပေး / ပြောထား and … ကြောင်း အကြံပြုခဲ့သည်"
  ],
  "words": [
   [
    "အကြံပြု",
    "suggest, advise, recommend",
    "v",
    "a kyan pyu"
   ],
   [
    "သတိပေး",
    "warn",
    "v",
    "sa.ti.pe:"
   ],
   [
    "သတိထား",
    "be careful, watch out",
    "v",
    "sa.ti.hta:"
   ],
   [
    "အာဏာပိုင်",
    "authority, official",
    "n",
    "a na paing"
   ],
   [
    "နေထိုင်သူ",
    "resident",
    "n",
    "nei htaing thu"
   ],
   [
    "အကြံဉာဏ်",
    "advice",
    "n",
    "a.kramnyan"
   ],
   [
    "အန္တရာယ်",
    "danger",
    "n",
    "anta.ray"
   ],
   [
    "လိုက်နာ",
    "obey, follow",
    "v",
    "luikna"
   ],
   [
    "ဘေးကင်းရေး",
    "safety",
    "n",
    "bhe:kang:re:"
   ],
   [
    "ခရီးစဉ်",
    "trip, itinerary",
    "n",
    "cany"
   ],
   [
    "ဒေသ",
    "region, local area",
    "n",
    "desa."
   ],
   [
    "စက်ရုံ",
    "factory, plant",
    "n",
    "cak-rum"
   ],
   [
    "လေအေးပေးစက်",
    "air conditioner",
    "n",
    "lei ei pei set"
   ]
  ],
  "grammar": {
   "title": "Reported requests, advice and warnings",
   "summary": "Report a request with V-ဖို့ ပြော: ထောမ်ကို အဲ့ဒါ လုပ်ဖို့ ပြောလိုက်တယ်။ (I told Tom to do it.)",
   "body": [
    "In speech, “tell someone to do something” is the person + **ကို**, the verb + **-ဖို့** (to), and **ပြောလိုက်တယ်** (told): **ထောမ်ကို အဲ့ဒါ လုပ်ဖို့ ပြောလိုက်တယ်။** (I told Tom to do it.)",
    "To pass on advice that is a whole statement, close the statement with **ကြောင်း** (that) and add **ပြော**: **ထိုအရာကိုလုပ်ဖို့သဘောမတူသင့်ကြောင်း တွမ် ကိုပြောလိုက်ပါ။** (Tell Tom he shouldn’t agree to do that.) The advice itself uses **-သင့်** (should).",
    "Formal reports use **-ရန်** where speech uses -ဖို့: **… သတိထားရန် ပြောထားပါသည်။** (people are told to take care). One verb of warning can govern a list of -ရန် clauses, including a negative one with **မ … ရန်** (not to): **ဒေသအာဏာပိုင်များက … အိမ်တွင်း၌ နေထိုင်ရန်၊ လေအေးပေးစက်များကို ပိတ်ရန်နှင့် ရေဘုံဘိုင်မှ ရေကို မသောက်သုံးကြရန် သတိပေးနေခဲ့သည်။**",
    "A suggestion that something is or will be the case is reported with **ကြောင်း** + **အကြံပြုခဲ့သည်**, and the person who made it is marked with **က**: **ပစ်မန်းက အခြေအနေများသည် … တိုးတက်ကောင်းမွန်လိမ့်မည်မဟုတ်ကြောင်း အကြံပြုခဲ့သည်။** (Pittman suggested that conditions wouldn’t improve until sometime next week.)"
   ],
   "ex": [
    [
     "ထောမ်ကို အဲ့ဒါ လုပ်ဖို့ ပြောလိုက်တယ်။",
     "htawm go eh da lote hpo pyaw laik deh. — I told Tom to do it."
    ],
    [
     "ထိုအရာကိုလုပ်ဖို့သဘောမတူသင့်ကြောင်း တွမ် ကိုပြောလိုက်ပါ။",
     "hto a ya go lote hpo tha baw ma tu thint gyaung tom go pyaw laik ba. — Tell Tom he shouldn't agree to do that."
    ],
    [
     "အသက်ရှူမရခြင်းနှင့် မတ်စောက်သည့်နေရာများ အထူးသဖြင့် စိုနေပါက အန္တရာယ်များနိုင်သောကြောင့် သတိထားရန် ပြောထားပါသည်။",
     "a thet shu ma ya chin hnin mat sauk thi nei ya mya a hta ku tha hpyint so nei ba ka an ta yeh mya naing thaw gyaunt tha di hta yan pyaw hta ba thi. — That said, expect to be out of breath, and take care in the steeper portions, especially when wet, as it can become dangerous quickly."
    ],
    [
     "ဒေသအာဏာပိုင်များက စက်ရုံ၏ အနီးဝန်းကျင်ရှိ နေထိုင်သူများအား အိမ်တွင်း၌ နေထိုင်ရန်၊ လေအေးပေးစက်များကို ပိတ်ရန်နှင့် ရေဘုံဘိုင်မှ ရေကို မသောက်သုံးကြရန် သတိပေးနေခဲ့သည်။",
     "dei tha a na paing mya ka set yone i a ni win kyin shi nei htaing thu mya a ein dwin hnaik nei htaing yan, lei ei pei set mya go peik yan hnin yei bone baing hma yei go ma thauk thone kya yan tha di pei nei geh thi. — Local authorities are warning residents in the vicinity of the plant to stay indoors, turn off air-conditioners and not to drink tap water."
    ],
    [
     "ပစ်မန်းက အခြေအနေများသည် နောက်အပတ်တိုင်အောင် အချိန်အတိုင်းအတာတစ်ခုအထိ တိုးတက်ကောင်းမွန်လိမ့်မည်မဟုတ်ကြောင်း အကြံပြုခဲ့သည်။",
     "pit man ka a chei a nei mya thi nauk a pat taing aung a chein a taing a ta ta khu a hti toe tet kaung mun lein me ma hote kyaung a kyan pyu geh thi. — Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   ],
   "drills": [
    [
     "Say in Burmese (informally): I told Tom to do it.",
     [
      "ထောမ်ကို အဲ့ဒါ လုပ်ဖို့ ပြောလိုက်တယ်။"
     ]
    ],
    [
     "Say in Burmese: Tell Tom he shouldn’t agree to do that.",
     [
      "ထိုအရာကိုလုပ်ဖို့သဘောမတူသင့်ကြောင်း တွမ် ကိုပြောလိုက်ပါ။"
     ]
    ],
    [
     "Say in Burmese (politely, to someone upset): Don’t worry about what others say.",
     [
      "တခြားသူတွေ ပြောတာကို စိုးရိမ်စိတ်ထားမနေပါနဲ့။"
     ]
    ],
    [
     "Write in formal Burmese: Pittman suggested that conditions wouldn’t improve until sometime next week.",
     [
      "ပစ်မန်းက အခြေအနေများသည် နောက်အပတ်တိုင်အောင် အချိန်အတိုင်းအတာတစ်ခုအထိ တိုးတက်ကောင်းမွန်လိမ့်မည်မဟုတ်ကြောင်း အကြံပြုခဲ့သည်။"
     ]
    ],
    [
     "Write the formal travel advice: Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "အာဏာပိုင်များထံမှ အကြံဉာဏ် ဆက်လက်ရယူပြီး သင်္ကေတများအားလုံးကို လိုက်နာကာ ဘေးကင်းရေး သတိပေးချက်များကို အထူးသတိပြုပါ။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A message for Tom",
   "lines": [
    [
     "A",
     "ငါ တွမ် ကို ပြောရာ တစ်ခုခု ရှိတယ်။",
     "nga tom go pyaw ya ta khu gu shi deh. — I need to say something to Tom."
    ],
    [
     "B",
     "ဘာလဲ။",
     "ba leh? — What is it?"
    ],
    [
     "A",
     "ထိုအရာကိုလုပ်ဖို့သဘောမတူသင့်ကြောင်း တွမ် ကိုပြောလိုက်ပါ။",
     "hto a ya go lote hpo tha baw ma tu thint gyaung tom go pyaw laik ba. — Tell Tom he shouldn't agree to do that."
    ],
    [
     "B",
     "ဒါပေမဲ့ ထောမ်ကို အဲ့ဒါ လုပ်ဖို့ ပြောလိုက်တယ်။",
     "da bei meh htawm go eh da lote hpo pyaw laik deh. — But I told Tom to do it."
    ],
    [
     "A",
     "တကယ်ပြောတာလား?",
     "da geh pyaw da la? — Are you serious?"
    ],
    [
     "B",
     "တခြားသူတွေ ပြောတာကို စိုးရိမ်စိတ်ထားမနေပါနဲ့။",
     "ta cha thu dwei pyaw da go so yein seik hta ma nei ba neh. — Don't worry about what others say."
    ],
    [
     "A",
     "ကိစ္စမရှိပါဘူး။",
     "keik sa ma shi ba bu. — Never mind!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want B to tell Tom?",
     "a": [
      "That he shouldn’t agree to do it",
      "Not to agree to do it"
     ]
    },
    {
     "q": "What had B already told Tom?",
     "a": [
      "To do it",
      "B told Tom to do it"
     ]
    }
   ]
  },
  "text": {
   "title": "Before you travel: official advice",
   "kind": "Article",
   "paras": [
    [
     "သင်လည်ပတ်မည့် နိုင်ငံသည် ခရီးသွား အကြံပေးခွင့်နှင့် သက်ဆိုင်ပါက သင်၏ ခရီးသွား ကျန်းမာရေး အာမခံ သို့မဟုတ် ခရီးစဉ် ပယ်ဖျက်မှု အာမခံမှာ သက်ဆိုင်မှုရှိနိုင်သည်။ သင်သည် သင့်ကိုယ်ပိုင်ထက် အစိုးရတာဝန်ရှိသူများ၏အကြံပြုချက်ကို အကြံဉာဏ် ရယူလိုမည် ဖြစ်သော်လည်း ၎င်းတို့၏အကြံပြုချက်သည် ၎င်းတို့၏ နိုင်ငံသားများအတွက် ပုံစံထုတ်ထားခြင်းဖြစ်သည်။",
     "thin leh pat myi nain ngan thi kha yi thwa a kyan pei khwint hnin thet hsaing ba ka thin i kha yi thwa kyan ma yei a ma khan thaw ma hote kha yi zin pe hpyet hmu a ma khan hma thet hsaing hmu shi naing thi. thin thi thint ko paing hteet a so ya ta wun shi thu mya i a kyan pyu chet go a kyan nyan ya yu lo myi hpyit thaw leh, yin do i a kyan pyu chet thi yin do i nain ngan tha mya a twet pone zan htote hta chin hpyit thi. — If the country you will be visiting becomes subject to a travel advisory, your travel health insurance or your trip cancellation insurance may be affected. You may also wish to consult the advice of governments other than your own, but their advice is designed for their citizens."
    ],
    [
     "ခရီးသွားများကို ၎င်းတို့ ခရီးစဉ်များထိခိုက်နိုင်သောကြောင့်ရာသီဥတုပြင်းထန်မှုများကို အထူးသတိပြုမိစေရန် အကြံပြုပြီး ဖြစ်သည်။ အာဏာပိုင်များထံမှ အကြံဉာဏ် ဆက်လက်ရယူပြီး သင်္ကေတများအားလုံးကို လိုက်နာကာ ဘေးကင်းရေး သတိပေးချက်များကို အထူးသတိပြုပါ။",
     "kha yi thwa mya go yin do kha yi zin mya hti khaik naing thaw gyaunt ya thi u tu pyin htan hmu mya go a htu tha di pyu mi zei yan a kyan pyu pi hpyit thi. a na paing mya dan hma a kyan nyan hset let ya yu pi thin kei ta mya a lone go laik na ga bei kin yei tha di pei chet mya go a htu tha di pyu ba. — Travellers are strongly advised to be aware of any risk of severe weather affecting their area as they may affect any travel plans. Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "နွေရာသီအတွင်းတွင် နောဒစ်ခြင်များကို သတိထားပါ။ ရောဂါကူးစက်စေခြင်း မရှိသော်လည်း ၎င်းတို့က ယားယံစေနိုင်ပါသည်။",
     "nwei ya thi a twin dwin naw dit chin mya go tha di hta ba. yaw ga ku set sei chin ma shi thaw leh yin do ka ya yan sei naing ba thi. — During the summer, also watch out for the Nordic mosquitoes. Although they do not transmit any diseases, they can be irritating."
    ]
   ],
   "qs": [
    {
     "q": "What may a travel advisory affect?",
     "a": [
      "Your travel health or trip cancellation insurance",
      "Your insurance"
     ]
    },
    {
     "q": "Who is other governments’ advice designed for?",
     "a": [
      "Their own citizens",
      "Their citizens"
     ]
    },
    {
     "q": "What should you watch out for in summer?",
     "a": [
      "Nordic mosquitoes",
      "Mosquitoes"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ရာခိုင်နှုန်း: describing figures and trends",
  "goal": "Describe percentages, shares and changes in figures accurately, and attribute them to a source.",
  "can": [
   "Give shares with ရာခိုင်နှုန်း and fractions such as သုံးပုံနှစ်ပုံ (two thirds)",
   "Describe rises and falls with တိုးမြင့်လာ, ကြီးထွားလာ, ကျဆင်း, လျော့ကျ",
   "Attribute figures with … ကြောင်း … က ပြောကြားခဲ့သည် and … မည်ဟု မျှော်မှန်းထားပါသည်"
  ],
  "words": [
   [
    "ရာခိုင်နှုန်း",
    "percent",
    "n",
    "rahkuinghnun:"
   ],
   [
    "တိုးမြင့်",
    "rise, increase",
    "v",
    "toe myint"
   ],
   [
    "ကျဆင်း",
    "fall, decline",
    "v",
    "kya.hcang:"
   ],
   [
    "မြင့်တက်",
    "rise, go up",
    "v",
    "myint tet"
   ],
   [
    "အဆ",
    "times, -fold",
    "n",
    "a.hca."
   ],
   [
    "စစ်တမ်း",
    "survey, poll",
    "n",
    "sit tan"
   ],
   [
    "အစီရင်ခံစာ",
    "report",
    "n",
    "a.ciranghkamca"
   ],
   [
    "သိသိသာသာ",
    "significantly, noticeably",
    "adv",
    "thi thi tha tha"
   ],
   [
    "လူဦးရေ",
    "population",
    "n",
    "re"
   ],
   [
    "ပမာဏ",
    "amount, quantity",
    "n",
    "pa.mana."
   ],
   [
    "စီးပွားရေး",
    "economy",
    "n",
    "ci:pwa:re:"
   ],
   [
    "အလုပ်လက်မဲ့",
    "unemployed (person)",
    "n",
    "a lote let meh"
   ],
   [
    "မျှော်မှန်း",
    "expect, forecast",
    "v",
    "hmyaw hman"
   ],
   [
    "သုံးပုံနှစ်ပုံ",
    "two thirds",
    "n",
    "thone bone hna bone"
   ],
   [
    "လေးပုံတစ်ပုံ",
    "a quarter",
    "n",
    "lei bone ta bone"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends",
   "summary": "A share is written Y ၏ N ရာခိုင်နှုန်း: ကမ္ဘာ၏ မြစ်များမှ … ရေပမာဏ၏ ၂၀ ရာခိုင်နှုန်း သည် အမေဇုန်မှဖြစ်ပါသည်။ (20 percent of the water … comes from the Amazon.)",
   "body": [
    "A percentage is the number + **ရာခိုင်နှုန်း**. “N percent of Y” puts the whole first, linked with the formal genitive **၏**: **… ရေပမာဏ၏ ၂၀ ရာခိုင်နှုန်း သည် အမေဇုန်မှဖြစ်ပါသည်။** A result “with N percent” uses **ဖြင့်**: **… ၃၂ ရာခိုင်နှုန်းဖြင့် ဒုတိယနေရာကို ရရှိခဲ့သည်။** (came in second with 32 percent).",
    "Fractions are built from **ပုံ** (part): **သုံးပုံနှစ်ပုံ** (two of three parts, two thirds), **လေးပုံတစ်ပုံ** (a quarter), **ငါးပုံတစ်ပုံ** (a fifth), as in **ဗင်နီဇွဲလားနိုင်ငံသား သုံးပုံနှစ်ပုံသည် ဝန်ဆောင်မှုကဏ္ဍတွင် လုပ်ကိုင်ကြပြီး …**. The sentence lists three shares in one chain with **-ပြီး** and **-ကာ**.",
    "Rises and falls are verbs: **တိုးမြင့်**, **ကြီးထွား**, **မြင့်တက်** (rise, grow) and **ကျဆင်း**, **လျော့ကျ** (fall). In the examples, **-လာ** presents the change as developing (**ကြီးထွားလာသည်**, **ပိုမိုတိုးမြင့်လာမည်**), while **-ခဲ့** places a fall in the past (**ကျဆင်းခဲ့ကြောင်း**). The size of a change is given by **အဆ ၉၀** (ninety times) or the adverb **သိသိသာသာ** (significantly).",
    "Figures are attributed in formal style. A reported finding ends in **ကြောင်း** and the source follows with **က … ပြောကြားခဲ့သည်**: **… အနည်းဆုံးပမာဏသို့ ကျဆင်းခဲ့ကြောင်း အိုပက် (OPEC) က ပြောကြားခဲ့သည်။** An expectation is quoted with the literary quotative **ဟု**: **… ပိုမိုတိုးမြင့်လာမည်ဟု မျှော်မှန်းထားပါသည်။** (a figure which is expected to rise)."
   ],
   "ex": [
    [
     "ထိုမှစတင်ကာ တရုတ်စီးပွားရေးသည်အဆ ၉၀ ကြီးထွားလာသည်။",
     "hto hma sa tin ga ta yote si bwa yei thi a hsa ko zeh kyi htwa la thi. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "ယူအက်စ် ပြောခွင့်ရပုဂ္ဂိုလ်ဟောင်း နယူ့တ်ဂင်ရစ်ချ်သည်  ၃၂ ရာခိုင်နှုန်းဖြင့် ဒုတိယနေရာကို ရရှိခဲ့သည်။",
     "yu et sa pyaw khwint ya pote go hlaw haung nyu gin yit thi thone zeh hna ya khaing hnone hpyint du ti ya nei ya go ya shi geh thi. — Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "သေဆုံးမှုနှုန်းထားမှာ အနည်းဆုံး ၁၅ ဖြစ်ကာ ပိုမိုတိုးမြင့်လာမည်ဟု မျှော်မှန်းထားပါသည်။",
     "thei hsone hmu hnone hta hma a neh zone hseh nga hpyit ka pyo mo toe myint la myi hu hmyaw hman hta ba thi. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "ဗင်နီဇွဲလားနိုင်ငံသား သုံးပုံနှစ်ပုံသည် ဝန်ဆောင်မှုကဏ္ဍတွင် လုပ်ကိုင်ကြပြီး လေးပုံတစ်ပုံမှာ စက်မှုလုပ်ငန်းတွင်ဖြစ်ကာ ငါးပုံတစ်ပုံသည် စိုက်ပျိုးရေးကဏ္ဍတွင် ဖြစ်သည်။",
     "bin ni zweh la nain ngan tha thone bone hna bone thi wun hsaung hmu kan na dwin lote kaing kya pi lei bone ta bone hma set hmu lote ngan dwin hpyit ka nga bone ta bone thi saik pyo yei kan na dwin hpyit thi. — Two thirds of Venezuelans who work do so in the service sector, nearly a quarter work in industry and a fifth work in agriculture."
    ],
    [
     "ကမ္ဘာ၏ မြစ်များမှ သမုဒ္ဒရာများအတွင်းသို့စီးဝင်သွားသော ရေပမာဏ၏ ၂၀ ရာခိုင်နှုန်း သည် အမေဇုန်မှဖြစ်ပါသည်။",
     "ka ba i myit mya hma thon dok ya mya a twin tho si win thwa thaw yei pa ma na i hna seh ya khaing hnone thi a mei zone hma hpyit ba thi. — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ],
    [
     "၄င်း၏ လောလောလတ်လတ်အဖြစ်ဆုံး အစီရင်ခံစာ၌ ရေနံစိမ်းတင်ပို့မှုများသည် တစ်ရက်လျှင် စည် ၂.၈ သန်းအထိ ဆယ်စုနှစ်နှစ်ခုအတွင်း အနည်းဆုံးပမာဏသို့ ကျဆင်းခဲ့ကြောင်း အိုပက် (OPEC) က ပြောကြားခဲ့သည်။",
     "yin i law law lat lat a hpyit hsone a si yin khan za hnaik yei nan sein tin poht hmu mya thi ta yet hlyin si hna doht shit than a hti hseh zu hnit hna khu a twin a neh zone pa ma na tho kya hsin geh gyaung o pet ka pyaw kya geh thi. — In its most recent monthly report, OPEC said exports of crude had fallen to their lowest level for two decades at 2.8 million barrels per day."
    ]
   ],
   "drills": [
    [
     "Write in formal Burmese: Since then, China’s economic size has grown by 90 times.",
     [
      "ထိုမှစတင်ကာ တရုတ်စီးပွားရေးသည်အဆ ၉၀ ကြီးထွားလာသည်။"
     ]
    ],
    [
     "Write in formal Burmese: The death toll is at least 15, a figure which is expected to rise.",
     [
      "သေဆုံးမှုနှုန်းထားမှာ အနည်းဆုံး ၁၅ ဖြစ်ကာ ပိုမိုတိုးမြင့်လာမည်ဟု မျှော်မှန်းထားပါသည်။"
     ]
    ],
    [
     "Write in formal Burmese: Two thirds of Venezuelans who work do so in the service sector, nearly a quarter work in industry and a fifth work in agriculture.",
     [
      "ဗင်နီဇွဲလားနိုင်ငံသား သုံးပုံနှစ်ပုံသည် ဝန်ဆောင်မှုကဏ္ဍတွင် လုပ်ကိုင်ကြပြီး လေးပုံတစ်ပုံမှာ စက်မှုလုပ်ငန်းတွင်ဖြစ်ကာ ငါးပုံတစ်ပုံသည် စိုက်ပျိုးရေးကဏ္ဍတွင် ဖြစ်သည်။"
     ]
    ],
    [
     "Write in formal Burmese: Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy.",
     [
      "ဗင်နီဇွဲလားနိုင်ငံသားများ၏ ဆယ့်ရှစ်ရာခိုင်နှုန်းသည် အလုပ်လက်မဲ့များဖြစ်ကြပြီး ၎င်းတို့အများစုသည် ပုံမှန်မဟုတ်သည့် စီးပွားရေးလုပ်ငန်းနယ်ပယ်တွင် လုပ်ကိုင်နေကြသည်။"
     ]
    ],
    [
     "Say in Burmese (spoken): Tom’s popularity has decreased.",
     [
      "တွန်ရဲ့ လူကြိုက်များမှုက လျော့ကျလာခဲ့တယ်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading the report together",
   "lines": [
    [
     "A",
     "ဒီ အစီရင်ခံစာ ကို ဖတ်ပြီးပြီလား။",
     "di a si yin khan za go hpat pi bi la? — Have you read this report?"
    ],
    [
     "B",
     "၄င်း၏ လောလောလတ်လတ်အဖြစ်ဆုံး အစီရင်ခံစာ၌ ရေနံစိမ်းတင်ပို့မှုများသည် တစ်ရက်လျှင် စည် ၂.၈ သန်းအထိ ဆယ်စုနှစ်နှစ်ခုအတွင်း အနည်းဆုံးပမာဏသို့ ကျဆင်းခဲ့ကြောင်း အိုပက် (OPEC) က ပြောကြားခဲ့သည်။",
     "yin i law law lat lat a hpyit hsone a si yin khan za hnaik yei nan sein tin poht hmu mya thi ta yet hlyin si hna doht shit than a hti hseh zu hnit hna khu a twin a neh zone pa ma na tho kya hsin geh gyaung o pet ka pyaw kya geh thi. — In its most recent monthly report, OPEC said exports of crude had fallen to their lowest level for two decades at 2.8 million barrels per day."
    ],
    [
     "A",
     "တကယ်ပြောတာလား?",
     "da geh pyaw da la? — Are you serious?"
    ],
    [
     "B",
     "တစ်ရာခိုင်နှုန်းသာ ဆီလုပ်ငန်းတွင် အလုပ်လုပ်ကြသော်လည်း နိုင်ငံသည် အသားတင် ကုန်တင်ပို့သော နိုင်ငံဖြစ်သောကြောင့် ဗင်နီဇွဲလားနိုင်ငံသားများအတွက် အရေးကြီးသော စက်မှုလုပ်ငန်းမှာ ဆီဖြစ်ပါသည်။",
     "ta ya khaing hnone tha hsi lote ngan dwin a lote lote kya thaw leh nain ngan thi a tha tin kone tin poht thaw nain ngan hpyit thaw gyaunt bin ni zweh la nain ngan tha mya a twet a yei kyi thaw set hmu lote ngan hma hsi hpyit ba thi. — An important industry for Venezuelans is oil, where the country is a net exporter, even though only one percent work in the oil industry."
    ],
    [
     "A",
     "ဗင်နီဇွဲလားနိုင်ငံသားများ၏ ဆယ့်ရှစ်ရာခိုင်နှုန်းသည် အလုပ်လက်မဲ့များဖြစ်ကြပြီး ၎င်းတို့အများစုသည် ပုံမှန်မဟုတ်သည့် စီးပွားရေးလုပ်ငန်းနယ်ပယ်တွင် လုပ်ကိုင်နေကြသည်။",
     "bin ni zweh la nain ngan tha mya i hseh shit ya khaing hnone thi a lote let meh mya hpyit kya pi yin do a mya zu thi pone hman ma hote thi si bwa yei lote ngan neh pe dwin lote kaing nei kya thi. — Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "B",
     "ဘယ်လောက် စိတ်ပျက်ဖို့ကောင်းလဲ။",
     "beh lauk seik pyet hpo kaung leh? — How awful!"
    ]
   ],
   "qs": [
    {
     "q": "According to OPEC, how low did crude exports fall?",
     "a": [
      "To 2.8 million barrels per day",
      "Their lowest level for two decades"
     ]
    },
    {
     "q": "What share of Venezuelans are unemployed?",
     "a": [
      "Eighteen percent",
      "18 percent"
     ]
    }
   ]
  },
  "text": {
   "title": "Numbers about our world",
   "kind": "Article",
   "paras": [
    [
     "အန်စီလာဒွတ်စ်သည် ဆိုလာစနစ်တွင် အရောင်အပြန်ဆုံး အရာဝတ္ထုဖြစ်ပြီး ဝင်လာသည့် နေရောင်ခြည်၏ ၉၀ ရာခိုင်နှုန်းခန့်ကို အရောင်ပြန်စေပါသည်။",
     "en si la dote thi hso la sa ni dwin a yaung a pyan zone a ya wut htu hpyit pi win la thi nei yaung chi i ko zeh ya khaing hnone khant go a yaung pyan sei ba thi. — Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it."
    ],
    [
     "ကမ္ဘာ၏ မြစ်များမှ သမုဒ္ဒရာများအတွင်းသို့စီးဝင်သွားသော ရေပမာဏ၏ ၂၀ ရာခိုင်နှုန်း သည် အမေဇုန်မှဖြစ်ပါသည်။ အမေဇုန်မြစ်သည်လည်း ကမ္ဘာမြေပေါ်တွင် အကျယ်ပြန့်ဆုံးဖြစ်ပြီး   တခါတရံတွင် ခြောက် မိုင်ခန့် ကျယ်ပြန့်သည်။",
     "ka ba i myit mya hma thon dok ya mya a twin tho si win thwa thaw yei pa ma na i hna seh ya khaing hnone thi a mei zone hma hpyit ba thi. a mei zone myit thi leh ka ba myei bo dwin a kye pyant zone hpyit pi ta khar ta yan dwin chauk maing khant kye pyant thi. — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon. The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "၁၉၇၆ ခုနှစ်တွင် မချူးပစ်ချုး ၏ ၃၀ ရာခိုင်နှုန်းကို ပြန်လည်ထိန်းသိမ်းခဲ့ပြီး ပြန်လည်ထူထောင်ရေးများကို ယနေ့တိုင် ဆက်လက်လုပ်ဆောင်ဆဲဖြစ်သည်။",
     "ta htaung ko ya hkun chauk hseh chauk khu hnit dwin ma chu pit chu i thone zeh ya khaing hnone go pyan leh htein thein geh pi pyan leh htu htaung yei mya go ya nei taing hset let lote hsaung zeh hpyit thi. — By 1976, thirty percent of Machu Picchu had been restored and restoration continues till today."
    ]
   ],
   "qs": [
    {
     "q": "How much sunlight does Enceladus reflect?",
     "a": [
      "About 90 percent",
      "About ninety percent"
     ]
    },
    {
     "q": "What share of the water flowing from rivers into the oceans comes from the Amazon?",
     "a": [
      "20 percent",
      "Twenty percent",
      "A fifth"
     ]
    },
    {
     "q": "How much of Machu Picchu had been restored by 1976?",
     "a": [
      "Thirty percent",
      "30 percent"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Summarise the results of an opinion poll for a formal report (100–150 words in English terms): give the number of people polled, the main percentages and how one figure has changed over time.",
   "sub": "Opens with who was polled and when, gives at least three percentages with ရာခိုင်နှုန်း and the genitive ၏, reports opinions with ကြောင်း, and stays in the formal -သည် / -ပါသည် register.",
   "use": [
    "ရာခိုင်နှုန်း",
    "စစ်တမ်း"
   ],
   "model": [
    "လူပေါင်း ၁၄၀၀ကျော်တွင်၂၀၁၀ ဖက်ဒရယ်ရွေးကောက်ပွဲမတိုင်မီတွင် လူထုမဲဆန္ဒကောက်ယူခဲ့ရာ၊ သြစတေးလျကို သမ္မတနိုင်ငံအဖြစ်ကြီးထွားလာမည်ကို မလိုလားသူများသည် ၂၀၀၈ ခုနှစ်ကတည်းက ၈ ရာခိုင်နှုန်းရှိနေပါသည်။ အဆိုပါစစ်တမ်းကောက်ယူခံခဲ့ရသူ ဩစတေးလျများ၏ ၂၉ ရာခိုင်နှုန်းက စောနိုင်သမျှ စောစော သမ္မတနိုင်ငံဖြစ်လာသင့်ကြောင်းနှင့် ၃၁ ရာခိုင်နှုန်းကမူ ဩစတေးလျသည် မည်သည့်အခါမှ သမ္မတနိုင်ငံမဖြစ်သင့်ကြောင်း ယုံကြည်ကြသည်။ စစ်တမ်းရှိလူများ၏ ၃၄ ရာခိုင်နှုန်းသည် အဲလိဇဘတ် ဘုရင်မ II ကို သြစတေးလျ၏ နောက်ဆုံးဧကရာဇ် ဖြစ်စေလိုကြသော ဤအမြင်အတိုင်းဖြစ်ကြပါသည်။",
    "Three corpus sentences from one poll report, ordered from method to results; every share is given as Y ၏ N ရာခိုင်နှုန်း and opinions are reported with -သင့်ကြောင်း."
   ]
  }
 },
 {
  "level": "C1",
  "title": "-သော်လည်း၊ -ကာ၊ -ရင်း: building long sentences",
  "goal": "Read and write long formal sentences that join contrast, simultaneous action and background clauses.",
  "can": [
   "Join a contrast inside one sentence with -သော်လည်း (although, but)",
   "Link two actions of one subject with -ကာ",
   "Add a “while doing” background with -ရင်း and stack it with -လျှင်"
  ],
  "words": [
   [
    "ဒဏ်ရာ",
    "injury, wound",
    "n",
    "danra"
   ],
   [
    "ရုပ်ပိုင်းဆိုင်ရာ",
    "physical",
    "adj",
    "yote paing hsaing ya"
   ],
   [
    "ဓာတု",
    "chemical",
    "adj",
    "da tu"
   ],
   [
    "ကျန်ရှိ",
    "remain",
    "v",
    "kyan shi"
   ],
   [
    "ပုရွက်ဆိတ်",
    "ant",
    "n",
    "pu.rwakhcit"
   ],
   [
    "ချီတက်",
    "march",
    "v",
    "hkyitak"
   ],
   [
    "အသိုက်",
    "nest",
    "n",
    "a.suik"
   ],
   [
    "ကုန်ကျစရိတ်",
    "cost, expense",
    "n",
    "kone kya za yeik"
   ],
   [
    "စျေးကြီး",
    "be expensive",
    "v",
    "zei kyi"
   ],
   [
    "လူသိများ",
    "be well known",
    "v",
    "lusi.mya:"
   ],
   [
    "ကုသမှု",
    "medical treatment",
    "n",
    "ku.sa.hmu."
   ],
   [
    "ပုခုံး",
    "shoulder",
    "n",
    "pa khone"
   ]
  ],
  "grammar": {
   "title": "Complex subordination in formal Burmese",
   "summary": "End the first clause with -သော်လည်း: ကားဝင်တိုက်ချိန်တွင် လူသုံးဦး အိမ်ထဲမှာ ရှိနေသော်လည်း တစ်ဦးမှ ဒဏ်ရာမရခဲ့ပါ။ (Although three people were inside the house when the car impacted it, none of them were hurt.)",
   "body": [
    "**-သော်လည်း** closes a clause with the meaning “although” or “but”, and the main clause follows: **ကားဝင်တိုက်ချိန်တွင် လူသုံးဦး အိမ်ထဲမှာ ရှိနေသော်လည်း တစ်ဦးမှ ဒဏ်ရာမရခဲ့ပါ။** It is the formal partner of spoken -ပေမဲ့, taught earlier: **ဝစ်ဆဲလာ (…) သည် စျေးကြီးသော်လည်း … လူသိများပါသည်။** (Whistler is expensive but well-known.)",
    "**-ကာ** joins two actions or states of the same subject without closing the sentence, much like “and” or “while”: **ပုရွက်ဆိတ်တပ်စုကြီးသည် မတူညီသောအဆင့်များတွင် ချီတက်ကာ အသိုက်ပြုလုပ်ကြပါသည်။** (Army ant colonies march and nest in different phases.) and **… နိုင်ငံအလိုက် ကွဲပြားကာ … သက်ရောက်မှုရှိပါသည်။** (vary from nation to nation and are affected by …).",
    "**-ရင်း** marks an action in progress, “while doing”: **ကူညီဖို့ကြိုးစားရင်း** (while trying to help). In **ကူညီဖို့ကြိုးစားရင်း မိမိဘာသာစိတ်ထိခိုက်မိသွားလျှင် ကိစ္စတွေကို ပိုဆိုးသွားစေရန်သာ လုပ်ဆောင်နိုင်ပေလိမ့်မည်။** it sits inside a condition with **-လျှင်** (if), and the main verb closes the whole chain.",
    "Because Burmese is verb-final and strongly suffixing, each subordinate clause ends in its connector and only the last verb carries the sentence ending **-သည်** / **-ပါသည်**: **၎င်း၏ ရုပ်ပိုင်းဆိုင်ရာအခြေအနေမှာ ပြောင်းလဲသွားနိုင်သော်လည်း ဓာတုဆိုင်ရာအခြေအနေမှာ နဂိုအတိုင်း ကျန်ရှိနေပါသည်။** (Although its physical state may change, its chemical state remains the same.) When reading, find that final verb first, then attach each clause to it."
   ],
   "ex": [
    [
     "ကားဝင်တိုက်ချိန်တွင် လူသုံးဦး အိမ်ထဲမှာ ရှိနေသော်လည်း တစ်ဦးမှ ဒဏ်ရာမရခဲ့ပါ။",
     "ka win taik chein dwin lu thone u ein deh hma shi nei thaw leh ta u hma dan ya ma ya geh ba. — Although three people were inside the house when the car impacted it, none of them were hurt."
    ],
    [
     "ဝစ်ဆဲလာ (ဗန်ကူးဗားမှ ၁.၅ နာရီ မောင်းရသည်) သည် စျေးကြီးသော်လည်း ၂၀၁၀ ဆောင်းရာသီ အိုလံပစ်ကြောင့် လူသိများပါသည်။",
     "wit hseh la (ban ku ba hma ta hma nga na yi maung ya thi) thi zei kyi thaw leh hna htaung hseh khu hnit hsaung ya thi o lan pit gyaunt lu thi mya ba thi. — Whistler (1.5 hour drive from Vancouver) is expensive but well-known because of the 2010 Winter Olympics."
    ],
    [
     "ပုရွက်ဆိတ်တပ်စုကြီးသည် မတူညီသောအဆင့်များတွင် ချီတက်ကာ အသိုက်ပြုလုပ်ကြပါသည်။",
     "pa ywet hseik tat su gyi thi ma tu nyi thaw a hsint mya dwin chi tet ka a thaik pyu lote kya ba thi. — Army ant colonies march and nest in different phases as well."
    ],
    [
     "ဗီဇာလိုအပ်ချက်များနှင့် ကုန်ကျစရိတ်များသည် နိုင်ငံအလိုက် ကွဲပြားကာ သင်လာရောက်သောနိုင်ငံအရ သက်ရောက်မှုရှိပါသည်။",
     "bi za lo at chet mya hnin kone kya za yeik mya thi nain ngan a laik kweh pya ga thin la yauk thaw nain ngan a ya thet yauk hmu shi ba thi. — Visa requirements and costs vary from nation to nation and are affected by the country you come from."
    ],
    [
     "ကူညီဖို့ကြိုးစားရင်း မိမိဘာသာစိတ်ထိခိုက်မိသွားလျှင် ကိစ္စတွေကို ပိုဆိုးသွားစေရန်သာ လုပ်ဆောင်နိုင်ပေလိမ့်မည်။",
     "ku nyi bo kyo za yin mi mi ba tha seik hti khaik mi thwa hlyin keik sa dwei go po hso thwa zei yan tha lote hsaung naing bei lein myi. — If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "၎င်း၏ ရုပ်ပိုင်းဆိုင်ရာအခြေအနေမှာ ပြောင်းလဲသွားနိုင်သော်လည်း ဓာတုဆိုင်ရာအခြေအနေမှာ နဂိုအတိုင်း ကျန်ရှိနေပါသည်။",
     "yin i yote paing hsaing ya a chei a nei hma pyaung leh thwa naing thaw leh da tu hsaing ya a chei a nei hma na go a taing kyan shi nei ba thi. — Although its physical state may change, its chemical state remains the same."
    ]
   ],
   "drills": [
    [
     "Write in formal Burmese: Although three people were inside the house when the car impacted it, none of them were hurt.",
     [
      "ကားဝင်တိုက်ချိန်တွင် လူသုံးဦး အိမ်ထဲမှာ ရှိနေသော်လည်း တစ်ဦးမှ ဒဏ်ရာမရခဲ့ပါ။"
     ]
    ],
    [
     "Write in formal Burmese: Army ant colonies march and nest in different phases.",
     [
      "ပုရွက်ဆိတ်တပ်စုကြီးသည် မတူညီသောအဆင့်များတွင် ချီတက်ကာ အသိုက်ပြုလုပ်ကြပါသည်။"
     ]
    ],
    [
     "Write in formal Burmese: Visa requirements and costs vary from nation to nation and are affected by the country you come from.",
     [
      "ဗီဇာလိုအပ်ချက်များနှင့် ကုန်ကျစရိတ်များသည် နိုင်ငံအလိုက် ကွဲပြားကာ သင်လာရောက်သောနိုင်ငံအရ သက်ရောက်မှုရှိပါသည်။"
     ]
    ],
    [
     "Write in formal Burmese: Although its physical state may change, its chemical state remains the same.",
     [
      "၎င်း၏ ရုပ်ပိုင်းဆိုင်ရာအခြေအနေမှာ ပြောင်းလဲသွားနိုင်သော်လည်း ဓာတုဆိုင်ရာအခြေအနေမှာ နဂိုအတိုင်း ကျန်ရှိနေပါသည်။"
     ]
    ],
    [
     "Write in formal Burmese: Potro received treatment to his shoulder at this point but managed to return to the game.",
     [
      "ပိုထရို သည် ၎င်း၏ပုခုံးဒဏ်ရာအတွက် ကုသမှုခံယူခဲ့သော်လည်း ပြန်ကစားနိုင်ရန် လုပ်ဆောင်ရဦးမည်ဖြစ်ပါသည်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planning a trip from the guidebook",
   "lines": [
    [
     "A",
     "ဝစ်ဆဲလာ (ဗန်ကူးဗားမှ ၁.၅ နာရီ မောင်းရသည်) သည် စျေးကြီးသော်လည်း ၂၀၁၀ ဆောင်းရာသီ အိုလံပစ်ကြောင့် လူသိများပါသည်။",
     "wit hseh la (ban ku ba hma ta hma nga na yi maung ya thi) thi zei kyi thaw leh hna htaung hseh khu hnit hsaung ya thi o lan pit gyaunt lu thi mya ba thi. — Whistler (1.5 hour drive from Vancouver) is expensive but well-known because of the 2010 Winter Olympics."
    ],
    [
     "B",
     "ကလေးများနှင့်မိသားစုများကို တွေ့ရခဲသော်လည်း ဟိုတယ်အချို့က ၎င်းတို့ကို သီးခြားအခန်းများတွင် ခွင့်ပြုကြသည်။",
     "kha lei mya hnin mi tha zu mya go twei ya kheh thaw leh ho teh a cho ka yin do go thi cha a khan mya dwin khwint pyu kya thi. — Families with children are a rare sight, but some hostels do allow them in private rooms."
    ],
    [
     "A",
     "ဗီဇာလိုအပ်ချက်များနှင့် ကုန်ကျစရိတ်များသည် နိုင်ငံအလိုက် ကွဲပြားကာ သင်လာရောက်သောနိုင်ငံအရ သက်ရောက်မှုရှိပါသည်။",
     "bi za lo at chet mya hnin kone kya za yeik mya thi nain ngan a laik kweh pya ga thin la yauk thaw nain ngan a ya thet yauk hmu shi ba thi. — Visa requirements and costs vary from nation to nation and are affected by the country you come from."
    ],
    [
     "B",
     "တကယ်ပြောတာလား?",
     "da geh pyaw da la? — Are you serious?"
    ],
    [
     "A",
     "ဟုတ်ကဲ့။ ကူညီဖို့ကြိုးစားရင်း ငါ စာအုပ် ကို ဖတ်နေတယ်။",
     "hote keh. ku nyi bo kyo za yin nga sa ote go hpat nei deh. — Yes. I am reading the book while trying to help."
    ],
    [
     "B",
     "ကျေးဇူးပဲ။",
     "kyei zu beh. — Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "Why is Whistler well known?",
     "a": [
      "Because of the 2010 Winter Olympics",
      "The 2010 Winter Olympics"
     ]
    },
    {
     "q": "What do some hostels allow families to do?",
     "a": [
      "Stay in private rooms",
      "Use private rooms"
     ]
    },
    {
     "q": "What do visa costs depend on?",
     "a": [
      "The country you come from",
      "Your country"
     ]
    }
   ]
  }
 }
]);
