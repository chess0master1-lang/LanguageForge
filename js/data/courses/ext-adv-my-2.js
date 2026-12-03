import { advBlock } from './_adv.js';

// Burmese B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MY_2 = advBlock('my', 32, [
 {
  "level": "A1",
  "title": "ကြိုက်တယ်: liking and disliking",
  "goal": "Say what you like and do not like, and ask Do you like it?",
  "can": [
   "Say ကြိုက်တယ် (kyaik deh, like) after the thing liked",
   "Say မကြိုက်ပါဘူး (ma kyaik ba bu, don't like) to refuse or dislike",
   "Ask ကြိုက်ရဲ့လား။ (Do you like it?)"
  ],
  "words": [
   [
    "ကြိုက်တယ်",
    "like",
    "v",
    "kyaik deh"
   ],
   [
    "မကြိုက်ဘူး",
    "don't like",
    "v",
    "ma kyaik bu"
   ],
   [
    "ငှက်ပျောသီး",
    "banana",
    "n",
    "hngakpyau:si:"
   ],
   [
    "မျောက်",
    "monkey",
    "n",
    "myauk"
   ],
   [
    "ဟင်းခတ်အမွှေးအကြိုင်",
    "spices",
    "n",
    "hin khat amwe agyaing"
   ],
   [
    "အတန်း",
    "class",
    "n",
    "a.tan:"
   ],
   [
    "သေချာပေါက်",
    "definitely",
    "adv",
    "thei cha bauk"
   ],
   [
    "နုတ်ဆက်",
    "say goodbye",
    "v",
    "nok sat"
   ],
   [
    "ပြောချင်တယ်",
    "want to say",
    "v",
    "pyaw chin deh"
   ],
   [
    "ကားရှိတယ်",
    "have a car",
    "v",
    "kar shi deh"
   ],
   [
    "ကြောင်",
    "cat",
    "n",
    "kraung"
   ],
   [
    "ကျေးဇူးပြုပြီး",
    "please",
    "phrase",
    "kyay zu pyu pyi"
   ],
   [
    "ဖြည်းဖြည်း",
    "slowly",
    "adv",
    "hprany:hprany:"
   ],
   [
    "နားမလည်ဘူး",
    "don't understand",
    "v",
    "nar ma le bu"
   ]
  ],
  "grammar": {
   "title": "Liking and disliking",
   "summary": "တွမ် ငှက်ပျောသီးကြိုက်တယ်။ means Tom loves bananas.",
   "body": [
    "**ကြိုက်တယ်** (kyaik deh) means 'like' and comes after the thing liked: **တွမ် ငှက်ပျောသီးကြိုက်တယ်။** (Tom loves bananas). When the object is marked with **ကို**, as in **ကျွန်တော် ဟင်းခတ်အမွှေးအကြိုင်တွေကို ကြိုက်တယ်။** (I like spices), the verb still comes last.",
    "To say you do not like, put **မ** before the verb and **ဘူး** after it: **ငါ ဒီ အတန်း ကို မကြိုက် ဘူး။** (I don't like this class). The polite form adds **ပါ**: **ကျွန်တော် ဟင်းခတ်အမွှေးအကြိုင်တွေကို မကြိုက်ပါဘူး။** (I don't like spices).",
    "With a plural subject the verb carries **ကြ**: **မျောက်တွေက ငှက်ပျောသီးကြိုက်ကြတယ်။** (Monkeys love bananas). The plural noun ends in **တွေ** in both examples.",
    "To ask, end with **လား**: **ကြိုက်ရဲ့လား။** (Do you like it?). For a firm guess about the future use **-မှာပဲ**: **သူမ, သေချာပေါက် ကြိုက်မှာပဲ။** (I'm sure she'll like it)."
   ],
   "ex": [
    [
     "ကျွန်တော် ဟင်းခတ်အမွှေးအကြိုင်တွေကို ကြိုက်တယ်။",
     "kyunnaw hin khat amwe agyaing dwe go kyaik deh — I like spices."
    ],
    [
     "တွမ် ငှက်ပျောသီးကြိုက်တယ်။",
     "tum hnget pyaw thee kyaik deh — Tom loves bananas."
    ],
    [
     "မျောက်တွေက ငှက်ပျောသီးကြိုက်ကြတယ်။",
     "myauk twe ga hnget pyaw thee kyaik kya deh — Monkeys love bananas."
    ],
    [
     "ကျွန်တော် ဟင်းခတ်အမွှေးအကြိုင်တွေကို မကြိုက်ပါဘူး။",
     "kyunnaw hin khat amwe agyaing dwe go ma kyaik ba bu — I don't like spices."
    ],
    [
     "ငါ ဒီ အတန်း ကို မကြိုက် ဘူး။",
     "nga di atan go ma kyaik bu — I don't like this class."
    ],
    [
     "ကြိုက်ရဲ့လား။",
     "kyaik yeh lar — Do you like it?"
    ]
   ],
   "drills": [
    [
     "Say in Burmese: Tom loves bananas.",
     [
      "တွမ် ငှက်ပျောသီးကြိုက်တယ်။"
     ]
    ],
    [
     "Say in Burmese (polite): I don't like spices.",
     [
      "ကျွန်တော် ဟင်းခတ်အမွှေးအကြိုင်တွေကို မကြိုက်ပါဘူး။"
     ]
    ],
    [
     "Say in Burmese: Monkeys love bananas.",
     [
      "မျောက်တွေက ငှက်ပျောသီးကြိုက်ကြတယ်။"
     ]
    ],
    [
     "Say in Burmese: Do you like it?",
     [
      "ကြိုက်ရဲ့လား။"
     ]
    ],
    [
     "Say in Burmese: I don't like this class.",
     [
      "ငါ ဒီ အတန်း ကို မကြိုက် ဘူး။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ကြိုက်ရဲ့လား။",
   "lines": [
    [
     "A",
     "ကြိုက်ရဲ့လား။",
     "kyaik yeh lar — Do you like it?"
    ],
    [
     "B",
     "ကျွန်တော် ဟင်းခတ်အမွှေးအကြိုင်တွေကို ကြိုက်တယ်။",
     "kyunnaw hin khat amwe agyaing dwe go kyaik deh — I like spices."
    ],
    [
     "A",
     "ငါ ဒီ အတန်း ကို မကြိုက် ဘူး။",
     "nga di atan go ma kyaik bu — I don't like this class."
    ],
    [
     "B",
     "တွမ် ငှက်ပျောသီးကြိုက်တယ်။",
     "tum hnget pyaw thee kyaik deh — Tom loves bananas."
    ],
    [
     "A",
     "မျောက်တွေက ငှက်ပျောသီးကြိုက်ကြတယ်။",
     "myauk twe ga hnget pyaw thee kyaik kya deh — Monkeys love bananas."
    ],
    [
     "B",
     "သူမ, သေချာပေါက် ကြိုက်မှာပဲ။",
     "thu ma, thei cha bauk kyaik hma beh — I'm sure she'll like it."
    ]
   ],
   "qs": [
    {
     "q": "What does B like?",
     "a": [
      "spices"
     ]
    },
    {
     "q": "Who loves bananas, besides Tom?",
     "a": [
      "monkeys"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Burmese about what you like and do not like. Say one thing you like, one thing you do not like and one thing that someone else likes. Use only the patterns from this unit.",
   "sub": "A sentence with ကြိုက်တယ်, one with မကြိုက်ပါဘူး, and one about another person or animal, each with the object before the verb.",
   "use": [
    "ကြိုက်တယ်",
    "ငှက်ပျောသီး",
    "မျောက်"
   ],
   "model": [
    "တွမ် ငှက်ပျောသီးကြိုက်တယ်။ မျောက်တွေက ငှက်ပျောသီးကြိုက်ကြတယ်။ ကျွန်တော် ဟင်းခတ်အမွှေးအကြိုင်တွေကို မကြိုက်ပါဘူး။ ငါ ဒီ အတန်း ကို မကြိုက် ဘူး။",
    "The model states a like, a shared like and two dislikes, with the verb at the end of each sentence."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and informal speech: ခင်ဗျား, သင်, မင်း and နင်",
  "goal": "Choose the right word for I and you, and add ပါ, to match how formal or informal the situation is.",
  "can": [
   "Address someone politely with ခင်ဗျား and ask နေကောင်းရဲ့လား ခင်ဗျား။",
   "Tell the neutral သင်, informal မင်း and blunt နင် apart",
   "Make a polite request with ကျေးဇူးပြုပြီး … ပေးပါ"
  ],
  "words": [
   [
    "ခင်ဗျား",
    "you (polite, said to a man)",
    "pron",
    "hkangbya:"
   ],
   [
    "သင်",
    "you (neutral, formal)",
    "pron",
    "sang"
   ],
   [
    "မင်း",
    "you (informal)",
    "pron",
    "min"
   ],
   [
    "နင်",
    "you (very informal, blunt)",
    "pron",
    "nin"
   ],
   [
    "ငါ",
    "I (informal)",
    "pron",
    "nga"
   ],
   [
    "ကျေးဇူးပြုလို့",
    "please; kindly",
    "phrase",
    "kyay zu pyu lo"
   ],
   [
    "ကူညီ",
    "help",
    "v",
    "ku-nyi"
   ],
   [
    "တံခါး",
    "door",
    "n",
    "tamhka:"
   ],
   [
    "ဖွင့်ပေး",
    "open for someone",
    "v",
    "hpwint pay"
   ],
   [
    "ဆိုလို",
    "mean",
    "v",
    "hso lo"
   ],
   [
    "လှတယ်",
    "is beautiful",
    "adj",
    "hla deh"
   ],
   [
    "ငတုံး",
    "fool; stupid person",
    "n",
    "nga tone"
   ]
  ],
  "grammar": {
   "title": "Polite and informal speech",
   "summary": "နေကောင်းရဲ့လား ခင်ဗျား။ is polite, while မင်းက လှတယ်။ and နင်က ငတုံးပဲ။ are informal.",
   "body": [
    "Burmese has several words for 'you', and the choice shows the register. In the corpus **ခင်ဗျား** is used for polite speech: **နေကောင်းရဲ့လား ခင်ဗျား။** (How are you?) and **ခင်ဗျား နာမည် ဘယ်လို ခေါ်သလဲ။** (What is your name?). **သင်** is a neutral, more formal 'you': **သင် ဘာကို ဆိုလိုတာလဲ။** (What do you mean?).",
    "Informal forms appear with **မင်း** and **နင်**: **မင်းက လှတယ်။** (You're beautiful) and **နင်က ငတုံးပဲ။** (You're stupid). **နင်** is the blunt one, used in an insult here. Learn to recognise it, not to use it with strangers.",
    "For 'I', the polite male **ကျွန်တော်** appears in **ကျွန်တော့် နာမည် တွမ်ပါ။** (My name is Tom), with the polite ending **ပါ**; the informal **ငါ** appears in **ငါ့မှာ ကားရှိတယ်။** (I have a car).",
    "Polite requests add **ကျေးဇူးပြုပြီး** (please) and **ပါ**: **ကျေးဇူးပြုပြီး ဖြည်းဖြည်း ပြောပေးပါ။** (Please speak more slowly). The longest one also ends with **ခင်ဗျား**: **ကျေးဇူးပြုလို့ ကျွန်တော့် ကို ကူညီပြီး ဒီ တံခါး ကို ဖွင့်ပေး ပါလား ခင်ဗျား။** (Please help me open this door). These notes are awaiting native-speaker review on how strongly each form is felt as polite."
   ],
   "ex": [
    [
     "နေကောင်းရဲ့လား ခင်ဗျား။",
     "nay kaung yeh lar khin mya — How are you?"
    ],
    [
     "သင် ဘာကို ဆိုလိုတာလဲ။",
     "thin ba go hso lo dar leh — What do you mean?"
    ],
    [
     "မင်းက လှတယ်။",
     "min ga hla deh — You're beautiful."
    ],
    [
     "နင်က ငတုံးပဲ။",
     "nin ga nga tone beh — You're stupid."
    ],
    [
     "ကျွန်တော့် နာမည် တွမ်ပါ။",
     "kyunnaw na meh tum ba — My name is Tom."
    ],
    [
     "ကျေးဇူးပြုလို့ ကျွန်တော့် ကို ကူညီပြီး ဒီ တံခါး ကို ဖွင့်ပေး ပါလား ခင်ဗျား။",
     "kyay zu pyu lo kyunnaw go ku nyi pyi di da kar go hpwint pay ba lar khin mya — Please help me open this door."
    ]
   ],
   "drills": [
    [
     "Say in Burmese, politely to a man: How are you?",
     [
      "နေကောင်းရဲ့လား ခင်ဗျား။"
     ]
    ],
    [
     "Say in Burmese, using the neutral သင်: What do you mean?",
     [
      "သင် ဘာကို ဆိုလိုတာလဲ။"
     ]
    ],
    [
     "Say in Burmese, informally using မင်း: You're beautiful.",
     [
      "မင်းက လှတယ်။"
     ]
    ],
    [
     "Say in Burmese, bluntly using နင်: You're stupid.",
     [
      "နင်က ငတုံးပဲ။"
     ]
    ],
    [
     "Say in Burmese, politely as a man: My name is Tom.",
     [
      "ကျွန်တော့် နာမည် တွမ်ပါ။"
     ]
    ],
    [
     "Say in Burmese, politely: Please speak more slowly.",
     [
      "ကျေးဇူးပြုပြီး ဖြည်းဖြည်း ပြောပေးပါ။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting politely",
   "lines": [
    [
     "A",
     "မင်္ဂလာပါ။ နေကောင်းလား။",
     "min ga la ba. nay kaung lar — Hi! How are you?"
    ],
    [
     "B",
     "နေကောင်းရဲ့လား ခင်ဗျား။",
     "nay kaung yeh lar khin mya — How are you?"
    ],
    [
     "A",
     "ခင်ဗျား နာမည် ဘယ်လို ခေါ်သလဲ။",
     "khin mya na meh beh lo khaw tha leh — What is your name?"
    ],
    [
     "B",
     "ကျွန်တော့် နာမည် တွမ်ပါ။",
     "kyunnaw na meh tum ba — My name is Tom."
    ],
    [
     "A",
     "ကျေးဇူးပြုပြီး ဖြည်းဖြည်း ပြောပေးပါ။",
     "kyay zu pyu pyi pyay pyay pyaw pay ba — Please speak more slowly."
    ],
    [
     "B",
     "ဟုတ်ကဲ့။",
     "hok keh — Yes."
    ]
   ],
   "qs": [
    {
     "q": "What is B's name?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does A ask B to do?",
     "a": [
      "speak more slowly"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older stranger at a conference and ask what their name is.",
    "criteria": [
     "Uses the polite pronoun ခင်ဗျား",
     "Does not use မင်း or နင်"
    ],
    "model": [
     "ခင်ဗျား နာမည် ဘယ်လို ခေါ်သလဲ။",
     "What is your name?"
    ],
    "evidence": [
     "ခင်ဗျား နာမည် ဘယ်လို ခေါ်သလဲ။",
     "What is your name?"
    ]
   },
   {
    "prompt": "You politely ask a stranger to speak more slowly because you do not follow.",
    "criteria": [
     "Uses the polite opener ကျေးဇူးပြုပြီး",
     "Ends with the polite particle ပါ"
    ],
    "model": [
     "ကျေးဇူးပြုပြီး ဖြည်းဖြည်း ပြောပေးပါ။",
     "Please speak more slowly."
    ],
    "evidence": [
     "ကျေးဇူးပြုပြီး ဖြည်းဖြည်း ပြောပေးပါ။",
     "Please speak more slowly."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "လိုအပ်သည်: stating requirements in formal writing",
  "goal": "State requirements, conditions and procedures in formal written Burmese with လိုအပ်သည်, လိုအပ်ပါမည် and -ရမည်.",
  "can": [
   "Say what is required with … ရန် လိုအပ်သည် and … လိုအပ်ပါမည်",
   "Say what must be done with -ရမည်, -ရပါမည်",
   "Describe a procedure or a difference in requirements with လုပ်ငန်းစဉ် and လိုအပ်ချက်များ"
  ],
  "words": [
   [
    "လိုအပ်သည်",
    "is required; is needed",
    "v",
    "lo aut thi"
   ],
   [
    "လိုအပ်ပါမည်",
    "will be required (polite)",
    "v",
    "lo aut pa ma"
   ],
   [
    "ရန်ပုံငွေ",
    "funds",
    "n",
    "ranpumngwe"
   ],
   [
    "အထောက်အထား",
    "evidence; proof",
    "n",
    "a htaut a htar"
   ],
   [
    "လုပ်ငန်းစဉ်",
    "procedure; process",
    "n",
    "lote ngan sin"
   ],
   [
    "လိုအပ်ချက်",
    "requirement",
    "n",
    "lo aut chet"
   ],
   [
    "ဗီဇာ",
    "visa",
    "n",
    "bija"
   ],
   [
    "ဒေသခံအာဏာပိုင်",
    "local authorities",
    "n",
    "day tha khan ah nar paing"
   ],
   [
    "ကွဲပြား",
    "differ; vary",
    "v",
    "pra:"
   ],
   [
    "အနည်းဆုံး",
    "at least",
    "adv",
    "hcum:"
   ],
   [
    "ထောက်ပံ့",
    "support; fund",
    "v",
    "htaukpam."
   ],
   [
    "ပိတ်ရမည်",
    "must be switched off",
    "v",
    "pate ya ma"
   ],
   [
    "ဖုံး",
    "cover",
    "v",
    "hpum:"
   ]
  ],
  "grammar": {
   "title": "Requirements in formal writing",
   "summary": "ဘောင်းဘီများဝတ်ရန် လိုအပ်သည်။ means that wearing trousers is required.",
   "body": [
    "Formal rules are stated with a verb phrase ending in **ရန်** and the verb **လိုအပ်သည်** ('is required'): **တူညီသော လမ်းကြောင်းတစ်လျှောက် ယောက်ျားများသည် ဒူးကို ဖုံးသော ဘောင်းဘီများဝတ်ရန် လိုအပ်သည်။** (Along the same line, men are required to wear trousers covering the knees).",
    "The polite-future written form is **လိုအပ်ပါမည်**: **… သင့်ကိုယ်သင် ထောက်ပံ့ရန် ရန်ပုံငွေများ အထောက်အထားကိုလည်း လိုအပ်ပါမည်။** (… and also evidence of funds to support yourself). Compare the colloquial -ရမယ် taught earlier with the written **-ရမည်**: **ပထမဆုံး မီးအိမ် ခလုတ်ကို အရင်ပိတ်ရမည် သို့မဟုတ် ဝါယာကြိုးကို ဖြုတ်ရမည်။** (First, the switch for the light fixture needs to be turned off or the cable disconnected).",
    "A requirement can also be stated with **ရမည်ဖြစ်သည်**: **သင် အလုပ်တခုကို မှန်ကန်စွာ ပြီးမြောက်စေချင်လျှင်၊ တခါတရံ မိမိကိုယ်တိုင် လုပ်ဆောင်ရမည်ဖြစ်သည်။** (If you want something done right, sometimes you've just gotta do it yourself).",
    "To describe how procedures differ, use **လုပ်ငန်းစဉ်** and **လိုအပ်ချက်များ** with **ကွဲပြားသည်**: **ကျောင်းသားနှင့်ပတ်သက်သည့် ပြည်ဝင်ခွင့်ဗီဇာသည် … လုပ်ငန်းစဉ် နှင့် လိုအပ်ချက်များ ကွဲပြားသည်။** (Student visas generally have different requirements and application procedures)."
   ],
   "ex": [
    [
     "တူညီသော လမ်းကြောင်းတစ်လျှောက် ယောက်ျားများသည် ဒူးကို ဖုံးသော ဘောင်းဘီများဝတ်ရန် လိုအပ်သည်။",
     "tu nyi thaw lan kyaung ta hlyaut yauk kya mya thi du go hpone thaw baung bi mya wut yan lo aut thi — Along the same line, men are required to wear trousers covering the knees."
    ],
    [
     "နိုင်ငံအများစုတွင် သင်လေ့လာလိုသည့် တက္ကသိုလ်မှ ကမ်းလှမ်းချက်စာစောင်နှင့် သင့်သင်ရိုး၏ အနည်းဆုံး ပထမနှစ်အတွက် သင့်ကိုယ်သင် ထောက်ပံ့ရန် ရန်ပုံငွေများ အထောက်အထားကိုလည်း လိုအပ်ပါမည်။",
     "nai ngan a mya zu twin thin lay la lo thi thet ka tha tho ma kan hlan chet sa saung hnint thin thin yo i a nay hsone pa tha ma hnit a twet thin go thin htaut pan yan yan pone ngwe mya a htaut a htar go lar lo aut pa ma — For most countries, you will need an offer letter from the institution you wish to study at, and also evidence of funds to support yourself for at least the first year of your course."
    ],
    [
     "ပထမဆုံး မီးအိမ် ခလုတ်ကို အရင်ပိတ်ရမည် သို့မဟုတ် ဝါယာကြိုးကို ဖြုတ်ရမည်။",
     "pa hta ma hsone mi ein kha lote go a yin pate ya ma thi tho ma hote wa yar kyo go hpyote ya ma — First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "သင် အလုပ်တခုကို မှန်ကန်စွာ ပြီးမြောက်စေချင်လျှင်၊ တခါတရံ မိမိကိုယ်တိုင် လုပ်ဆောင်ရမည်ဖြစ်သည်။",
     "thin a lote ta khu go hman kan zwar pyi myauk say chin hlyin ta kha ta yan mi mi go taing lote hsaung ya ma phyit thi — If you want something done right, sometimes you've just gotta do it yourself."
    ],
    [
     "ကျောင်းသားနှင့်ပတ်သက်သည့် ပြည်ဝင်ခွင့်ဗီဇာသည် အလည်အပတ် သို့မဟုတ် စီးပွားရေး နှင့်သက်ဆိုင်သည့် ပြည်ဝင်ခွင့်များနှင့် ပတ်သက်၍ လျှောက်ရသည့် လုပ်ငန်းစဉ် နှင့် လိုအပ်ချက်များ ကွဲပြားသည်။",
     "kyaung tha hnint pat thet thi pyi win khwint bi za thi a le a pat tho ma hote si pwar yay hnint thet hsaing thi pyi win khwint mya hnint pat thet hlyauk ya thi lote ngan sin hnint lo aut chet mya kwe pyar thi — Student visas generally have different requirements and application procedures from normal tourist or business visas."
    ]
   ],
   "drills": [
    [
     "Say in Burmese: Along the same line, men are required to wear trousers covering the knees.",
     [
      "တူညီသော လမ်းကြောင်းတစ်လျှောက် ယောက်ျားများသည် ဒူးကို ဖုံးသော ဘောင်းဘီများဝတ်ရန် လိုအပ်သည်။"
     ]
    ],
    [
     "Say in Burmese: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "ပထမဆုံး မီးအိမ် ခလုတ်ကို အရင်ပိတ်ရမည် သို့မဟုတ် ဝါယာကြိုးကို ဖြုတ်ရမည်။"
     ]
    ],
    [
     "Say in Burmese: If you want something done right, sometimes you've just gotta do it yourself.",
     [
      "သင် အလုပ်တခုကို မှန်ကန်စွာ ပြီးမြောက်စေချင်လျှင်၊ တခါတရံ မိမိကိုယ်တိုင် လုပ်ဆောင်ရမည်ဖြစ်သည်။"
     ]
    ],
    [
     "Say in Burmese: Student visas generally have different requirements and application procedures from normal tourist or business visas.",
     [
      "ကျောင်းသားနှင့်ပတ်သက်သည့် ပြည်ဝင်ခွင့်ဗီဇာသည် အလည်အပတ် သို့မဟုတ် စီးပွားရေး နှင့်သက်ဆိုင်သည့် ပြည်ဝင်ခွင့်များနှင့် ပတ်သက်၍ လျှောက်ရသည့် လုပ်ငန်းစဉ် နှင့် လိုအပ်ချက်များ ကွဲပြားသည်။"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ဗီဇာအကြောင်း",
   "lines": [
    [
     "A",
     "ကျောင်းသားဗီဇာအတွက် ဘာလိုအပ်ပါသလဲ။",
     "kyaung tha bi za a twet ba lo aut pa tha leh — What is needed for a student visa?"
    ],
    [
     "B",
     "ရန်ပုံငွေများ အထောက်အထားကိုလည်း လိုအပ်ပါမည်။",
     "yan pone ngwe mya a htaut a htar go lar lo aut pa ma — Evidence of funds will also be required."
    ],
    [
     "A",
     "စာရင်းသွင်းရပါမည်လား။",
     "sa yin thwin ya pa ma lar — Must I register?"
    ],
    [
     "B",
     "စာရင်းသွင်းရပါမည်။",
     "sa yin thwin ya pa ma — You must register."
    ],
    [
     "A",
     "လုပ်ငန်းစဉ် နှင့် လိုအပ်ချက်များ ကွဲပြားသည်။",
     "lote ngan sin hnint lo aut chet mya kwe pyar thi — The procedures and requirements differ."
    ],
    [
     "B",
     "သင် ဘာကို ဆိုလိုတာလဲ။",
     "thin ba go hso lo dar leh — What do you mean?"
    ]
   ],
   "qs": [
    {
     "q": "What will also be required?",
     "a": [
      "evidence of funds"
     ]
    },
    {
     "q": "What must you do, according to B?",
     "a": [
      "register"
     ]
    }
   ]
  },
  "text": {
   "title": "လိုအပ်ချက်များ",
   "kind": "Article",
   "paras": [
    [
     "တူညီသော လမ်းကြောင်းတစ်လျှောက် ယောက်ျားများသည် ဒူးကို ဖုံးသော ဘောင်းဘီများဝတ်ရန် လိုအပ်သည်။",
     "tu nyi thaw lan kyaung ta hlyaut yauk kya mya thi du go hpone thaw baung bi mya wut yan lo aut thi — Along the same line, men are required to wear trousers covering the knees."
    ],
    [
     "ပထမဆုံး မီးအိမ် ခလုတ်ကို အရင်ပိတ်ရမည် သို့မဟုတ် ဝါယာကြိုးကို ဖြုတ်ရမည်။",
     "pa hta ma hsone mi ein kha lote go a yin pate ya ma thi tho ma hote wa yar kyo go hpyote ya ma — First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "စာရင်းသွင်းခြင်းသည် ဗီဇာလုပ်ငန်းစဉ်အတွက် ထပ်တိုးလိုအပ်သည့်အရာဖြစ်ပါသည်။ အချို့နိုင်ငံများတွင်၊ သင်သည် သင်နေထိုင်နေသောနေရာတွင် လက်ရှိနေထိုင်ကြောင်းကို ဒေသခံအာဏာပိုင်များထံတွင် စာရင်းသွင်းရပါမည်။",
     "sa yin thwin chin thi bi za lote ngan sin a twet hta toe lo aut thi thi a yar phyit pa thi. a cho nai ngan mya twin, thin thi thin nay htaing nay thaw nay yar twin let shi nay htaing kyaung go day tha khan ah nar paing mya htan twin sa yin thwin ya pa ma — Registration is an additional requirement for the visa process. In some countries, you must register your presence and address where you are staying with the local authorities."
    ]
   ],
   "qs": [
    {
     "q": "What must be turned off first?",
     "a": [
      "the switch for the light fixture"
     ]
    },
    {
     "q": "Where must you register in some countries?",
     "a": [
      "with the local authorities"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal notice of four or five sentences in Burmese for visitors. Say what clothing is required, that visitors must register with the local authorities, and that evidence of funds will also be needed. Use the written endings လိုအပ်သည်, လိုအပ်ပါမည် and ရပါမည်.",
   "sub": "At least one sentence with လိုအပ်သည်, one with လိုအပ်ပါမည် and one with ရပါမည်, in formal written style.",
   "use": [
    "လိုအပ်သည်",
    "အထောက်အထား",
    "ရန်ပုံငွေ"
   ],
   "model": [
    "တူညီသော လမ်းကြောင်းတစ်လျှောက် ယောက်ျားများသည် ဒူးကို ဖုံးသော ဘောင်းဘီများဝတ်ရန် လိုအပ်သည်။ ဒေသခံအာဏာပိုင်များထံတွင် စာရင်းသွင်းရပါမည်။ ရန်ပုံငွေများ အထောက်အထားကိုလည်း လိုအပ်ပါမည်။",
    "The model states three requirements, one with each written ending: လိုအပ်သည်, ရပါမည် and လိုအပ်ပါမည်."
   ]
  }
 }
]);
