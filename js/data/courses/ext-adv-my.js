import { advBlock } from './_adv.js';

// Burmese B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MY = advBlock('my', 25, [
 {
  "level": "A2",
  "title": "ပထမဆုံးအကြိမ်: first times and experiences",
  "goal": "Talk about things you have or have never done and say when you did something for the first time.",
  "can": [
   "Say you have done something with -ဖူး: သောက်ဖူးတယ်",
   "Say it was the first time with ပထမဆုံး အကြိမ်",
   "Say you have never done something with မ … ဖူးဘူး"
  ],
  "words": [
   [
    "ပထမဆုံး",
    "first (the very first)",
    "adj",
    "pa-hta-ma-hsoun"
   ],
   [
    "အကြိမ်",
    "time, occasion",
    "n",
    "a-kyein"
   ],
   [
    "ဖူး",
    "have ever (experience marker after a verb)",
    "particle",
    "hpu"
   ],
   [
    "တောင်တက်",
    "climb mountains",
    "v",
    "taung tet"
   ],
   [
    "မြစ်ကမ်းဘေး",
    "riverbank",
    "n",
    "myit-kan-bay"
   ],
   [
    "လမ်းလျှောက်",
    "walk, go for a walk",
    "v",
    "lan shauk"
   ],
   [
    "ပင်လယ်",
    "sea",
    "n",
    "pin-leh"
   ],
   [
    "ရေကူး",
    "swim",
    "v",
    "yay ku"
   ],
   [
    "နိုင်ငံ",
    "country",
    "n",
    "nain-ngan"
   ],
   [
    "ဖြစ်ပျက်",
    "happen",
    "v",
    "hpyit-pyet"
   ],
   [
    "အရွယ်",
    "age, time of life",
    "n",
    "a-ywe"
   ],
   [
    "ခရီးသွား",
    "travel",
    "v",
    "kha-yi thwa"
   ]
  ],
  "grammar": {
   "title": "Experiences with -ဖူး and first times",
   "summary": "Put **-ဖူး** after a verb to say you have had an experience: ဘီယာ ကို သောက်ဖူးခဲ့တာပဲ (I have drunk beer before).",
   "body": [
    "Burmese has no past tense ending (WALS: no past tense); instead, suffixes after the verb add meaning. **-ဖူး** says the action has happened at least once in your life. In ကျွန်တော် … ဘီယာ ကို **သောက်ဖူး**ခဲ့တာပဲ, the speaker reports the experience of drinking beer.",
    "To say when it happened for the first time, use **ပထမဆုံး အကြိမ်** (the very first time) or **ပထမဦးဆုံး**. The example ငါ ဆယ့်သုံးနှစ် သား မှာ **ပထမဆုံး အကြိမ်** ဘီယာ စသောက်ဖူး ခဲ့တယ် also adds **စ-** (begin) before the verb: 'first started drinking'.",
    "The same words describe events: ဒီလို ဖြစ်ပျက်ခဲ့တာ ဒါ **ပထမ ဆုံး အကြိမ်**ပဲ means 'this is the first time this has happened'. **ဖြစ်ပျက်** means 'happen'.",
    "For 'never', wrap the verb in **မ … ဖူး**. The corpus shows it in a written sentence about ancient Romans: ကြက်ဆင်သားအား **မ**မြည်းစမ်းခဲ့**ဖူး**ပါ (they never tasted turkey). In speech the ending is **-ဘူး**: မတက်ဖူးဘူး (I have never climbed one).",
    "You can also simply report an experience with **-ခဲ့** (already taught): တွမ်က နိုင်ငံ အတော်များများ မှာ **တောင်တက်** ခဲ့ တယ် (Tom has climbed mountains in many countries)."
   ],
   "ex": [
    [
     "ငါ ဆယ့်သုံးနှစ် သား မှာ ပထမဆုံး အကြိမ် ဘီယာ စသောက်ဖူး ခဲ့တယ်။",
     "nga hseh-thoun-hnit tha hma pa-hta-ma-hsoun a-kyein bi-ya sa-thauk-hpu gɛ-deh — I drank beer for the first time when I was thirteen years old."
    ],
    [
     "ကျွန်တော် ဆယ့်သုံးနှစ် သား အရွယ်လောက်က ကျွန်တော် ပထမဦးဆုံး ဘီယာ ကို သောက်ဖူးခဲ့တာပဲ။",
     "kya-naw hseh-thoun-hnit tha a-ywe-lauk-ka kya-naw pa-hta-ma-u-hsoun bi-ya ko thauk-hpu-gɛ-da-beh — I drank beer for the first time when I was about thirteen."
    ],
    [
     "ဒီလို ဖြစ်ပျက်ခဲ့တာ ဒါ ပထမ ဆုံး အကြိမ်ပဲ။",
     "di-lo hpyit-pyet-khɛ-da da pa-hta-ma hsoun a-kyein-beh — This is the first time this has happened."
    ],
    [
     "တွမ်က နိုင်ငံ အတော်များများ မှာ တောင်တက် ခဲ့ တယ်။",
     "tom-ga nain-ngan a-taw-mya-mya hma taung-tet khɛ deh — Tom has climbed mountains in many different countries."
    ],
    [
     "မြစ်ကမ်းဘေးတလျှောက် လမ်းလျှောက်ထွက်ခဲ့တယ်လေ။",
     "myit-kan-bay-ta-shauk lan-shauk-htwet-khɛ-deh-lay — I walked along the river."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: This is the first time that this has happened.",
     [
      "ဒီလို ဖြစ်ပျက်ခဲ့တာ ဒါ ပထမ ဆုံး အကြိမ်ပဲ။",
      "ဒီလို မျိုး ဖြစ်ပျက်ခဲ့တာ ဒါ ဟာ ပထမ ဆုံး အကြိမ်ပဲ။"
     ]
    ],
    [
     "Say in Burmese, using ပထမဆုံး အကြိမ် and nga (I): I drank beer for the first time when I was thirteen.",
     [
      "ငါ ဆယ့်သုံးနှစ် သား မှာ ပထမဆုံး အကြိမ် ဘီယာ စသောက်ဖူး ခဲ့တယ်။"
     ]
    ],
    [
     "Say in Burmese: Tom has climbed mountains in many different countries.",
     [
      "တွမ်က နိုင်ငံ အတော်များများ မှာ တောင်တက် ခဲ့ တယ်။"
     ]
    ],
    [
     "Say in Burmese: I walked along the river.",
     [
      "မြစ်ကမ်းဘေးတလျှောက် လမ်းလျှောက်ထွက်ခဲ့တယ်လေ။"
     ]
    ],
    [
     "Say in Burmese: They swam.",
     [
      "သူတို့ ရေကူးခဲ့ကြတယ်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Have you ever climbed a mountain?",
   "lines": [
    [
     "A",
     "တွမ် ကို သိလား။",
     "tom ko thi la — Do you know Tom?"
    ],
    [
     "B",
     "တွမ်က နိုင်ငံ အတော်များများ မှာ တောင်တက် ခဲ့ တယ်။",
     "tom-ga nain-ngan a-taw-mya-mya hma taung-tet khɛ deh — Tom has climbed mountains in many different countries."
    ],
    [
     "A",
     "မင်း တောင်တက်ဖူးလား။",
     "min taung-tet-hpu la — Have you ever climbed a mountain?"
    ],
    [
     "B",
     "မတက်ဖူးဘူး။ ဒါပေမဲ့ မြစ်ကမ်းဘေးတလျှောက် လမ်းလျှောက်ဖူးတယ်။",
     "ma-tet-hpu-bu. da-bay-meh myit-kan-bay-ta-shauk lan-shauk-hpu-deh — Never. But I have walked along the river."
    ],
    [
     "A",
     "ပင်လယ်မှာ ရေကူးဖူးလား။",
     "pin-leh-hma yay-ku-hpu la — Have you ever swum in the sea?"
    ],
    [
     "B",
     "ကူးဖူးတယ်။ ဆယ့်သုံးနှစ် သား မှာ ပထမဆုံး အကြိမ် ကူးခဲ့တယ်။",
     "ku-hpu-deh. hseh-thoun-hnit tha hma pa-hta-ma-hsoun a-kyein ku-khɛ-deh — Yes. I swam for the first time when I was thirteen."
    ]
   ],
   "qs": [
    {
     "q": "What has Tom done in many countries?",
     "a": [
      "He has climbed mountains",
      "climbed mountains"
     ]
    },
    {
     "q": "Has speaker B ever climbed a mountain?",
     "a": [
      "No",
      "Never"
     ]
    },
    {
     "q": "How old was B when they first swam in the sea?",
     "a": [
      "Thirteen",
      "13"
     ]
    }
   ]
  },
  "text": {
   "title": "My first trip",
   "kind": "Story",
   "paras": [
    [
     "ကျွန်တော့် နာမည် တွမ်ပါ။ ကျွန်တော် ဆယ့်သုံးနှစ် သား မှာ ပထမဆုံး အကြိမ် ခရီးသွားဖူးတယ်။ မိသားစု နဲ့ အတူ ပင်လယ်ကို သွားခဲ့တယ်။",
     "kya-naw nan-meh tom-ba. kya-naw hseh-thoun-hnit tha hma pa-hta-ma-hsoun a-kyein kha-yi-thwa-hpu-deh. mi-tha-zu neh a-tu pin-leh-go thwa-gɛ-deh — My name is Tom. I travelled for the first time when I was thirteen. I went to the sea with my family."
    ],
    [
     "ပင်လယ်မှာ ရေကူးခဲ့ကြတယ်။ ညီမလေးက ရေမကူးတတ်ဘူး၊ ဒါကြောင့် ကမ်းခြေမှာ ကစားနေတယ်။",
     "pin-leh-hma yay-ku-gɛ-kya-deh. nyi-ma-lay-ga yay-ma-ku-dat-bu, da-gyaung kan-chay-hma ga-za-nay-deh — We swam in the sea. My little sister can't swim, so she played on the beach."
    ],
    [
     "အခု ကျွန်တော် နိုင်ငံ အတော်များများ ကို သွားဖူးပြီ။ ဒါပေမဲ့ ပထမဆုံး ခရီးကို အမြဲ မှတ်မိတယ်။",
     "a-khu kya-naw nain-ngan a-taw-mya-mya ko thwa-hpu-byi. da-bay-meh pa-hta-ma-hsoun kha-yi-go a-myeh hmat-mi-deh — Now I have been to many countries. But I always remember my first trip."
    ]
   ],
   "qs": [
    {
     "q": "Where did Tom go on his first trip?",
     "a": [
      "To the sea",
      "the sea"
     ]
    },
    {
     "q": "Why did his little sister play on the beach?",
     "a": [
      "She can't swim",
      "because she cannot swim"
     ]
    },
    {
     "q": "What does Tom always remember?",
     "a": [
      "His first trip",
      "the first trip"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph about a first time: the first time you travelled, swam in the sea or climbed a mountain. Say how old you were, what you did, and one thing you have never done yet.",
   "sub": "Uses -ဖူး at least twice, ပထမဆုံး အကြိမ် once, and one negative မ … ဖူးဘူး.",
   "use": [
    "ပထမဆုံး",
    "အကြိမ်",
    "တောင်တက်"
   ],
   "model": [
    "ကျွန်တော် ဆယ့်သုံးနှစ် သား မှာ ပထမဆုံး အကြိမ် ပင်လယ်ကို သွားဖူးတယ်။ ပင်လယ်မှာ ရေကူးခဲ့တယ်။ ညနေ မြစ်ကမ်းဘေးတလျှောက် လမ်းလျှောက်ထွက်ခဲ့တယ်။ ကျွန်တော် တောင်တက် မလုပ်ဖူးသေးဘူး။ နောက်နှစ် တောင်တက်ချင်တယ်။",
    "The model pairs ပထမဆုံး အကြိမ် with -ဖူး, adds a past event with -ခဲ့, and ends with a 'never yet' (မ … ဖူးသေးဘူး) and a wish."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ဆိုတာ သိတယ်: reporting what people say and know",
  "goal": "Report what someone said, knows or hopes, and embed a question inside a sentence.",
  "can": [
   "Say 'I know that …' with … ဆိုတာ သိတယ်",
   "Report speech with … လို့ ပြောတယ် and, in writing, … ကြောင်း",
   "Embed a question: ဘယ်လို ရှိမလဲ ဆိုတာ"
  ],
  "words": [
   [
    "ဆိုတာ",
    "that, the fact that (clause marker)",
    "particle",
    "hso-da"
   ],
   [
    "ကြောင်း",
    "that (literary clause marker for reported content)",
    "particle",
    "gyaung"
   ],
   [
    "ပြောဆို",
    "state, say (formal)",
    "v",
    "pyaw-hso"
   ],
   [
    "မျှော်လင့်",
    "hope",
    "v",
    "hmyaw-lint"
   ],
   [
    "သိချင်",
    "want to know, be curious",
    "v",
    "thi-chin"
   ],
   [
    "သတင်းပို့",
    "report (news)",
    "v",
    "tha-din poh"
   ],
   [
    "ပုံမှန်",
    "normal, regular",
    "adj",
    "poun-hman"
   ],
   [
    "ပြောရခက်",
    "be hard to say",
    "phrase",
    "pyaw-ya-khet"
   ],
   [
    "အားလပ်ရက်",
    "holiday, day off",
    "n",
    "a-lat-yet"
   ],
   [
    "ဆရာကောင်း",
    "good teacher",
    "n",
    "hsa-ya kaung"
   ],
   [
    "အခြေအနေ",
    "situation, condition",
    "n",
    "a-chay-a-nay"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and knowledge",
   "summary": "Put **ဆိုတာ** after a clause to make it the thing you know: နင်ဆီမှာ ရှိတယ်ဆိုတာ ကျနော် သိတယ် (I know you have it).",
   "body": [
    "Burmese is verb-final (WALS: SOV), so the reported clause comes first and the verb of knowing or saying comes last. In နင်ဆီမှာ ရှိတယ်**ဆိုတာ** ကျနော် **သိတယ်**, the whole clause 'you have it' is marked by **ဆိုတာ** and then 'I know' closes the sentence.",
    "**ဆိုတာ** can take the object marker **ကို**: တွန်က ဆရာကောင်းတယောက်**ဆိုတာကို** ကျွန်တော်သိပါတယ် (I know that Tom is a good teacher).",
    "Hopes and thoughts use the quotative **လို့**: ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ပျော်ရွှင် မယ် **လို့ မျှော်လင့်** ပါ တယ် (I hope you enjoy this holiday season). The future **-မယ်** stays inside the quoted clause.",
    "A question can be reported too: keep the question word and **-မလဲ**, then add **ဆိုတာ**. နက်ဖြန် ရာသီဥတု အခြေအနေ **ဘယ်လို ရှိမလဲ ဆိုတာ** ပြောရခက်တယ် means 'it's hard to say what the weather will be like tomorrow'.",
    "In written and news Burmese, reported content ends in **-ကြောင်း** before a verb of saying or reporting: … ပုံမှန် လည်ပတ်နေခဲ့**ကြောင်း** NHK မှ**သတင်းပို့**ခဲ့သည် (NHK reported that the plant was operating normally)."
   ],
   "ex": [
    [
     "နင်ဆီမှာ ရှိတယ်ဆိုတာ ကျနော် သိတယ်။",
     "nin-hsi-hma shi-deh-hso-da kya-naw thi-deh — I know you have it."
    ],
    [
     "တွန်က ဆရာကောင်းတယောက်ဆိုတာကို ကျွန်တော်သိပါတယ်။",
     "tom-ga hsa-ya-kaung-ta-yauk-hso-da-go kya-naw thi-ba-deh — I know that Tom is a good teacher."
    ],
    [
     "ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ‌ပျော်ရွှင် မယ် လို့ မျှော်လင့် ပါ တယ်။",
     "di a-lat-yet ya-thi hma khin-bya pyaw-shwin meh loh hmyaw-lint ba deh — I hope that you enjoy this holiday season."
    ],
    [
     "နက်ဖြန် ရာသီဥတု အခြေအနေ ဘယ်လို ရှိမလဲ ဆိုတာ ပြောရခက်တယ်။",
     "net-hpyan ya-thi-u-tu a-chay-a-nay beh-lo shi-ma-leh hso-da pyaw-ya-khet-deh — It's hard to say what the weather will be like tomorrow."
    ],
    [
     "ဘယ် တစ်ခု ကို ခင်ဗျား နိုင်မလဲ ဆိုတာ ကျွန်တော် သိချင်နေပြီ။",
     "beh ta-khu ko khin-bya nain-ma-leh hso-da kya-naw thi-chin-nay-byi — I'm curious as to which one of you will win."
    ],
    [
     "နီဂါတာ စီရင်စုနယ်ရှိ ကာရှီဝါဇာကီ ကာရီဝါ နျူကလီးယားစွမ်းအင်စက်ရုံမှာ ပုံမှန် လည်ပတ်နေခဲ့ကြောင်း NHK မှသတင်းပို့ခဲ့သည်။",
     "ni-ga-ta si-yin-zu-neh-shi ka-shi-wa-za-ki ka-ri-wa nyu-ka-li-ya-swan-in-set-youn-hma poun-hman leh-pat-nay-gɛ-gyaung NHK hma tha-din-poh-gɛ-thi — NHK reported that the Kashiwazaki Kariwa nuclear power plant in Niigata prefecture was operating normally."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: I know you have it.",
     [
      "နင်ဆီမှာ ရှိတယ်ဆိုတာ ကျနော် သိတယ်။"
     ]
    ],
    [
     "Say in Burmese: I know that Tom is a good teacher.",
     [
      "တွန်က ဆရာကောင်းတယောက်ဆိုတာကို ကျွန်တော်သိပါတယ်။"
     ]
    ],
    [
     "Say in Burmese: It's hard to say what the weather will be like tomorrow.",
     [
      "နက်ဖြန် ရာသီဥတု အခြေအနေ ဘယ်လို ရှိမလဲ ဆိုတာ ပြောရခက်တယ်။"
     ]
    ],
    [
     "Say in Burmese: I'm curious as to which one of you will win.",
     [
      "ဘယ် တစ်ခု ကို ခင်ဗျား နိုင်မလဲ ဆိုတာ ကျွန်တော် သိချင်နေပြီ။"
     ]
    ],
    [
     "Say in Burmese: I hope that you enjoy this holiday season.",
     [
      "ဒီ အားလပ်ရက် ရာသီ မှာ ခင်ဗျား ‌ပျော်ရွှင် မယ် လို့ မျှော်လင့် ပါ တယ်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did Tom say?",
   "lines": [
    [
     "A",
     "တွမ် ဘာပြောလဲ။",
     "tom ba pyaw leh — What did Tom say?"
    ],
    [
     "B",
     "နက်ဖြန် မလာနိုင်ဘူးလို့ ပြောတယ်။",
     "net-hpyan ma-la-nain-bu-loh pyaw-deh — He said he can't come tomorrow."
    ],
    [
     "A",
     "ဘာဖြစ်လို့လဲ။",
     "ba-hpyit-loh-leh — Why?"
    ],
    [
     "B",
     "နည်းနည်း ဖျားနေတယ်လို့ ပြောတယ်။",
     "ne-ne hpya-nay-deh-loh pyaw-deh — He said he's a bit ill."
    ],
    [
     "A",
     "မယ်ရီ သိလား။",
     "meh-ri thi la — Does Mary know?"
    ],
    [
     "B",
     "သိတယ်။ မယ်ရီ ကို ပြောပြီးပြီ။",
     "thi-deh. meh-ri ko pyaw-pyi-byi — Yes. I've already told Mary."
    ],
    [
     "A",
     "တွမ် ကို မြန်မြန် နေကောင်းပါစေ လို့ ပြောပေးပါ။",
     "tom ko myan-myan nay-kaung-ba-zay loh pyaw-pay-ba — Please tell Tom I hope he gets well soon."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say about tomorrow?",
     "a": [
      "He can't come",
      "that he cannot come tomorrow"
     ]
    },
    {
     "q": "Why can't he come?",
     "a": [
      "He is a bit ill",
      "he is sick"
     ]
    },
    {
     "q": "Who has already been told?",
     "a": [
      "Mary"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-တဲ့အထိ၊ -တုန်း၊ ပြီးနောက်: telling events in order",
  "goal": "Narrate past events in order using until, while still, when first and after.",
  "can": [
   "Say 'until' with -တဲ့ အထိ and 'still doing' with -နေတုန်း",
   "Say 'when I first …' with စ- … စက",
   "Link events with -ပြီး, ပြီးနောက် and ထို့နောက်"
  ],
  "words": [
   [
    "အထိ",
    "until, up to",
    "particle",
    "a-hti"
   ],
   [
    "တုန်း",
    "while, still (in the middle of)",
    "particle",
    "doun"
   ],
   [
    "စက",
    "when first, at the start",
    "particle",
    "sa-ga"
   ],
   [
    "ပြီးနောက်",
    "after",
    "conj",
    "pyi-nauk"
   ],
   [
    "ထို့နောက်",
    "then, after that (literary)",
    "conj",
    "htoh-nauk"
   ],
   [
    "သင်တန်း",
    "course, class",
    "n",
    "thin-dan"
   ],
   [
    "ဆုံးဖြတ်",
    "decide",
    "v",
    "hsoun-hpyat"
   ],
   [
    "ပြန်ရောက်",
    "get back, return",
    "v",
    "pyan-yauk"
   ],
   [
    "စုံစမ်း",
    "inquire, investigate",
    "v",
    "soun-san"
   ],
   [
    "ရောက်ရှိ",
    "arrive (formal)",
    "v",
    "yauk-shi"
   ],
   [
    "ပြင်သစ်",
    "French, France",
    "n",
    "pyin-thit"
   ],
   [
    "နေထိုင်",
    "live, stay",
    "v",
    "nay-htain"
   ]
  ],
  "grammar": {
   "title": "Time clauses: until, while and when first",
   "summary": "Use **-တဲ့ အထိ** for 'until': မယ်ရီ အိမ် ပြန်ရောက် တဲ့ အထိ (until Mary got home).",
   "body": [
    "Time clauses come before the main clause, like relative clauses (WALS: relative clause before the noun). For 'until', end the clause with **-တဲ့ အထိ**: မယ်ရီ အိမ် ပြန်ရောက် **တဲ့ အထိ** တွမ် နေဖို့ ဆုံးဖြတ် လိုက် သည် (Tom decided to stay up until Mary got home). With a date, **အထိ** follows the noun directly: ၁၉၅၈ ခုနှစ်**အထိ** (until 1958).",
    "For 'when I first …', put **စ-** (begin) before the verb and **-စက** after it: ငါ သူနဲ့ **စ**တွေ့ **စက** (when I first met him). The main clause then tells what was true at that moment.",
    "**-နေတုန်း** means 'still in the middle of doing': ကျနော်တို့ စုံစမ်း**နေတုန်း**ပါ (we're still investigating). It also sets a background for a past moment: … သင်တန်း တက်**နေတုန်း**လောက်ပဲ (I was still taking lessons at the time).",
    "To put events in sequence, join them with **-ပြီး** (and then): လာရောက်ခဲ့**ပြီး** … နေထိုင်ခဲ့သည် (he came and stayed). Written Burmese also uses **ပြီးနောက်** (after) and starts a new sentence with **ထို့နောက်** (then). For 'when' in writing, use **-သည့်အခါ**: ရောက်ရှိလာ**သည့်အခါ** (when they arrived)."
   ],
   "ex": [
    [
     "မယ်ရီ အိမ် ပြန်ရောက် တဲ့ အထိ တွမ် နေဖို့ ဆုံးဖြတ် လိုက် သည်။",
     "meh-ri ein pyan-yauk deh a-hti tom nay-boh hsoun-hpyat laik thi — Tom decided to stay up until Mary got home."
    ],
    [
     "ငါ သူနဲ့ စတွေ့ စက တွမ် ပြင်သစ် စကား သိပ် မပြောတတ် သေးဘူး။",
     "nga thu-neh sa-tway sa-ga tom pyin-thit za-ga theik ma-pyaw-dat thay-bu — Tom hardly spoke any French when I first met him."
    ],
    [
     "အဲ့ဒီ အချိန် လောက်က ဆို၊ ကျွန်တော် ပြင်သစ် စကားပြော သင်တန်း တက်နေတုန်းလောက်ပဲ။",
     "eh-di a-chein lauk-ka hso, kya-naw pyin-thit za-ga-pyaw thin-dan tet-nay-doun-lauk-peh — At that time, I was still taking French lessons."
    ],
    [
     "ကျနော်တို့ စုံစမ်းနေတုန်းပါ။",
     "kya-naw-doh soun-san-nay-doun-ba — We're still investigating."
    ],
    [
     "သူသည် ၁၉၄၅ ခုနှစ်တွင် ၎င်းတို့တွင် လာရောက်ခဲ့ပြီး ၁၉၅၈ ခုနှစ်အထိ နေထိုင်ခဲ့သည်။",
     "thu-thi 1945 khu-hnit-dwin la-gaung-doh-dwin la-yauk-khɛ-pyi 1958 khu-hnit-a-hti nay-htain-gɛ-thi — He joined them in 1945 and stayed until 1958."
    ],
    [
     "တာဝန်ရှိသူများ ရောက်ရှိလာသည့်အခါ၊ တိုက်ခန်းမှာပေါက်ကွဲသွားခဲ့ပါသည်။",
     "ta-wun-shi-thu-mya yauk-shi-la-thi-a-kha, taik-khan-hma pauk-kweh-thwa-gɛ-ba-thi — When the officials arrived, the apartment exploded."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: Tom decided to stay up until Mary got home.",
     [
      "မယ်ရီ အိမ် ပြန်ရောက် တဲ့ အထိ တွမ် နေဖို့ ဆုံးဖြတ် လိုက် သည်။"
     ]
    ],
    [
     "Say in Burmese: Tom hardly spoke any French when I first met him.",
     [
      "ငါ သူနဲ့ စတွေ့ စက တွမ် ပြင်သစ် စကား သိပ် မပြောတတ် သေးဘူး။"
     ]
    ],
    [
     "Say in Burmese: We're still investigating.",
     [
      "ကျနော်တို့ စုံစမ်းနေတုန်းပါ။"
     ]
    ],
    [
     "Say in written Burmese: He joined them in 1945 and stayed until 1958.",
     [
      "သူသည် ၁၉၄၅ ခုနှစ်တွင် ၎င်းတို့တွင် လာရောက်ခဲ့ပြီး ၁၉၅၈ ခုနှစ်အထိ နေထိုင်ခဲ့သည်။"
     ]
    ],
    [
     "Say in written Burmese, using ပြီးနောက်: Following seabed mapping the wreck was found using an ROV.",
     [
      "ပင်လယ်ကြမ်းခင်း မြေပုံဆွဲပြီးနောက် အပျက်အစီးကို ROV သုံး၍ ရှာတွေ့ခဲ့သည်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "When did you learn French?",
   "lines": [
    [
     "A",
     "မင်း ပြင်သစ် စကား ဘယ်တုန်းက သင်ခဲ့လဲ။",
     "min pyin-thit za-ga beh-doun-ga thin-gɛ-leh — When did you learn French?"
    ],
    [
     "B",
     "ဆယ့်သုံးနှစ် သား မှာ စသင်ခဲ့တယ်။",
     "hseh-thoun-hnit tha hma sa-thin-gɛ-deh — I started learning at thirteen."
    ],
    [
     "A",
     "တွမ် ကော။ ပြင်သစ် စကား ပြောတတ်လား။",
     "tom kaw. pyin-thit za-ga pyaw-dat-la — What about Tom? Can he speak French?"
    ],
    [
     "B",
     "ငါ သူနဲ့ စတွေ့ စက တွမ် ပြင်သစ် စကား သိပ် မပြောတတ် သေးဘူး။",
     "nga thu-neh sa-tway sa-ga tom pyin-thit za-ga theik ma-pyaw-dat thay-bu — Tom hardly spoke any French when I first met him."
    ],
    [
     "A",
     "အခု ကော။",
     "a-khu kaw — And now?"
    ],
    [
     "B",
     "အခု ကောင်းကောင်း ပြောတတ်ပြီ။ သင်တန်း တက်ပြီးနောက် အများကြီး တိုးတက်လာတယ်။",
     "a-khu kaung-gaung pyaw-dat-pyi. thin-dan tet-pyi-nauk a-mya-gyi toh-tet-la-deh — Now he speaks it well. After taking a course he improved a lot."
    ],
    [
     "A",
     "ငါလည်း သင်တန်း တက်နေတုန်းပဲ။",
     "nga-leh thin-dan tet-nay-doun-beh — I'm still taking a course too."
    ]
   ],
   "qs": [
    {
     "q": "At what age did B start learning French?",
     "a": [
      "Thirteen",
      "13"
     ]
    },
    {
     "q": "Why did Tom's French improve?",
     "a": [
      "He took a course",
      "after taking a course"
     ]
    },
    {
     "q": "What is A still doing?",
     "a": [
      "Taking a course",
      "attending a class"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom in France",
   "kind": "Story",
   "paras": [
    [
     "တွမ် ပြင်သစ်နိုင်ငံကို ရောက်တဲ့ အချိန်က ပြင်သစ် စကား သိပ် မပြောတတ် သေးဘူး။ ဒါကြောင့် ပြင်သစ် စကားပြော သင်တန်း တက်ခဲ့တယ်။",
     "tom pyin-thit-nain-ngan-go yauk-teh a-chein-ga pyin-thit za-ga theik ma-pyaw-dat thay-bu. da-gyaung pyin-thit za-ga-pyaw thin-dan tet-khɛ-deh — When Tom arrived in France he could hardly speak French yet. So he took a French course."
    ],
    [
     "မနက်တိုင်း သင်တန်း တက်ပြီး ညနေ အလုပ်လုပ်တယ်။ သင်တန်း တက်နေတုန်း မယ်ရီ နဲ့ စတွေ့ခဲ့တယ်။",
     "ma-net-tain thin-dan tet-pyi nya-nay a-louk-louk-teh. thin-dan tet-nay-doun meh-ri neh sa-tway-gɛ-deh — Every morning he went to class, and in the evening he worked. While he was taking the course he first met Mary."
    ],
    [
     "တစ်နှစ် ကြာပြီးနောက် တွမ် ပြင်သစ် စကား ကောင်းကောင်း ပြောတတ်လာတယ်။ အခု သူ ပြင်သစ်မှာ အလုပ်လုပ်နေတုန်းပဲ။",
     "ta-hnit kya-pyi-nauk tom pyin-thit za-ga kaung-gaung pyaw-dat-la-deh. a-khu thu pyin-thit-hma a-louk-louk-nay-doun-beh — After a year Tom came to speak French well. He is still working in France now."
    ]
   ],
   "qs": [
    {
     "q": "Why did Tom take a French course?",
     "a": [
      "He could hardly speak French",
      "because he couldn't speak French well"
     ]
    },
    {
     "q": "When did Tom first meet Mary?",
     "a": [
      "While taking the course",
      "during the course"
     ]
    },
    {
     "q": "Where does Tom work now?",
     "a": [
      "In France"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "-သင့်တယ်၊ မ…ရ: advice and rules",
  "goal": "Give advice with should and should not, state rules and things that are not allowed, and say what you have to do.",
  "can": [
   "Advise with -သင့်တယ် and warn with မ … သင့်ဘူး",
   "Read a prohibition sign: မ … ရ",
   "Say you have something to do with -ဖို့ ရှိတယ်"
  ],
  "words": [
   [
    "ကြိုတင်",
    "in advance",
    "adv",
    "kyo-tin"
   ],
   [
    "ပါမစ်",
    "permit",
    "n",
    "pa-mit"
   ],
   [
    "ခွင့်ပြု",
    "allow, permit",
    "v",
    "khwint-pyu"
   ],
   [
    "ဓာတ်ပုံရိုက်",
    "take photos",
    "v",
    "dat-poun yaik"
   ],
   [
    "လေ့ကျင့်",
    "train, practise",
    "v",
    "lay-kyint"
   ],
   [
    "သဘောမတူ",
    "disagree, not agree",
    "v",
    "tha-baw ma-tu"
   ],
   [
    "စာရင်းသွင်း",
    "register, book",
    "v",
    "sa-yin thwin"
   ],
   [
    "စဉ်းစား",
    "think about, consider",
    "v",
    "sin-za"
   ],
   [
    "စျေးဝယ်ထွက်",
    "go shopping",
    "v",
    "zay-weh htwet"
   ],
   [
    "ရေကန်",
    "pool, pond",
    "n",
    "yay-kan"
   ],
   [
    "လေကြောင်းလိုင်း",
    "airline",
    "n",
    "lay-gyaung-lain"
   ],
   [
    "ဆင်း",
    "go down, get into (water)",
    "v",
    "hsin"
   ]
  ],
  "grammar": {
   "title": "Should, should not and not allowed",
   "summary": "Put **-သင့်** after a verb for advice: တက်ထားသင့်ပါသည် (should attend).",
   "body": [
    "**-သင့်** means 'should, it is proper to'. In speech it ends in **-သင့်တယ်**; in writing **-သင့်ပါသည်**: … ကျွမ်းကျင်လေ့ကျင့်မှုသင်တန်းကို တက်ထား**သင့်ပါသည်** (anyone planning such a visit should get professional training).",
    "Burmese negates with a prefix and a final particle together (WALS: double negation). So 'should not' is **မ … သင့်**: … ဗီဒီယိုရိုက်ကူးရန် စဉ်းပင်**မ**စဉ်းစား**သင့်**ပါ (you shouldn't even think of recording a video). When you pass advice on, add **-ကြောင်း**: သဘောမတူ**သင့်ကြောင်း** တွမ် ကိုပြောလိုက်ပါ (tell Tom he shouldn't agree).",
    "Signs and rules use a bare **မ … ရ** (not allowed to): ရေကန်ထဲ **မ**ဆင်း**ရ** (do not enter the pool). Compare the polite request မ … ပါနဲ့ already taught: သင့် ကွန်ပျူတာ ကို မပိတ် ပါနှင့်.",
    "For obligations you have arranged, use **-ဖို့ ရှိတယ်**: ငါ တွမ် နဲ့ စျေးဝယ်ထွက် **ဖို့ ရှိတယ်** (I have to go shopping with Tom). Written rules use **-ရမည်** (must): ပါမစ်များကို ကြိုတင်ဖယ်ထား**ရမည်**."
   ],
   "ex": [
    [
     "စစ်ပွဲဇုန်အဖြစ် ပြောနိုင်သောနိုင်ငံတစ်နိုင်ငံသို့ သွားရောက်လည်ပတ်ရန်စီစဉ်ထားသော မည်သူမဆိုသည် ကျွမ်းကျင်လေ့ကျင့်မှုသင်တန်းကို တက်ထားသင့်ပါသည်။",
     "sit-pweh-zon-a-hpyit pyaw-nain-thaw-nain-ngan-ta-nain-ngan-thoh thwa-yauk-leh-pat-yan-si-zin-hta-thaw mi-thu-ma-hso-thi kyun-kyin-lay-kyint-hmu-thin-dan-go tet-hta-thint-ba-thi — Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "တစ်စုံတစ်ခုကိုဓာတ်ပုံရိုက်ရန်ခွင့်မပြုထားပါက သင်သည် ၎င်းကို ဗီဒီယိုရိုက်ကူးရန် စဉ်းပင်မစဉ်းစားသင့်ပါ။",
     "ta-soun-ta-khu-go dat-poun-yaik-yan khwint-ma-pyu-hta-ba-ga thin-thi la-gaung-go bi-di-yo-yaik-ku-yan sin-bin-ma-sin-za-thint-ba — If just taking a photo of something isn't allowed, then you shouldn't even think of recording a video of it."
    ],
    [
     "ထိုအရာကိုလုပ်ဖို့သဘောမတူသင့်ကြောင်း တွမ် ကိုပြောလိုက်ပါ။",
     "hto-a-ya-go louk-hpoh-tha-baw-ma-tu-thint-gyaung tom ko-pyaw-laik-pa — Tell Tom he shouldn't agree to do that."
    ],
    [
     "ရေကန်ထဲ မဆင်းရ။",
     "yay-kan-hteh ma-hsin-ya — Do not enter the pool."
    ],
    [
     "ငါ တွမ် နဲ့ စျေးဝယ်ထွက် ဖို့ ရှိတယ်။",
     "nga tom neh zay-weh-htwet hpoh shi-deh — I have to go shopping with Tom."
    ],
    [
     "ပါမစ်များကို ကြိုတင်ဖယ်ထားရမည်။ သင်သည် ဆီရီနာတွင် နေထိုင်ရန် ပါမစ်ရှိရန်လိုသည်။",
     "pa-mit-mya-go kyo-tin-hpeh-hta-ya-mi. thin-thi si-ri-na-dwin nay-htain-yan pa-mit-shi-yan-lo-thi — Permits must be reserved in advance. You must have a permit to stay overnight at Sirena."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: Tell Tom he shouldn't agree to do that.",
     [
      "ထိုအရာကိုလုပ်ဖို့သဘောမတူသင့်ကြောင်း တွမ် ကိုပြောလိုက်ပါ။"
     ]
    ],
    [
     "Write the sign: Do not enter the pool.",
     [
      "ရေကန်ထဲ မဆင်းရ။"
     ]
    ],
    [
     "Say in Burmese: I have to go shopping with Tom.",
     [
      "ငါ တွမ် နဲ့ စျေးဝယ်ထွက် ဖို့ ရှိတယ်။"
     ]
    ],
    [
     "Say in written Burmese: In all cases, you must book by phone directly with the airline.",
     [
      "အခြေအနေအားလုံးတွင် လေကြောင်းလိုင်းကို ဖုန်းဖြင့် တိုက်ရိုက် ကြိုတင်စာရင်းသွင်းရမည်။"
     ]
    ],
    [
     "Say politely: Don't turn off your computer.",
     [
      "သင့် ကွန်ပျူတာ ကို မပိတ် ပါနှင့်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the climb",
   "lines": [
    [
     "A",
     "နက်ဖြန် တောင်တက် သွားမယ်။",
     "net-hpyan taung-tet thwa-meh — Tomorrow I'm going mountain climbing."
    ],
    [
     "B",
     "ပါမစ် ရှိလား။ ကြိုတင် ယူထားသင့်တယ်။",
     "pa-mit shi-la. kyo-tin yu-hta-thint-teh — Do you have a permit? You should get one in advance."
    ],
    [
     "A",
     "မရှိသေးဘူး။ ဘယ်မှာ ယူရမလဲ။",
     "ma-shi-thay-bu. beh-hma yu-ya-ma-leh — Not yet. Where do I have to get it?"
    ],
    [
     "B",
     "ဖုန်း နဲ့ ကြိုတင်စာရင်းသွင်းလို့ ရတယ်။",
     "hpoun neh kyo-tin-sa-yin-thwin-loh ya-deh — You can book by phone."
    ],
    [
     "A",
     "ဓာတ်ပုံ ရိုက်လို့ ရလား။",
     "dat-poun yaik-loh ya-la — Can I take photos?"
    ],
    [
     "B",
     "ရတယ်။ ဒါပေမဲ့ တစ်ယောက်တည်း မသွားသင့်ဘူး။",
     "ya-deh. da-bay-meh ta-yauk-teh ma-thwa-thint-bu — Yes. But you shouldn't go alone."
    ],
    [
     "A",
     "ဟုတ်ကဲ့။ တွမ် နဲ့ အတူ သွားမယ်။",
     "hout-keh. tom neh a-tu thwa-meh — OK. I'll go with Tom."
    ]
   ],
   "qs": [
    {
     "q": "What does B say A should get in advance?",
     "a": [
      "A permit",
      "a climbing permit"
     ]
    },
    {
     "q": "How can A book?",
     "a": [
      "By phone"
     ]
    },
    {
     "q": "What does B warn A not to do?",
     "a": [
      "Go alone",
      "not to go alone"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is visiting a national park for the first time. Write a short note of advice: what they should do in advance, what they should not do, and one rule that is not allowed in the park.",
   "sub": "Uses -သင့်တယ် at least twice, one မ … သင့်ဘူး, one rule with မ … ရ, and ကြိုတင်.",
   "use": [
    "ကြိုတင်",
    "ပါမစ်",
    "ဓာတ်ပုံရိုက်"
   ],
   "model": [
    "နက်ဖြန် တောင်တက် သွားမယ် ဆိုရင် ပါမစ် ကို ကြိုတင် ယူထားသင့်တယ်။ ဖုန်း နဲ့ စာရင်းသွင်းလို့ ရတယ်။ ဓာတ်ပုံရိုက် ခွင့် မရှိရင် ဓာတ်ပုံ မရိုက်သင့်ဘူး။ ရေကန်ထဲ မဆင်းရ။ တစ်ယောက်တည်း မသွားသင့်ဘူး။",
    "The model moves from advice (-သင့်တယ်) to a warning (မ … သင့်ဘူး) and quotes a sign-style rule (မ … ရ)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "-လေ့ရှိတယ်၊ -လာတယ်၊ မ…တော့ဘူး: habits and change",
  "goal": "Describe habits, say how things have changed, and say that something no longer happens.",
  "can": [
   "Describe habits with -လေ့ရှိတယ် and အမြဲ",
   "Describe change with -လာ (become, come to)",
   "Say 'no longer' with မ … တော့ဘူး"
  ],
  "words": [
   [
    "လေ့ရှိ",
    "usually do, be in the habit of",
    "v",
    "lay-shi"
   ],
   [
    "အမြဲ",
    "always",
    "adv",
    "a-myeh"
   ],
   [
    "နေစဉ်",
    "daily, every day",
    "adv",
    "nay-zin"
   ],
   [
    "ကြီးထွား",
    "grow",
    "v",
    "kyi-htwa"
   ],
   [
    "အားနည်း",
    "be weak, weaken",
    "v",
    "a-ne"
   ],
   [
    "ဆက်တိုက်",
    "continuously, steadily",
    "adv",
    "hset-taik"
   ],
   [
    "ကျန်",
    "remain, be left",
    "v",
    "kyan"
   ],
   [
    "လိမ်ညာ",
    "lie, deceive",
    "v",
    "lein-nya"
   ],
   [
    "ရိုးရာ",
    "traditional",
    "adj",
    "yo-ya"
   ],
   [
    "စိတ်သက်သာ",
    "feel relieved, feel better",
    "v",
    "seit thet-tha"
   ],
   [
    "ကိုယ်အလေးချိန်",
    "body weight",
    "n",
    "ko a-lay-chein"
   ],
   [
    "ချက်ပြုတ်",
    "cook",
    "v",
    "chet-pyout"
   ]
  ],
  "grammar": {
   "title": "Habits, change and 'no longer'",
   "summary": "Add **-လေ့ရှိ** for habits: ဟန်ဂီကိုသုံးလေ့ရှိပါသည် (the hangi is usually used).",
   "body": [
    "Burmese marks aspect with suffixes on the verb (WALS: tense-aspect suffixes). **-လေ့ရှိ** means 'usually, habitually': ရိုးရာ အကင်စတိုင်ညစာကိုချက်ပြုတ်ရန် ဟန်ဂီကိုသုံး**လေ့ရှိ**ပါသည် (the hangi is often used to cook a traditional roast-style dinner). For 'always', use **အမြဲ** before the verb: သူက **အမြဲ** ပျော်ရွှင်နေတာပဲ.",
    "**-လာ** (come) after a verb shows change that has developed up to now: တရုတ်စီးပွားရေးသည်အဆ ၉၀ ကြီးထွား**လာ**သည် (China's economy has grown 90 times). It works for getting worse too: တွန်ရဲ့ အမြင်အာရုံက ဆက်တိုက် အားနည်း**လာ**ခဲ့တယ် (Tom's eyesight is deteriorating).",
    "**-လာစေ** combines change with cause: အဲ့ဒီဟာက စိတ်သက်သာရာ ရ**လာစေ**တယ် (that makes me feel better).",
    "For 'no longer, not any more', add **-တော့** inside the negative frame **မ … ဘူး**: ငါတို့ မှာ ဘီယာ **မ**ကျန် **တော့ဘူး** နော် (we don't have any more beer). With ability: ထောမ်ကို ဆက်ပြီး **မ**လိမ်ညာနိုင်**တော့ဘူး** (I couldn't keep lying to Tom)."
   ],
   "ex": [
    [
     "ရိုးရာ အကင်စတိုင်ညစာကိုချက်ပြုတ်ရန် ဟန်ဂီကိုသုံးလေ့ရှိပါသည်။",
     "yo-ya a-kin-sa-tain-nya-za-go chet-pyout-yan han-gi-go-thoun-lay-shi-ba-thi — The hangi is often used to cook a traditional roast style dinner."
    ],
    [
     "သူက အမြဲ ပျော်ရွှင်နေတာပဲ။",
     "thu-ga a-myeh pyaw-shwin-nay-da-beh — He is always cheerful."
    ],
    [
     "ထိုမှစတင်ကာ တရုတ်စီးပွားရေးသည်အဆ ၉၀ ကြီးထွားလာသည်။",
     "hto-hma-sa-tin-ga ta-yout-si-bwa-yay-thi-a-hsa 90 kyi-htwa-la-thi — Since then, China's economic size has grown by 90 times."
    ],
    [
     "အဲ့ဒီဟာက စိတ်သက်သာရာ ရလာစေတယ်။",
     "eh-di-ha-ga seit-thet-tha-ya ya-la-zay-deh — That makes me feel better."
    ],
    [
     "ငါတို့ မှာ ဘီယာ မကျန် တော့ဘူး နော်။",
     "nga-doh hma bi-ya ma-kyan daw-bu naw — We don't have any more beer."
    ],
    [
     "ထောမ်ကို ဆက်ပြီး မလိမ်ညာနိုင်တော့ဘူး။",
     "tom-go hset-pyi ma-lein-nya-nain-daw-bu — I couldn't keep lying to Tom."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: We don't have any more beer.",
     [
      "ငါတို့ မှာ ဘီယာ မကျန် တော့ဘူး နော်။"
     ]
    ],
    [
     "Say in Burmese: I couldn't keep lying to Tom.",
     [
      "ထောမ်ကို ဆက်ပြီး မလိမ်ညာနိုင်တော့ဘူး။"
     ]
    ],
    [
     "Say in Burmese: He is always cheerful.",
     [
      "သူက အမြဲ ပျော်ရွှင်နေတာပဲ။"
     ]
    ],
    [
     "Say in Burmese: Tom's eyesight is deteriorating.",
     [
      "တွန်ရဲ့ အမြင်အာရုံက ဆက်တိုက် အားနည်းလာခဲ့တယ်။"
     ]
    ],
    [
     "Say the proverb: Perform a good deed, every day.",
     [
      "ကောင်းမှုတစ်ခု နေစဉ်ပြု"
     ]
    ],
    [
     "Say in Burmese: That makes me feel better.",
     [
      "အဲ့ဒီဟာက စိတ်သက်သာရာ ရလာစေတယ်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Not any more",
   "lines": [
    [
     "A",
     "မင်း အခု ဘီယာ သောက်သေးလား။",
     "min a-khu bi-ya thauk-thay-la — Do you still drink beer?"
    ],
    [
     "B",
     "မသောက် တော့ဘူး။ အရင်က ညတိုင်း သောက်လေ့ ရှိတယ်။",
     "ma-thauk daw-bu. a-yin-ga nya-dain thauk-lay shi-deh — Not any more. I used to drink every night."
    ],
    [
     "A",
     "ဘာဖြစ်လို့ ရပ်လိုက်တာလဲ။",
     "ba-hpyit-loh yat-laik-ta-leh — Why did you stop?"
    ],
    [
     "B",
     "ကိုယ်အလေးချိန်ကို စိတ်ပူလို့ပါ။ အခု မနက်တိုင်း လမ်းလျှောက်လေ့ ရှိတယ်။",
     "ko-a-lay-chein-go seit-pu-loh-ba. a-khu ma-net-tain lan-shauk-lay shi-deh — Because I was worried about my weight. Now I usually walk every morning."
    ],
    [
     "A",
     "နေကောင်းလာလား။",
     "nay-kaung-la-la — Are you getting healthier?"
    ],
    [
     "B",
     "ဟုတ်တယ်။ အဲ့ဒီဟာက စိတ်သက်သာရာ ရလာစေတယ်။",
     "hout-teh. eh-di-ha-ga seit-thet-tha-ya ya-la-zay-deh — Yes. That makes me feel better."
    ],
    [
     "A",
     "ငါလည်း လမ်းလျှောက်ချင်တယ်။ နက်ဖြန် အတူ သွားကြစို့။",
     "nga-leh lan-shauk-chin-deh. net-hpyan a-tu thwa-kya-zoh — I want to walk too. Let's go together tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What did B use to do every night?",
     "a": [
      "Drink beer"
     ]
    },
    {
     "q": "Why did B stop?",
     "a": [
      "Worried about weight",
      "because of their weight"
     ]
    },
    {
     "q": "What does B usually do now every morning?",
     "a": [
      "Walk",
      "goes for a walk"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ခံရ: things done to you",
  "goal": "Describe events that happen to someone with -ခံရ and recognise impersonal written statements.",
  "can": [
   "Say something was done to someone with V + ခံရ",
   "Recognise object-first impersonal sentences with no agent",
   "Use … ဟု သိကြ (is known as)"
  ],
  "words": [
   [
    "ခံရ",
    "undergo, suffer (after a verb: be done to)",
    "v",
    "khan ya"
   ],
   [
    "မီးရှို့",
    "set fire to",
    "v",
    "mi shoh"
   ],
   [
    "ရွေးချယ်",
    "choose, elect",
    "v",
    "ywei-chei"
   ],
   [
    "အကျဉ်းကျ",
    "be imprisoned",
    "v",
    "a-kyin kya"
   ],
   [
    "အလုပ်ထုတ်",
    "dismiss, sack",
    "v",
    "a-louk htout"
   ],
   [
    "အချဥ်ဖမ်း",
    "rip off, cheat",
    "v",
    "a-chin hpan"
   ],
   [
    "တည်ဆောက်",
    "build",
    "v",
    "ti-hsauk"
   ],
   [
    "အကောင်အထည်ဖော်",
    "put into effect, establish",
    "v",
    "a-kaung-a-hteh hpaw"
   ],
   [
    "ထင်ကြေးပေး",
    "speculate",
    "v",
    "htin-gyay pay"
   ],
   [
    "ယုံကြည်",
    "believe",
    "v",
    "youn-kyi"
   ],
   [
    "နံရံ",
    "wall",
    "n",
    "nan-yan"
   ],
   [
    "လူငယ်",
    "young people, youth",
    "n",
    "lu-ngeh"
   ]
  ],
  "grammar": {
   "title": "Undergoing actions: -ခံရ and impersonal statements",
   "summary": "Burmese has no passive voice; instead the verb **ခံရ** (undergo) follows the action: မီးရှို့ခံခဲ့ရသည် (was set alight).",
   "body": [
    "Burmese has no grammatical passive (WALS: passive absent). To say something was done to someone, put the verb **ခံ** (undergo) plus **ရ** after the action. In speech: ငါတို့ တော့ အချဥ်ဖမ်း **ခံ ရ**ပြီလို့ တော့ ငါ ထင် တယ် (I think we got ripped off).",
    "Tense and aspect markers can sit between **ခံ** and **ရ**: အကျဉ်းထောင်သည် … မီးရှို့**ခံခဲ့ရ**သည် (the prison was set alight). The same pattern appears in အကျဉ်းကျ**ခံခဲ့ရ**သည် (was imprisoned).",
    "Because the construction means 'suffer, undergo', it often describes something unwelcome, as in the examples above. It can be stacked: ရွေးချယ်**ခံရ**ရန် အတွက် ထင်ကြေးပေးခြင်း **ခံရ**ပါသည် (he is speculated to run to be elected).",
    "Often Burmese simply drops the agent and puts the object first with **ကို** (WALS: pronouns and subjects are optional): ပီကွက်ဂျူနီယာ**ကို** … အလုပ်ထုတ်ပစ်ခဲ့သည် (Piquet Jr. was sacked). For 'is known as', use **… ဟု သိကြ**: … ခြစ်ရာများကို နံရံဆေးရေးပန်ချီ**ဟု သိကြ**ပါသည်."
   ],
   "ex": [
    [
     "ငါတို့ တော့ အချဥ်ဖမ်း ခံ ရပြီလို့ တော့ ငါ ထင် တယ်။",
     "nga-doh daw a-chin-hpan khan ya-byi-loh daw nga htin deh — I think that we got ripped off."
    ],
    [
     "အီရတ်ရှိ အဘူ ဂရိုဘ် အကျဉ်းထောင်သည် အဓိကရုဏ်းအတွင်း မီးရှို့ခံခဲ့ရသည်။",
     "i-yat-shi a-bu ga-yo a-kyin-daung-thi a-di-ka-youn-a-twin mi-shoh-khan-gɛ-ya-thi — Iraq's Abu Ghraib prison has been set alight during a riot."
    ],
    [
     "ထို့အပြင် ထိပ်တန်း တရားသူကြီး အီဗန်ဂျီလော့စ် ကလောက်စစ်သည် လာဘ်စားပြီး အကျင့်ပျက်သော အပြုအမူကြောင့် အကျဉ်းကျခံခဲ့ရသည်။",
     "htoh-a-pyin htei-dan ta-ya-thu-gyi i-ban-ji-lawt ka-lauk-sit-thi lat-sa-pyi a-kyint-pyet-thaw a-pyu-a-mu-gyaung a-kyin-kya-khan-gɛ-ya-thi — Moreover, top judge Evangelos Kalousis is imprisoned as he was found guilty of corruption and degenerate behaviour."
    ],
    [
     "သူသည် ၂၀၁၆ ခုနှစ်တွင် သမ္မတအဖြစ် ရွေးချယ်ခံရရန် အတွက် ထင်ကြေးပေးခြင်း ခံရပါသည်။",
     "thu-thi 2016 khu-hnit-dwin thamma-da-a-hpyit ywei-chei-khan-ya-yan a-twet htin-gyay-pay-gyin khan-ya-ba-thi — He is speculated to make a run for president in 2016."
    ],
    [
     "ပီကွက်ဂျူနီယာကို ၂၀၀၉ ခုနှစ် ဂရင်းပရင့်ခ် ပြိုင်ပွဲနောက်ပိုင်းတွင် အလုပ်ထုတ်ပစ်ခဲ့သည်။",
     "pi-kwet-ju-ni-ya-go 2009 khu-hnit ga-yin-pa-yin pyain-bweh-nauk-pain-dwin a-louk-htout-pyit-khɛ-thi — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "အလိုမရှိသော နံရံဆေးရေးပန်ချီများ သို့မဟုတ် ခြစ်ရာများကို နံရံဆေးရေးပန်ချီဟု သိကြပါသည်။",
     "a-lo-ma-shi-thaw nan-yan-hsay-yay-ba-gyi-mya thoh-ma-hout chit-ya-mya-go nan-yan-hsay-yay-ba-gyi-hu thi-kya-ba-thi — Unwanted murals or scribble is known as graffiti."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: I think that we got ripped off.",
     [
      "ငါတို့ တော့ အချဥ်ဖမ်း ခံ ရပြီလို့ တော့ ငါ ထင် တယ်။"
     ]
    ],
    [
     "Say in written Burmese: Iraq's Abu Ghraib prison has been set alight during a riot.",
     [
      "အီရတ်ရှိ အဘူ ဂရိုဘ် အကျဉ်းထောင်သည် အဓိကရုဏ်းအတွင်း မီးရှို့ခံခဲ့ရသည်။"
     ]
    ],
    [
     "Say in written Burmese: Unwanted murals or scribble is known as graffiti.",
     [
      "အလိုမရှိသော နံရံဆေးရေးပန်ချီများ သို့မဟုတ် ခြစ်ရာများကို နံရံဆေးရေးပန်ချီဟု သိကြပါသည်။"
     ]
    ],
    [
     "Say in written Burmese, with no agent: An inquiry was established to investigate.",
     [
      "စုံစမ်းစစ်ဆေးမှုကို ပြုလုပ်ရန်အတွက် စုံစမ်းရေးအစီအစဉ်ကို အကောင်အထည်ဖော်ခဲ့သည်။"
     ]
    ],
    [
     "Say in written Burmese, object first: Wagonways were built in England as early as the 16th century.",
     [
      "အင်္ဂလန်တွင် ကုန်တွဲသွားလမ်းများကို ၁၆ ရာစုအစောပိုင်း၌ တည်ဆောက်ခဲ့ပါသည်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ripped off at the hotel",
   "lines": [
    [
     "A",
     "ဒီ ဟိုတယ် အခန်းခ ဘယ်လောက်လဲ။",
     "di ho-teh a-khan-ga beh-lauk-leh — How much is the room at this hotel?"
    ],
    [
     "B",
     "တစ်ည ကို အရမ်း စျေးကြီးတယ်။",
     "ta-nya go a-yan zay-kyi-deh — It's very expensive per night."
    ],
    [
     "A",
     "ငါတို့ တော့ အချဥ်ဖမ်း ခံ ရပြီလို့ တော့ ငါ ထင် တယ်။",
     "nga-doh daw a-chin-hpan khan ya-byi-loh daw nga htin deh — I think that we got ripped off."
    ],
    [
     "B",
     "ဟုတ်တယ်။ ပြီးတော့ ငါ့ နိုင်ငံကူးလက်မှတ် ပျောက်သွားတယ်။",
     "hout-teh. pyi-daw nga nain-ngan-ku-let-hmat pyauk-thwa-deh — Yes. And I lost my passport!"
    ],
    [
     "A",
     "ရဲ ကို ပြောပြီးပြီလား။",
     "yeh go pyaw-pyi-byi-la — Have you told the police yet?"
    ],
    [
     "B",
     "ပြောပြီးပြီ။ စုံစမ်းနေတုန်းပါ တဲ့။",
     "pyaw-pyi-byi. soun-san-nay-doun-ba deh — Yes. They say they're still investigating."
    ],
    [
     "A",
     "မင်းအတွက် စိတ်မကောင်းပါဘူး။",
     "min-a-twet seit-ma-kaung-ba-bu — I'm sorry for you."
    ]
   ],
   "qs": [
    {
     "q": "What does A think happened at the hotel?",
     "a": [
      "They were ripped off",
      "they got cheated"
     ]
    },
    {
     "q": "What did B lose?",
     "a": [
      "A passport",
      "the passport"
     ]
    },
    {
     "q": "What did the police say?",
     "a": [
      "They are still investigating",
      "still investigating"
     ]
    }
   ]
  },
  "text": {
   "title": "Graffiti: art or damage?",
   "kind": "Article",
   "paras": [
    [
     "အလိုမရှိသော နံရံဆေးရေးပန်ချီများ သို့မဟုတ် ခြစ်ရာများကို နံရံဆေးရေးပန်ချီဟု သိကြပါသည်။ မြို့ကြီးများတွင် ၎င်းတို့ကို နံရံများပေါ်တွင် တွေ့ရသည်။",
     "a-lo-ma-shi-thaw nan-yan-hsay-yay-ba-gyi-mya thoh-ma-hout chit-ya-mya-go nan-yan-hsay-yay-ba-gyi-hu thi-kya-ba-thi. myo-gyi-mya-dwin la-gaung-doh-go nan-yan-mya-bɔ-dwin tway-ya-thi — Unwanted murals or scribble is known as graffiti. In big cities it is found on walls."
    ],
    [
     "ခေတ်သစ် ဖြစ်စဉ်နှင့် အလှမ်းကွာသော်လည်း မှုတ်ဆေးကို သုံး၍ အများပြည်သူနှင့် ပုဂ္ဂလိက အဆောက်အအုံကို လက်သရမ်းဖျက်ဆီးသော လူငယ်များနှင့် လူအများစုက ဆက်စပ်ပါသည်။",
     "khit-thit hpyit-sin-hnint a-hlan-kwa-thaw-leh hmout-hsay-go thoun-ywe a-mya-pyi-thu-hnint pouk-ga-li-ka a-hsauk-a-oun-go let-tha-yan-hpyet-hsi-thaw lu-ngeh-mya-hnint lu-a-mya-zu-ga hset-sat-pa-thi — While it's far from a modern phenomenon, most people probably associate it with youth vandalizing public and private property using spray paint."
    ],
    [
     "အချို့ မြို့များတွင် နံရံဆေးရေးပန်ချီ ရေးသူများသည် ဖမ်းဆီး ခံရနိုင်သည်။ သို့သော် အချို့သူများက ၎င်းကို အနုပညာ ဟု ယုံကြည်ကြသည်။",
     "a-choh myo-mya-dwin nan-yan-hsay-yay-ba-gyi yay-thu-mya-thi hpan-hsi khan-ya-nain-thi. thoh-thaw a-choh-thu-mya-ga la-gaung-go a-nu-pyin-nya hu youn-kyi-kya-thi — In some cities graffiti writers can be arrested. However, some people believe it is art."
    ]
   ],
   "qs": [
    {
     "q": "What is graffiti, according to the article?",
     "a": [
      "Unwanted murals or scribble",
      "unwanted wall paintings or scratches"
     ]
    },
    {
     "q": "Who do most people associate graffiti with?",
     "a": [
      "Young people with spray paint",
      "youth vandalizing property"
     ]
    },
    {
     "q": "What can happen to graffiti writers in some cities?",
     "a": [
      "They can be arrested",
      "arrested"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "-ပုံပဲ၊ -သလိုပဲ၊ -ဟန်တူ: judging from appearances",
  "goal": "Draw conclusions from what you see and hear, in speech and in formal writing.",
  "can": [
   "Say someone looks a certain way with -ပုံပဲ and -သလိုပဲ",
   "Say something seems to be so with -ပုံရတယ်",
   "Recognise formal -ဟန်တူပါသည် (it is likely)"
  ],
  "words": [
   [
    "ပျင်း",
    "be bored",
    "v",
    "pyin"
   ],
   [
    "ပုံပဲ",
    "looks like (judging from appearance)",
    "particle",
    "poun beh"
   ],
   [
    "ပုံရ",
    "seem",
    "v",
    "poun ya"
   ],
   [
    "သလိုပဲ",
    "as if, seems",
    "particle",
    "tha-lo beh"
   ],
   [
    "ဟန်တူ",
    "be likely, seem (formal)",
    "v",
    "han tu"
   ],
   [
    "အတော်",
    "quite, fairly",
    "adv",
    "a-taw"
   ],
   [
    "တကယ်တမ်း",
    "actually, in reality",
    "adv",
    "ta-geh-dan"
   ],
   [
    "နည်းလမ်း",
    "way, method",
    "n",
    "ne-lan"
   ],
   [
    "သင်္ကေတ",
    "symbol, notation",
    "n",
    "thin-ke-ta"
   ],
   [
    "အဓိပ္ပါယ်ရှိ",
    "make sense",
    "v",
    "a-deik-peh shi"
   ]
  ],
  "grammar": {
   "title": "Deduction from appearance and evidence",
   "summary": "End a statement with **-ပုံပဲ** to say it looks that way: တွမ်ဟာ အတော်စိုးရိမ်နေပုံပဲ (Tom looks quite worried).",
   "body": [
    "**-ပုံပဲ** (literally 'it is the appearance') turns what you observe into a conclusion: တွမ်ဟာ အတော်စိုးရိမ်နေ**ပုံပဲ** (Tom looked a bit worried). Before a noun-like **ပုံ** you can add **-တဲ့**: ပျင်းနေ**တဲ့ပုံပဲ**နော် (you look bored).",
    "**-သလိုပဲ** means 'it is as if': ထောမ်က နည်းနည်း ဖျားနေ **သလိုပဲ** (Tom looks a bit sick). It also works with a negative verb, because the negative frame stays inside: ထောမ်က သိပ်ပြီး **မ**ပျော်ရွှင် **သလိုပဲ** (Tom doesn't seem to be having fun).",
    "**-ပုံရ** (seem) is used for conclusions from reasoning rather than sight: … နည်းလမ်းတစ်ခု ဖြစ်**ပုံရ**တယ် (it seems to be a way of tricking people).",
    "In formal writing, **-ဟန်တူပါသည်** marks a likely conclusion, often after **ထို့ကြောင့်** (therefore): ထို့ကြောင့် သင်္ကေတကို … ထည့်ပေးလိုက်ခြင်းဖြစ်**ဟန်တူ**ပါသည် (so it is likely that the notation was added simply as a label)."
   ],
   "ex": [
    [
     "တွမ်ဟာ အတော်စိုးရိမ်နေပုံပဲ",
     "tom-ha a-taw-soh-yein-nay-poun-beh — Tom looked a bit worried."
    ],
    [
     "ထောမ်က နည်းနည်း ဖျားနေ သလိုပဲ။",
     "tom-ga ne-ne hpya-nay tha-lo-beh — Tom looks a bit sick."
    ],
    [
     "ပျင်းနေတဲ့ပုံပဲနော်။",
     "pyin-nay-deh-poun-beh-naw — You look bored."
    ],
    [
     "ထောမ်က သိပ်ပြီး မပျော်ရွှင် သလိုပဲ။",
     "tom-ga theik-pyi ma-pyaw-shwin tha-lo-beh — Tom doesn't seem to be having fun."
    ],
    [
     "ဒါကတကယ်တမ်းကျတော့ လူတွေကို သူတို့ပိုပေးဆပ်ဖို့ လိုအပ်တယ်လို့ ယုံကြည်စေတဲ့ နည်းလမ်းတစ်ခု ဖြစ်ပုံရတယ်။",
     "da-ga-ta-geh-dan-kya-daw lu-dway-go thu-doh-po-pay-hsat-hpoh lo-at-teh-loh youn-kyi-zay-deh ne-lan-ta-khu hpyit-poun-ya-deh — It seems actually to be more a way of tricking people into believing they have to pay more."
    ],
    [
     "ထို့ကြောင့် သင်္ကေတကို တံဆိပ်အဖြစ် ဒီအတိုင်း ထည့်ပေးလိုက်ခြင်းဖြစ်ဟန်တူပါသည်။",
     "htoh-gyaung thin-ke-ta-go da-zeik-a-hpyit di-a-tain hteh-pay-laik-chin-hpyit-han-tu-ba-thi — So, it is likely that the notation was added simply as a label."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: Tom looks a bit sick.",
     [
      "ထောမ်က နည်းနည်း ဖျားနေ သလိုပဲ။"
     ]
    ],
    [
     "Say in Burmese, using -ပုံပဲ: You look bored.",
     [
      "ပျင်းနေတဲ့ပုံပဲနော်။"
     ]
    ],
    [
     "Say in Burmese: Tom doesn't seem to be having fun.",
     [
      "ထောမ်က သိပ်ပြီး မပျော်ရွှင် သလိုပဲ။"
     ]
    ],
    [
     "Say in Burmese, using -ပုံပဲ: Tom looked a bit worried.",
     [
      "တွမ်ဟာ အတော်စိုးရိမ်နေပုံပဲ"
     ]
    ],
    [
     "Say in Burmese: This seems sensible, because the Earth doesn't feel as if it's moving, does it?",
     [
      "အဲဒါကရွေ့နေတယ်လို့ ကမ္ဘာကြီးပေါ်ကနေ မခံစားရတာကြောင့် ဒါက အဓိပ္ပါယ်ရှိသလိုလိုပါပဲ၊ ဟုတ်တယ်မလား။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "You look worried",
   "lines": [
    [
     "A",
     "ထောမ်က နည်းနည်း ဖျားနေ သလိုပဲ။",
     "tom-ga ne-ne hpya-nay tha-lo-beh — Tom looks a bit sick."
    ],
    [
     "B",
     "ဟုတ်တယ်။ မနေ့ညက မအိပ်ရဘူး ထင်တယ်။",
     "hout-teh. ma-nay-nya-ga ma-eik-ya-bu htin-deh — Yes. I think he didn't get any sleep last night."
    ],
    [
     "A",
     "အလုပ် အရမ်း များနေပုံရတယ်။",
     "a-louk a-yan mya-nay-poun-ya-deh — He seems to have a lot of work."
    ],
    [
     "B",
     "မင်းကော။ ပျင်းနေတဲ့ပုံပဲနော်။",
     "min-gaw. pyin-nay-deh-poun-beh-naw — And you? You look bored."
    ],
    [
     "A",
     "မပျင်းပါဘူး။ နည်းနည်း စိုးရိမ်နေလို့ပါ။",
     "ma-pyin-ba-bu. ne-ne soh-yein-nay-loh-ba — I'm not bored. I'm just a bit worried."
    ],
    [
     "B",
     "ဘာကို စိုးရိမ်နေတာလဲ။",
     "ba-go soh-yein-nay-da-leh — What are you worried about?"
    ],
    [
     "A",
     "နက်ဖြန် ခရီးထွက်ရမှာ။ မိုး ရွာမယ့်ပုံပဲ။",
     "net-hpyan kha-yi-htwet-ya-hma. mo ywa-meh-poun-beh — I have to travel tomorrow. It looks like it will rain."
    ]
   ],
   "qs": [
    {
     "q": "How does Tom look?",
     "a": [
      "A bit sick",
      "ill"
     ]
    },
    {
     "q": "Why does B think Tom looks that way?",
     "a": [
      "He didn't sleep last night",
      "no sleep"
     ]
    },
    {
     "q": "Why is A worried?",
     "a": [
      "It looks like it will rain before the trip",
      "rain tomorrow"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe two people you saw today and what you guess about them from how they looked. Say what they seemed to feel and why you think so.",
   "sub": "Uses -ပုံပဲ, -သလိုပဲ and -ပုံရတယ, each with a reason.",
   "use": [
    "ပုံပဲ",
    "ပုံရ",
    "သလိုပဲ"
   ],
   "model": [
    "တွမ်ဟာ အတော်စိုးရိမ်နေပုံပဲ။ မနေ့ညက မအိပ်ရဘူး ထင်တယ်။ အလုပ် အရမ်း များနေပုံရတယ်။ မယ်ရီ ကတော့ သိပ်ပြီး မပျော်ရွှင် သလိုပဲ။ ကျွန်တော် သူတို့ကို ကူညီချင်တယ်။",
    "The model uses three degrees of deduction and gives a reason for one of them."
   ]
  }
 }
]);
