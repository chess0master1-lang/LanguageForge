import { advBlock } from './_adv.js';

// Odia B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_OR_2 = advBlock('or', 32, [
 {
  "level": "A1",
  "title": "Exclamations and short statements: କେତେ and ଅତି",
  "goal": "Exclaim with କେତେ and ଅତି and make short statements with a noun and a verb.",
  "can": [
   "Say କେତେ ସୁନ୍ଦର! and କେତେ ଚତୁର! for how …!",
   "Say ଅତି ସୁନ୍ଦର! for very",
   "Say ଫୁଲ ଫୁଟେ। and ଜଳ ହିଁ ଜୀବନ ।"
  ],
  "words": [
   [
    "ସୁନ୍ଦର",
    "beautiful, cute",
    "adj",
    "sundara"
   ],
   [
    "ଅତି",
    "very",
    "adv",
    "ati"
   ],
   [
    "ଚତୁର",
    "smart, clever",
    "adj",
    "catura"
   ],
   [
    "ଜଟିଳ",
    "complex",
    "adj",
    "jaṭila"
   ],
   [
    "ଫୁଲ",
    "flower",
    "n",
    "phula"
   ],
   [
    "ଫୁଟେ",
    "blooms",
    "v",
    "phuṭe"
   ],
   [
    "ପୋଡ଼େ",
    "burns",
    "v",
    "poḍe"
   ],
   [
    "ଜଳ",
    "water",
    "n",
    "jaḷa"
   ],
   [
    "ଜୀବନ",
    "life",
    "n",
    "jibana"
   ],
   [
    "ହିଁ",
    "only, indeed (emphasis)",
    "particle",
    "hĩ"
   ],
   [
    "ଭୟଙ୍କର",
    "terrific, terrible",
    "adj",
    "bhayaṅkara"
   ],
   [
    "ଆରେ",
    "hey, come on",
    "particle",
    "āre"
   ]
  ],
  "grammar": {
   "title": "Exclamations and short statements",
   "summary": "Put କେତେ before an adjective to exclaim: କେତେ ସୁନ୍ଦର! (kete sundara! — How cute!)",
   "body": [
    "**କେତେ** before an adjective makes an exclamation: **କେତେ ସୁନ୍ଦର!** (How cute!) and **କେତେ ଚତୁର!** (How smart!) The same frame can ask a question: **କେତେ ଜଟିଳ?** (How complex?)",
    "**ଅତି** also strengthens an adjective: **ଅତି ସୁନ୍ଦର!** (Wonderful!) There is no verb for is.",
    "A simple statement is a noun followed by a verb in -ଏ: **ଫୁଲ ଫୁଟେ।** (Flowers bloom.) and **ନିଆଁ ପୋଡ଼େ।** (Fire burns.)",
    "The particle **ହିଁ** stresses the word before it: **ଜଳ ହିଁ ଜୀବନ ।** (Water is life.)"
   ],
   "ex": [
    [
     "କେତେ ସୁନ୍ଦର!",
     "kete sundara! — How cute!"
    ],
    [
     "କେତେ ଚତୁର!",
     "kete catura! — How smart!"
    ],
    [
     "କେତେ ଜଟିଳ?",
     "kete jaṭila? — How complex?"
    ],
    [
     "ଅତି ସୁନ୍ଦର!",
     "ati sundara! — Wonderful!"
    ],
    [
     "ଫୁଲ ଫୁଟେ।",
     "phula phuṭe. — Flowers bloom."
    ],
    [
     "ନିଆଁ ପୋଡ଼େ।",
     "niāṁ poḍe. — Fire burns."
    ]
   ],
   "drills": [
    [
     "Say in Odia: How cute!",
     [
      "କେତେ ସୁନ୍ଦର!"
     ]
    ],
    [
     "Say in Odia: How smart!",
     [
      "କେତେ ଚତୁର!"
     ]
    ],
    [
     "Say in Odia: Wonderful!",
     [
      "ଅତି ସୁନ୍ଦର!"
     ]
    ],
    [
     "Say in Odia: Flowers bloom.",
     [
      "ଫୁଲ ଫୁଟେ।"
     ]
    ],
    [
     "Say in Odia: Fire burns.",
     [
      "ନିଆଁ ପୋଡ଼େ।"
     ]
    ],
    [
     "Say in Odia: Water is life.",
     [
      "ଜଳ ହିଁ ଜୀବନ ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Come and see",
   "lines": [
    [
     "A",
     "ଆରେ ଆସ!",
     "āre āsa! — Come on!"
    ],
    [
     "B",
     "ଅତି ସୁନ୍ଦର!",
     "ati sundara! — Wonderful!"
    ],
    [
     "A",
     "ଫୁଲ ଫୁଟେ।",
     "phula phuṭe. — Flowers bloom."
    ],
    [
     "B",
     "କେତେ ସୁନ୍ଦର!",
     "kete sundara! — How cute!"
    ],
    [
     "A",
     "ଜଳ ହିଁ ଜୀବନ ।",
     "jaḷa hiṁ jībana. — Water is life."
    ],
    [
     "B",
     "ସେଇଆତ!",
     "seiāta! — Exactly!"
    ]
   ],
   "qs": [
    {
     "q": "What does A say blooms?",
     "a": [
      "Flowers"
     ]
    },
    {
     "q": "What does A say is life?",
     "a": [
      "Water"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short exclamations and statements: how cute something is, how smart, that something is wonderful, that flowers bloom, that fire burns, and that water is life.",
   "sub": "କେତେ or ଅତି before adjectives, a noun plus verb in -ଏ, and ହିଁ for emphasis.",
   "use": [
    "ସୁନ୍ଦର",
    "ଫୁଟେ"
   ],
   "model": [
    "ଆରେ ଆସ! କେତେ ସୁନ୍ଦର! ଅତି ସୁନ୍ଦର! କେତେ ଚତୁର! କେତେ ଜଟିଳ? ଫୁଲ ଫୁଟେ। ନିଆଁ ପୋଡ଼େ। ଜଳ ହିଁ ଜୀବନ ।",
    "The model uses କେତେ and ଅତି with adjectives, two noun-plus-verb statements and ହିଁ for emphasis."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and formal address: ତୁମେ, ଆପଣ and polite commands",
  "goal": "Choose between informal ତୁମେ with plain commands and formal ଆପଣ with polite -ନ୍ତୁ commands.",
  "can": [
   "Call to someone informally with ହେଇ, ତୁମେ।",
   "Address someone formally with ଆପଣ and verbs in -ବେ and -ନ୍ତି",
   "Tell the plain command ଧୋଇଦିଅ from the polite ଛାଡି଼ଦିଅନ୍ତୁ"
  ],
  "words": [
   [
    "ତୁମେ",
    "you (informal)",
    "pron",
    "tume"
   ],
   [
    "ଏଠାରେ",
    "here",
    "adv",
    "eṭhāre"
   ],
   [
    "ପିଇ",
    "drinking",
    "v",
    "pii"
   ],
   [
    "ଧୋଇଦିଅ",
    "wash up (informal command)",
    "v",
    "dhoidia"
   ],
   [
    "ଛାଡି଼ଦିଅନ୍ତୁ",
    "leave it (polite command)",
    "v",
    "chāḍidiantu"
   ],
   [
    "ଦେଖାନ୍ତୁ",
    "show (polite command)",
    "v",
    "dekhāntu"
   ],
   [
    "ଲକ୍ଷଣ",
    "symptom",
    "n",
    "lakṣaṇa"
   ],
   [
    "ଚିହ୍ନନ୍ତି",
    "recognise (formal)",
    "v",
    "cihnanti"
   ],
   [
    "ରୋଗ",
    "disease",
    "n",
    "roga"
   ],
   [
    "ବିଷୟ",
    "matter, subject",
    "n",
    "biṣaya"
   ],
   [
    "ଗୁଗୁଲ୍",
    "Google",
    "n",
    "gugul"
   ],
   [
    "ହେଇ",
    "hey",
    "particle",
    "hei"
   ]
  ],
  "grammar": {
   "title": "Informal and formal address: ତୁମେ and ଆପଣ",
   "summary": "Informal: ହେଇ, ତୁମେ। (hei, tume. — Hey, you.) Formal: ଆପଣ ଏଠାରେ ପିଇ ପାରିବେ ନାହିଁ। (You can't drink here.)",
   "body": [
    "**ତୁମେ** is the informal you, as in the call **ହେଇ, ତୁମେ।** (Hey, you.) **ଆପଣ** is the polite you: **ଆପଣ ଏଠାରେ ପିଇ ପାରିବେ ନାହିଁ।** (You can't drink here.)",
    "A subject ଆପଣ takes polite verb endings such as -ବେ and -ନ୍ତି: **ଆପଣ ଲକ୍ଷଣ କୁ ଗୁଗୁଲ୍ କରି ରୋଗ ଚିହ୍ନନ୍ତି କି?** (Do you google your symptoms to reach a diagnosis?)",
    "Commands change in the same way. The plain command ends in -ଅ: **ଧୋଇଦିଅ** (Wash up). The polite command ends in -ନ୍ତୁ: **ଏ ବିଷୟ ମୋ ଉପରେ ଛାଡି଼ଦିଅନ୍ତୁ।** (Leave the matter to me.) and **ଦୟାକରି ପାସ୍ପୋର୍ଟ ଦେଖାନ୍ତୁ।** (Passport, please.)",
    "So use ତୁମେ and plain commands with people you know well, and ଆପଣ, -ନ୍ତୁ and ଦୟାକରି with strangers and in formal settings."
   ],
   "ex": [
    [
     "ହେଇ, ତୁମେ।",
     "hei, tume. — Hey, you. (informal)"
    ],
    [
     "ଆପଣ ଏଠାରେ ପିଇ ପାରିବେ ନାହିଁ।",
     "āpaṇa eṭhāre pii pāribe nāhiṁ. — You can't drink here. (formal)"
    ],
    [
     "ଧୋଇଦିଅ",
     "dhoidia — Wash up. (plain command)"
    ],
    [
     "ଏ ବିଷୟ ମୋ ଉପରେ ଛାଡି଼ଦିଅନ୍ତୁ। ମୁଁ ବୁଝିଦେବି।",
     "e biṣaya mo upare chāḍidiantu. mum̐ bujhideebi. — Leave the matter to me. I'll see to it. (polite command)"
    ],
    [
     "ଦୟାକରି ପାସ୍ପୋର୍ଟ ଦେଖାନ୍ତୁ।",
     "dayākari pāspōrṭa dekhāntu. — Passport, please. (polite)"
    ],
    [
     "ଆପଣ ଲକ୍ଷଣ କୁ ଗୁଗୁଲ୍ କରି ରୋଗ ଚିହ୍ନନ୍ତି କି?",
     "āpaṇa lakṣaṇa ku gugul kari roga cihnanti ki? — Do you google your symptoms to reach a diagnosis? (formal)"
    ]
   ],
   "drills": [
    [
     "Call out informally: Hey, you.",
     [
      "ହେଇ, ତୁମେ।"
     ]
    ],
    [
     "Say formally: You can't drink here.",
     [
      "ଆପଣ ଏଠାରେ ପିଇ ପାରିବେ ନାହିଁ।"
     ]
    ],
    [
     "Give a plain command to a friend: Wash up.",
     [
      "ଧୋଇଦିଅ"
     ]
    ],
    [
     "Give a polite command to a stranger: Leave the matter to me. I'll see to it.",
     [
      "ଏ ବିଷୟ ମୋ ଉପରେ ଛାଡି଼ଦିଅନ୍ତୁ। ମୁଁ ବୁଝିଦେବି।"
     ]
    ],
    [
     "Ask politely at the border: Passport, please.",
     [
      "ଦୟାକରି ପାସ୍ପୋର୍ଟ ଦେଖାନ୍ତୁ।"
     ]
    ],
    [
     "Ask formally: Do you google your symptoms to reach a diagnosis?",
     [
      "ଆପଣ ଲକ୍ଷଣ କୁ ଗୁଗୁଲ୍ କରି ରୋଗ ଚିହ୍ନନ୍ତି କି?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the border",
   "lines": [
    [
     "A",
     "ଦୟାକରି ପାସ୍ପୋର୍ଟ ଦେଖାନ୍ତୁ।",
     "dayākari pāspōrṭa dekhāntu. — Passport, please."
    ],
    [
     "B",
     "ହଁ!",
     "hām̐! — Yes!"
    ],
    [
     "A",
     "ଆପଣ ଏଠାରେ ପିଇ ପାରିବେ ନାହିଁ।",
     "āpaṇa eṭhāre pii pāribe nāhiṁ. — You can't drink here."
    ],
    [
     "B",
     "ଠିକ୍ଅଛି!",
     "ṭhik achi! — Fine!"
    ],
    [
     "A",
     "ଧନ୍ୟବାଦ!",
     "dhanyabāda! — Thanks!"
    ],
    [
     "B",
     "ଅନେକ ଧନ୍ୟବାଦ।",
     "aneka dhanyabāda. — Many thanks."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask to see?",
     "a": [
      "The passport"
     ]
    },
    {
     "q": "What can B not do here?",
     "a": [
      "Drink"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At a border check you politely ask a traveller to show his passport.",
    "criteria": [
     "Uses ଦୟାକରି",
     "Uses the polite command ending -ନ୍ତୁ",
     "Asks for the passport"
    ],
    "model": [
     "ଦୟାକରି ପାସ୍ପୋର୍ଟ ଦେଖାନ୍ତୁ।",
     "Passport, please. (polite)"
    ],
    "evidence": [
     "ଦୟାକରି ପାସ୍ପୋର୍ଟ ଦେଖାନ୍ତୁ।",
     "Passport, please. (polite)"
    ]
   },
   {
    "prompt": "You tell your younger brother to wash up using the plain command.",
    "criteria": [
     "Uses the plain command ending -ଅ",
     "Does not use -ନ୍ତୁ",
     "Tells him to wash up"
    ],
    "model": [
     "ଧୋଇଦିଅ",
     "Wash up. (plain command)"
    ],
    "evidence": [
     "ଧୋଇଦିଅ",
     "Wash up. (plain command)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: respectful verb endings -ଲେ and plain -ଲା",
  "goal": "Tell the respectful ending -ଲେ from the plain -ଲା and the first-person -ଲି when talking about people.",
  "can": [
   "Say ମୁଁ ହସିଲି for I and ମାଇକ୍ ହସିଲେ for a respected third person",
   "Use -ଲେ in a report such as ସେ ଓସାକାରେ ମୃତ୍ୟୁବରଣ କଲେ",
   "Recognise the plain -ଲା in ସେ କହିଲା ଯେ …"
  ],
  "words": [
   [
    "ହସିଲି",
    "I laughed",
    "v",
    "hasili"
   ],
   [
    "ହସିଲେ",
    "smiled (respectful)",
    "v",
    "hasile"
   ],
   [
    "ମୃତ୍ୟୁବରଣ",
    "death, dying",
    "n",
    "mṛtyubaraṇa"
   ],
   [
    "ଓସାକାରେ",
    "in Osaka",
    "n",
    "osākāre"
   ],
   [
    "କଲେ",
    "did (respectful)",
    "v",
    "kale"
   ],
   [
    "ହୋଇନଥିଲା",
    "was not",
    "v",
    "hoinathilā"
   ],
   [
    "ଶିକ୍ଷା",
    "study, education",
    "n",
    "śikṣā"
   ],
   [
    "କରିନାହିଁ",
    "has not done",
    "v",
    "karināhiṁ"
   ],
   [
    "ମାଇକ୍",
    "Mike",
    "n",
    "māik"
   ],
   [
    "ଆଲିସ୍",
    "Alice",
    "n",
    "ālis"
   ]
  ],
  "grammar": {
   "title": "Formal register: respectful -ଲେ and plain -ଲା",
   "summary": "The past ending shows the speaker's respect: ମୁଁ ହସିଲି। (I laughed.) but ମାଇକ୍ ହସିଲେ। (Mike smiled.)",
   "body": [
    "The first person ends in -ଲି: **ମୁଁ ହସିଲି।** (I laughed.) For a third person the corpus gives the respectful ending -ଲେ: **ମାଇକ୍ ହସିଲେ।** (Mike smiled.) and **ଆଲିସ୍ ହସିଲେ।** (Alice smiled.)",
    "The same ending appears in news-style reports of a respected person: **ମଙ୍ଗଳବାର ଦିନ ସେ ଓସାକାରେ ମୃତ୍ୟୁବରଣ କଲେ।** (He died in Osaka on Tuesday.)",
    "The plain third-person ending is -ଲା: **ସେ କହିଲା ଯେ ସେ ପ୍ରଭାବିତ ହୋଇନଥିଲା |** (He said that he wasn't impressed.) The present shows -ଛି: **ଟମ୍ କହୁଛି ଯେ ସେ ଫରାସୀ ଶିକ୍ଷା କରିନାହିଁ।** (Tom says he didn't study French.)",
    "So the pronoun ସେ is the same, but -ଲେ marks respect and -ଲା marks plain speech."
   ],
   "ex": [
    [
     "ମୁଁ ହସିଲି।",
     "mum̐ hasili. — I laughed."
    ],
    [
     "ମାଇକ୍ ହସିଲେ।",
     "māik hasile. — Mike smiled. (respectful)"
    ],
    [
     "ଆଲିସ୍ ହସିଲେ।",
     "ālis hasile. — Alice smiled. (respectful)"
    ],
    [
     "ମଙ୍ଗଳବାର ଦିନ ସେ ଓସାକାରେ ମୃତ୍ୟୁବରଣ କଲେ।",
     "maṅgalabāra dina se osākāre mṛtyubaraṇa kale. — He died in Osaka on Tuesday. (respectful)"
    ],
    [
     "ସେ କହିଲା ଯେ ସେ ପ୍ରଭାବିତ ହୋଇନଥିଲା |",
     "se kahilā ye se prabhābita hoinathilā. — He said that he wasn't impressed. (plain)"
    ],
    [
     "ଟମ୍ କହୁଛି ଯେ ସେ ଫରାସୀ ଶିକ୍ଷା କରିନାହିଁ।",
     "ṭam kahuchi ye se pharāsī śikṣā karināhiṁ. — Tom says he didn't study French. (plain)"
    ]
   ],
   "drills": [
    [
     "Say in Odia: I laughed.",
     [
      "ମୁଁ ହସିଲି।"
     ]
    ],
    [
     "Say respectfully: Mike smiled.",
     [
      "ମାଇକ୍ ହସିଲେ।"
     ]
    ],
    [
     "Say respectfully: Alice smiled.",
     [
      "ଆଲିସ୍ ହସିଲେ।"
     ]
    ],
    [
     "Say respectfully: He died in Osaka on Tuesday.",
     [
      "ମଙ୍ଗଳବାର ଦିନ ସେ ଓସାକାରେ ମୃତ୍ୟୁବରଣ କଲେ।"
     ]
    ],
    [
     "Say in plain speech: He said that he wasn't impressed.",
     [
      "ସେ କହିଲା ଯେ ସେ ପ୍ରଭାବିତ ହୋଇନଥିଲା |"
     ]
    ],
    [
     "Say in Odia: Tom says he didn't study French.",
     [
      "ଟମ୍ କହୁଛି ଯେ ସେ ଫରାସୀ ଶିକ୍ଷା କରିନାହିଁ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who smiled?",
   "lines": [
    [
     "A",
     "ମାଇକ୍ ହସିଲେ।",
     "māik hasile. — Mike smiled."
    ],
    [
     "B",
     "ଆଲିସ୍ ହସିଲେ।",
     "ālis hasile. — Alice smiled."
    ],
    [
     "A",
     "ମୁଁ ହସିଲି।",
     "mum̐ hasili. — I laughed."
    ],
    [
     "B",
     "ସେ କହିଲା ଯେ ସେ ପ୍ରଭାବିତ ହୋଇନଥିଲା |",
     "se kahilā ye se prabhābita hoinathilā. — He said that he wasn't impressed."
    ],
    [
     "A",
     "ଟମ୍ କହୁଛି ଯେ ସେ ଫରାସୀ ଶିକ୍ଷା କରିନାହିଁ।",
     "ṭam kahuchi ye se pharāsī śikṣā karināhiṁ. — Tom says he didn't study French."
    ],
    [
     "B",
     "ହଁ!",
     "hām̐! — Yes!"
    ]
   ],
   "qs": [
    {
     "q": "Who smiled first?",
     "a": [
      "Mike"
     ]
    },
    {
     "q": "What does Tom say he did not study?",
     "a": [
      "French"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report on a respected man who died in Osaka on Tuesday, using the respectful ending.",
    "criteria": [
     "Uses the respectful ending -ଲେ",
     "Does not use -ଲା",
     "Says he died in Osaka on Tuesday"
    ],
    "model": [
     "ମଙ୍ଗଳବାର ଦିନ ସେ ଓସାକାରେ ମୃତ୍ୟୁବରଣ କଲେ।",
     "He died in Osaka on Tuesday. (respectful)"
    ],
    "evidence": [
     "ମଙ୍ଗଳବାର ଦିନ ସେ ଓସାକାରେ ମୃତ୍ୟୁବରଣ କଲେ।",
     "He died in Osaka on Tuesday. (respectful)"
    ]
   },
   {
    "prompt": "You report in plain speech that he said he was not impressed.",
    "criteria": [
     "Uses the plain ending -ଲା",
     "Does not use -ଲେ",
     "Says he was not impressed"
    ],
    "model": [
     "ସେ କହିଲା ଯେ ସେ ପ୍ରଭାବିତ ହୋଇନଥିଲା |",
     "He said that he wasn't impressed. (plain)"
    ],
    "evidence": [
     "ସେ କହିଲା ଯେ ସେ ପ୍ରଭାବିତ ହୋଇନଥିଲା |",
     "He said that he wasn't impressed. (plain)"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Time relations: ପୂର୍ବରୁ, ପର୍ଯ୍ୟନ୍ତ, ଯେତେବେଳେ and ପରେ",
  "goal": "Place events in time with ପୂର୍ବରୁ (before), ପର୍ଯ୍ୟନ୍ତ (until), ଯେତେବେଳେ (when) and ପରେ (after).",
  "can": [
   "Say what happened before something with ପୂର୍ବରୁ",
   "Say until when with ପର୍ଯ୍ୟନ୍ତ",
   "Link events with ଯେତେବେଳେ and ପରେ"
  ],
  "words": [
   [
    "ପୂର୍ବରୁ",
    "before",
    "postp",
    "pūrbaru"
   ],
   [
    "ପର୍ଯ୍ୟନ୍ତ",
    "until",
    "postp",
    "paryyanta"
   ],
   [
    "ଯେତେବେଳେ",
    "when",
    "conj",
    "yetebeḷe"
   ],
   [
    "ଭ୍ରମଣ",
    "tour, travel",
    "n",
    "bhramaṇa"
   ],
   [
    "ଅବତରଣର",
    "of the landing",
    "n",
    "abataraṇara"
   ],
   [
    "ଅଦୃଶ୍ୟ",
    "invisible, vanished",
    "adj",
    "adṛśya"
   ],
   [
    "ବରଖାସ୍ତ",
    "dismissed",
    "adj",
    "barakhāsta"
   ],
   [
    "ସାଟେଲାଇଟ",
    "satellite",
    "n",
    "sāṭelāiṭa"
   ],
   [
    "ଡାକନ୍ତି",
    "you call (formal)",
    "v",
    "ḍākanti"
   ],
   [
    "ପଦବୀରେ",
    "in positions",
    "n",
    "padabīre"
   ],
   [
    "ଦଶ",
    "ten",
    "num",
    "daśa"
   ]
  ],
  "grammar": {
   "title": "Time relations",
   "summary": "Put ପୂର୍ବରୁ after the time: ଏହା … ପ୍ରାୟ ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ ଅଦୃଶ୍ୟ ହୋଇଗଲା। (It vanished about ten minutes before …)",
   "body": [
    "**ପୂର୍ବରୁ** follows a noun or a time and means before: **ଦି ସିମ୍ପସନସ୍ ପୂର୍ବରୁ ସାଇମନ୍ ବିଭିନ୍ନ ପଦବୀରେ ଅନେକ ଶୋ’ରେ ବିଭିନ୍ନ ପଦବୀରେ କାମ କରିଥିଲେ।** and **ଏହା, ନିଜ ଅବତରଣର ଦ୍ୱିତୀୟ ପ୍ରୟାସର ପ୍ରାୟ ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ ଅଦୃଶ୍ୟ ହୋଇଗଲା|**",
    "**ପର୍ଯ୍ୟନ୍ତ** after a date means until: **ସେପ୍ଟେମ୍ବର 16 ପର୍ଯ୍ୟନ୍ତ ଏହି ରକ୍ ବ୍ୟାଣ୍ଡର ଯୁକ୍ତରାଷ୍ଟ୍ର ଓ କାନାଡା ଭ୍ରମଣ କାର୍ଯ୍ୟକ୍ରମ ଥିଲା।**",
    "**ପରେ** after an event means after: **2009 ହଙ୍ଗେରିୟାନ୍ ଗ୍ରାଣ୍ଡ ପିକ୍ସ ପରେ ପିକେଟ୍ ଜୁନିୟରଙ୍କୁ ବରଖାସ୍ତ କରାଯାଇଥିଲା।**",
    "A clause of time uses **ଯେତେବେଳେ** with the verb at the end: **ହଜାର ମାଇଲ ଦୂରରେ ଥିବା ଜଣକୁ ଯେତେବେଳେ ଆପଣ ଡାକନ୍ତି, ଆପଣ ସାଟେଲାଇଟ ବ୍ୟବହାର କରନ୍ତି।** or a participle in -ଥିବା followed by **ସମୟରେ**: **ସ୍ଥାନୀୟ ମିଡିଆ ରିପୋର୍ଟ କରିଛନ୍ତି ଯେ ବିମାନବନ୍ଦରରେ ପ୍ରତ୍ୟୁତର ଦେଉଥିବା ସମୟରେ ଅଗ୍ନିଶମ ଗାଡି ଓଲଟିଗଲା।**"
   ],
   "ex": [
    [
     "ଦି ସିମ୍ପସନସ୍ ପୂର୍ବରୁ ସାଇମନ୍ ବିଭିନ୍ନ ପଦବୀରେ ଅନେକ ଶୋ’ରେ ବିଭିନ୍ନ ପଦବୀରେ କାମ କରିଥିଲେ।",
     "di simpasanas pūrbaru sāimana bibhinna padabīre aneka śo're bibhinna padabīre kāma karithile. — Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "ସେପ୍ଟେମ୍ବର 16 ପର୍ଯ୍ୟନ୍ତ ଏହି ରକ୍ ବ୍ୟାଣ୍ଡର ଯୁକ୍ତରାଷ୍ଟ୍ର ଓ କାନାଡା ଭ୍ରମଣ କାର୍ଯ୍ୟକ୍ରମ ଥିଲା।",
     "septembara 16 paryyanta ei rak byāṇḍara yuktarāṣṭra o kānāḍā bhramaṇa kāryyakrama thilā. — The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "ହଜାର ମାଇଲ ଦୂରରେ ଥିବା ଜଣକୁ ଯେତେବେଳେ ଆପଣ ଡାକନ୍ତି, ଆପଣ ସାଟେଲାଇଟ ବ୍ୟବହାର କରନ୍ତି।",
     "hajāra māila dūrare thibā jaṇaku yetebeḷe āpaṇa ḍākanti, āpaṇa sāṭelāiṭa byabahāra karanti. — When you call someone who is thousands of miles away, you are using a satellite."
    ],
    [
     "ଏହା, ନିଜ ଅବତରଣର ଦ୍ୱିତୀୟ ପ୍ରୟାସର ପ୍ରାୟ ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ ଅଦୃଶ୍ୟ ହୋଇଗଲା|",
     "ehā, nija abataraṇara dbitīya prayāsara prāya daśa miniṭ pūrbaru adṛśya hoigalā. — About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "2009 ହଙ୍ଗେରିୟାନ୍ ଗ୍ରାଣ୍ଡ ପିକ୍ସ ପରେ ପିକେଟ୍ ଜୁନିୟରଙ୍କୁ ବରଖାସ୍ତ କରାଯାଇଥିଲା।",
     "2009 haṅgeriyān grāṇḍa piks pare piket juniyaraṅku barakhāsta karājāithilā. — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "ସ୍ଥାନୀୟ ମିଡିଆ ରିପୋର୍ଟ କରିଛନ୍ତି ଯେ ବିମାନବନ୍ଦରରେ ପ୍ରତ୍ୟୁତର ଦେଉଥିବା ସମୟରେ ଅଗ୍ନିଶମ ଗାଡି ଓଲଟିଗଲା।",
     "sthānīya miḍiā ripōrṭa karichanti ye bimānabandarare pratyutara deuthibā samaẏare agniśama gāḍi olaṭigalā. — Local media reports an airport fire vehicle rolled over while responding."
    ]
   ],
   "drills": [
    [
     "Say in Odia: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "ଦି ସିମ୍ପସନସ୍ ପୂର୍ବରୁ ସାଇମନ୍ ବିଭିନ୍ନ ପଦବୀରେ ଅନେକ ଶୋ’ରେ ବିଭିନ୍ନ ପଦବୀରେ କାମ କରିଥିଲେ।"
     ]
    ],
    [
     "Say in Odia: The rock band was due to tour the United States and Canada until September 16.",
     [
      "ସେପ୍ଟେମ୍ବର 16 ପର୍ଯ୍ୟନ୍ତ ଏହି ରକ୍ ବ୍ୟାଣ୍ଡର ଯୁକ୍ତରାଷ୍ଟ୍ର ଓ କାନାଡା ଭ୍ରମଣ କାର୍ଯ୍ୟକ୍ରମ ଥିଲା।"
     ]
    ],
    [
     "Say in Odia: When you call someone who is thousands of miles away, you are using a satellite.",
     [
      "ହଜାର ମାଇଲ ଦୂରରେ ଥିବା ଜଣକୁ ଯେତେବେଳେ ଆପଣ ଡାକନ୍ତି, ଆପଣ ସାଟେଲାଇଟ ବ୍ୟବହାର କରନ୍ତି।"
     ]
    ],
    [
     "Say in Odia: About ten minutes before it was due to land from its second approach it disappeared.",
     [
      "ଏହା, ନିଜ ଅବତରଣର ଦ୍ୱିତୀୟ ପ୍ରୟାସର ପ୍ରାୟ ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ ଅଦୃଶ୍ୟ ହୋଇଗଲା|"
     ]
    ],
    [
     "Say in Odia: Piquet Jr. was sacked after the 2009 Hungarian Grand Prix.",
     [
      "2009 ହଙ୍ଗେରିୟାନ୍ ଗ୍ରାଣ୍ଡ ପିକ୍ସ ପରେ ପିକେଟ୍ ଜୁନିୟରଙ୍କୁ ବରଖାସ୍ତ କରାଯାଇଥିଲା।"
     ]
    ]
   ],
   "mistake": [
    "ପୂର୍ବରୁ ଦଶ ମିନିଟ୍ ଏହା ଅଦୃଶ୍ୟ ହୋଇଗଲା|",
    "ଏହା, ନିଜ ଅବତରଣର ଦ୍ୱିତୀୟ ପ୍ରୟାସର ପ୍ରାୟ ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ ଅଦୃଶ୍ୟ ହୋଇଗଲା|",
    "ପୂର୍ବରୁ follows the time expression (ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ), as the corpus sentence shows."
   ]
  },
  "dialogue": {
   "title": "Before and after",
   "lines": [
    [
     "A",
     "ସେପ୍ଟେମ୍ବର 16 ପର୍ଯ୍ୟନ୍ତ ଏହି ରକ୍ ବ୍ୟାଣ୍ଡର ଯୁକ୍ତରାଷ୍ଟ୍ର ଓ କାନାଡା ଭ୍ରମଣ କାର୍ଯ୍ୟକ୍ରମ ଥିଲା।",
     "septembara 16 paryyanta ei rak byāṇḍara yuktarāṣṭra o kānāḍā bhramaṇa kāryyakrama thilā. — The rock band was due to tour the United States and Canada until September 16."
    ],
    [
     "B",
     "ଏହା, ନିଜ ଅବତରଣର ଦ୍ୱିତୀୟ ପ୍ରୟାସର ପ୍ରାୟ ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ ଅଦୃଶ୍ୟ ହୋଇଗଲା|",
     "ehā, nija abataraṇara dbitīya prayāsara prāya daśa miniṭ pūrbaru adṛśya hoigalā. — About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "A",
     "2009 ହଙ୍ଗେରିୟାନ୍ ଗ୍ରାଣ୍ଡ ପିକ୍ସ ପରେ ପିକେଟ୍ ଜୁନିୟରଙ୍କୁ ବରଖାସ୍ତ କରାଯାଇଥିଲା।",
     "2009 haṅgeriyān grāṇḍa piks pare piket juniyaraṅku barakhāsta karājāithilā. — Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "B",
     "ଧନ୍ୟବାଦ!",
     "dhanyabāda! — Thanks!"
    ],
    [
     "A",
     "ଅନେକ ଧନ୍ୟବାଦ।",
     "aneka dhanyabāda. — Many thanks."
    ],
    [
     "B",
     "ସେଇଆତ!",
     "seiāta! — Exactly!"
    ]
   ],
   "qs": [
    {
     "q": "Until when was the band due to tour?",
     "a": [
      "September 16"
     ]
    },
    {
     "q": "Who was sacked after the 2009 Hungarian Grand Prix?",
     "a": [
      "Piquet Jr."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four short sentences about events in time: a tour that lasted until a date, something that vanished before a landing, someone sacked after a race, and what you do when you call someone far away.",
   "sub": "ପର୍ଯ୍ୟନ୍ତ after a date, ପୂର୍ବରୁ after a time, ପରେ after an event and ଯେତେବେଳେ for a clause of time.",
   "use": [
    "ପର୍ଯ୍ୟନ୍ତ",
    "ଅଦୃଶ୍ୟ"
   ],
   "model": [
    "ସେପ୍ଟେମ୍ବର 16 ପର୍ଯ୍ୟନ୍ତ ଏହି ରକ୍ ବ୍ୟାଣ୍ଡର ଯୁକ୍ତରାଷ୍ଟ୍ର ଓ କାନାଡା ଭ୍ରମଣ କାର୍ଯ୍ୟକ୍ରମ ଥିଲା। ଏହା, ନିଜ ଅବତରଣର ଦ୍ୱିତୀୟ ପ୍ରୟାସର ପ୍ରାୟ ଦଶ ମିନିଟ୍ ପୂର୍ବରୁ ଅଦୃଶ୍ୟ ହୋଇଗଲା| 2009 ହଙ୍ଗେରିୟାନ୍ ଗ୍ରାଣ୍ଡ ପିକ୍ସ ପରେ ପିକେଟ୍ ଜୁନିୟରଙ୍କୁ ବରଖାସ୍ତ କରାଯାଇଥିଲା। ହଜାର ମାଇଲ ଦୂରରେ ଥିବା ଜଣକୁ ଯେତେବେଳେ ଆପଣ ଡାକନ୍ତି, ଆପଣ ସାଟେଲାଇଟ ବ୍ୟବହାର କରନ୍ତି।",
    "The model quotes four time-related sentences, using ପର୍ଯ୍ୟନ୍ତ, ପୂର୍ବରୁ, ପରେ and ଯେତେବେଳେ."
   ]
  }
 }
]);
