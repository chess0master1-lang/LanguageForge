import { advBlock } from './_adv.js';

// Gujarati B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GU_4 = advBlock('gu', 37, [
 {
  "level": "A1",
  "title": "મોટી છોકરી, સારો છોકરો: describing people and things",
  "goal": "Describe your family, friends and things with words that match the noun.",
  "can": [
   "Say હું મોટી છોકરી છું and હું સારો છોકરો છું",
   "Choose -ો, -ી or -ું for a describing word",
   "Use લાલ and ખુશ, which never change"
  ],
  "words": [
   [
    "છોકરો",
    "boy",
    "n",
    "chokro"
   ],
   [
    "છોકરી",
    "girl",
    "n",
    "chokrī"
   ],
   [
    "દાદાજી",
    "grandfather (father’s father)",
    "n",
    "dādājī"
   ],
   [
    "દાદીમા",
    "grandmother (father’s mother)",
    "n",
    "dādīmā"
   ],
   [
    "કુટુંબ",
    "family",
    "n",
    "kuṭumb"
   ],
   [
    "બેગ",
    "bag",
    "n",
    "beg"
   ],
   [
    "બૉટલ",
    "bottle",
    "n",
    "bôṭal"
   ],
   [
    "દુકાન",
    "shop",
    "n",
    "dukān"
   ],
   [
    "દોસ્ત",
    "friend",
    "n",
    "dost"
   ],
   [
    "સારો",
    "good (masculine)",
    "adj",
    "sāro"
   ],
   [
    "મોટી",
    "big (feminine)",
    "adj",
    "moṭī"
   ],
   [
    "નાની",
    "small (feminine)",
    "adj",
    "nānī"
   ],
   [
    "લાલ",
    "red",
    "adj",
    "lāl"
   ],
   [
    "લાકડી",
    "stick",
    "n",
    "lākṛī"
   ]
  ],
  "grammar": {
   "title": "Describing words: સારો, મોટી, પાતળું",
   "summary": "હું મોટી છોકરી છું. means “I am a big girl.”: the describing word stands before the noun and matches it.",
   "body": [
    "The describing word comes before the noun, as in English: **નાની દુકાન** (small shop) in અમને પુસ્તકની નાની દુકાન ગમે છે. (We like the small bookshop.)",
    "Many describing words change their ending. Masculine **-ો**: હા, તું **સારો** છોકરો છે. (Yes, you are a good boy.) Feminine **-ી**: હું **મોટી** છોકરી છું. (I am a big girl.) Neuter **-ું**: આ **પાતળું** પુસ્તક (this thin book).",
    "The ending stays the same when the describing word comes after the noun, before છે: મારા દાદીમાની બેગ **મોટી** છે. (My grandmother’s bag is big.) બેગ is feminine.",
    "Some describing words never change: **લાલ** in પાણીની લાલ બૉટલ (red water bottle) and **ખુશ** in આ છોકરી ખુશ કેમ છે? (Why is the girl happy?)"
   ],
   "ex": [
    [
     "હું મોટી છોકરી છું.",
     "huṁ moṭī chokrī chuṁ. — I am a big girl."
    ],
    [
     "હા, તું સારો છોકરો છે.",
     "hā, tuṁ sāro chokro che. — Yes, you are a good boy."
    ],
    [
     "મારા દાદીમાની બેગ મોટી છે.",
     "mārā dādīmānī beg moṭī che. — My grandmother’s bag is big."
    ],
    [
     "અને અમારી સાથે પાણીની લાલ બૉટલ છે.",
     "ane amārī sāthe pāṇīnī lāl bôṭal che. — And we have a red water bottle."
    ],
    [
     "મારા દાદાજી પાસે સાવ નાની બેગ છે.",
     "mārā dādājī pāse sāv nānī beg che. — My grandfather has a very small bag."
    ],
    [
     "પુસ્તકો પણ મારા દોસ્ત છે.",
     "pustako paṇ mārā dost che. — Books are my friends too."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: I am a big girl.",
     [
      "હું મોટી છોકરી છું."
     ]
    ],
    [
     "Say to a child: Yes, you are a good boy.",
     [
      "હા, તું સારો છોકરો છે."
     ]
    ],
    [
     "Say in Gujarati: My grandmother’s bag is big.",
     [
      "મારા દાદીમાની બેગ મોટી છે."
     ]
    ],
    [
     "Say in Gujarati: Books are my friends too. (friend: દોસ્ત)",
     [
      "પુસ્તકો પણ મારા દોસ્ત છે."
     ]
    ],
    [
     "Write the missing word, “small”: પુસ્તકની ___ દુકાન",
     [
      "નાની"
     ]
    ],
    [
     "Write the missing word, “red”: પાણીની ___ બૉટલ",
     [
      "લાલ"
     ]
    ]
   ],
   "mistake": [
    "હું મોટો છોકરી છું.",
    "હું મોટી છોકરી છું.",
    "છોકરી is feminine, so the describing word before it ends in -ી, not -ો."
   ]
  },
  "dialogue": {
   "title": "Whose bag is this?",
   "lines": [
    [
     "A",
     "આ છોકરી કોણ છે?",
     "ā chokrī koṇ che? — Who is this girl?"
    ],
    [
     "B",
     "આ મારી બહેન છે.",
     "ā mārī bahen che. — This is my sister."
    ],
    [
     "A",
     "આ મોટી બેગ કોની છે?",
     "ā moṭī beg konī che? — Whose is this big bag?"
    ],
    [
     "B",
     "મારા દાદીમાની. મારા દાદીમાની બેગ મોટી છે.",
     "mārā dādīmānī. mārā dādīmānī beg moṭī che. — My grandmother’s. My grandmother’s bag is big."
    ],
    [
     "A",
     "તારા દાદાજી પાસે કેવી બેગ છે?",
     "tārā dādājī pāse kevī beg che? — What kind of bag does your grandfather have?"
    ],
    [
     "B",
     "મારા દાદાજી પાસે સાવ નાની બેગ છે.",
     "mārā dādājī pāse sāv nānī beg che. — My grandfather has a very small bag."
    ],
    [
     "A",
     "આ લાલ બૉટલ કોની છે?",
     "ā lāl bôṭal konī che? — Whose is this red bottle?"
    ],
    [
     "B",
     "એ મારી છે.",
     "e mārī che. — It is mine."
    ]
   ],
   "qs": [
    {
     "q": "Whose bag is big?",
     "a": [
      "the grandmother’s",
      "grandmother",
      "his grandmother’s"
     ]
    },
    {
     "q": "What colour is the bottle?",
     "a": [
      "red"
     ]
    }
   ]
  },
  "text": {
   "title": "મારું કુટુંબ",
   "kind": "Story",
   "paras": [
    [
     "હું મારા આખા કુટુંબ સાથે અહીં રહું છું. હું મોટી છોકરી છું. મારો ભાઈ નાનો છે.",
     "huṁ mārā ākhā kuṭumb sāthe ahīṁ rahuṁ chuṁ. huṁ moṭī chokrī chuṁ. māro bhāī nāno che. — I live here with my whole family. I am a big girl. My brother is small."
    ],
    [
     "મારા દાદાજી પોતાની લાકડી ખૂણામાં રાખે છે. એ ધીમે ધીમે ચાલે છે. મારા દાદીમાની બેગ મોટી છે.",
     "mārā dādājī potānī lākḍī khūṇāmāṁ rākhe che. e dhīme dhīme cāle che. mārā dādīmānī beg moṭī che. — My grandfather keeps his stick in the corner. He walks slowly. My grandmother’s bag is big."
    ],
    [
     "મારા ઘણા મિત્રો છે. પુસ્તકો પણ મારા દોસ્ત છે. અમને પુસ્તકની નાની દુકાન ગમે છે.",
     "mārā ghaṇā mitro che. pustako paṇ mārā dost che. amne pustaknī nānī dukān game che. — I have many friends. Books are my friends too. We like the small bookshop."
    ]
   ],
   "qs": [
    {
     "q": "Who keeps a stick in the corner?",
     "a": [
      "the grandfather",
      "grandfather",
      "her grandfather"
     ]
    },
    {
     "q": "Which shop do they like?",
     "a": [
      "the small bookshop",
      "the bookshop",
      "a small bookshop"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 or 6 short sentences about your family and your things: who they are, and whether things are big, small or red.",
   "sub": "A good answer puts each describing word before its noun or before છે and matches -ો, -ી or -ું to the noun.",
   "use": [
    "કુટુંબ",
    "મોટી",
    "લાલ"
   ],
   "model": [
    "હું મારા કુટુંબ સાથે અહીં રહું છું. મારો ભાઈ નાનો છે. હું મોટી છોકરી છું. મારા દાદાજી પાસે સાવ નાની બેગ છે. મારા દાદીમાની બેગ મોટી છે. અમારી સાથે પાણીની લાલ બૉટલ છે.",
    "Each describing word matches its noun: ભાઈ નાનો, મોટી છોકરી, નાની બેગ; લાલ never changes."
   ]
  }
 },
 {
  "level": "A2",
  "title": "અમે જવાના છીએ: what we are going to do",
  "goal": "Say what you are and are not going to do today, at a wedding or at a festival.",
  "can": [
   "Say અમે આખી રાત જાગવાના છીએ",
   "Say what you are not going to do: આજે હું નિશાળે નથી જવાની"
  ],
  "words": [
   [
    "લગ્ન",
    "wedding",
    "n",
    "lagna"
   ],
   [
    "ગામ",
    "village",
    "n",
    "gām"
   ],
   [
    "રજા",
    "holiday, day off",
    "n",
    "rajā"
   ],
   [
    "તહેવાર",
    "festival",
    "n",
    "tahevār"
   ],
   [
    "દિવાળી",
    "Diwali",
    "n",
    "divāḷī"
   ],
   [
    "ટ્રેન",
    "train",
    "n",
    "ṭren"
   ],
   [
    "નિશાળે",
    "at school, to school",
    "adv",
    "niśāḷe"
   ],
   [
    "આખી રાત",
    "all night",
    "phrase",
    "ākhī rāt"
   ],
   [
    "હમણાં જ",
    "right now",
    "phrase",
    "hamṇāṁ ja"
   ],
   [
    "આનંદનો",
    "of joy, joyful",
    "adj",
    "ānandno"
   ],
   [
    "ફટાકડા",
    "firecrackers",
    "n",
    "phaṭākḍā"
   ],
   [
    "જલદી",
    "quickly, soon",
    "adv",
    "jaldī"
   ],
   [
    "ટીવી",
    "television",
    "n",
    "ṭīvī"
   ]
  ],
  "grammar": {
   "title": "Plans with -વાનો, -વાની, -વાના",
   "summary": "અમે આખી રાત જાગવાના છીએ. means “We are going to stay awake all night.”",
   "body": [
    "For a plan, add **-વાના** (or -વાનો, -વાની, -વાનાં) to the verb and finish with છું, છે, છીએ or છો: અમે આખી રાત **જાગવાના છીએ**. (We are going to stay awake all night.)",
    "The ending matches the people. A woman or girl says -વાની: આજે હું નિશાળે નથી **જવાની**. A man says -વાનો. A mixed group can use -વાનાં: અમે બધાં લગ્નમાં **જવાનાં** છીએ. (We are all going to the wedding.)",
    "To say what you are not going to do, use **નથી**: આજે હું નિશાળે **નથી જવાની**. (Today I am not going to school.)",
    "The simple future tells what will happen: હમણાં દિવાળી પણ **આવશે**. (Diwali will also come soon.) Its “not” is નહિ: આજે હું ટીવી **નહિ જોઉં**. (Today I am not going to watch TV.)"
   ],
   "ex": [
    [
     "અમે આખી રાત જાગવાના છીએ.",
     "ame ākhī rāt jāgvānā chīe. — We will stay awake all night."
    ],
    [
     "આજે હું નિશાળે નથી જવાની.",
     "āje huṁ niśāḷe nathī javānī. — Today I am not going to school."
    ],
    [
     "અમે બધાં લગ્નમાં જવાનાં છીએ.",
     "ame badhāṁ lagnamāṁ javānāṁ chīe. — We are all going to the wedding."
    ],
    [
     "આજે અમે શરદ પૂનમ ઊજવવાના છીએ.",
     "āje ame śarad pūnam ūjavvānā chīe. — Today we are going to celebrate Sharad Poonam."
    ],
    [
     "હમણાં દિવાળી પણ આવશે.",
     "hamṇāṁ divāḷī paṇ āvśe. — Diwali will also come soon."
    ],
    [
     "આજે હું ટીવી નહિ જોઉં.",
     "āje huṁ ṭīvī nahi jouṁ. — Today I am not going to watch TV."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: We are going to stay awake all night.",
     [
      "અમે આખી રાત જાગવાના છીએ.",
      "અમે આખી રાત જાગવાનાં છીએ."
     ]
    ],
    [
     "A girl is speaking: Today I am not going to school. (to school: નિશાળે)",
     [
      "આજે હું નિશાળે નથી જવાની.",
      "આજે હું નિશાળે જવાની નથી."
     ]
    ],
    [
     "A family is speaking: We are all going to the wedding.",
     [
      "અમે બધાં લગ્નમાં જવાનાં છીએ.",
      "અમે બધા લગ્નમાં જવાના છીએ."
     ]
    ],
    [
     "Use the simple future: Diwali will also come soon. (soon: હમણાં)",
     [
      "હમણાં દિવાળી પણ આવશે."
     ]
    ],
    [
     "A man is speaking; write the missing word, “going to go”: હું લગ્નમાં ___ છું.",
     [
      "જવાનો"
     ]
    ]
   ],
   "mistake": [
    "અમે આખી રાત જાગવાના છું.",
    "અમે આખી રાત જાગવાના છીએ.",
    "અમે (we) takes છીએ; છું belongs to હું (I)."
   ]
  },
  "dialogue": {
   "title": "A wedding in the village",
   "lines": [
    [
     "A",
     "આજે રજા છે. તું શું કરવાની છે?",
     "āje rajā che. tuṁ śuṁ karvānī che? — Today is a holiday. What are you going to do? (to a girl)"
    ],
    [
     "B",
     "અમે બધાં લગ્નમાં જવાનાં છીએ.",
     "ame badhāṁ lagnamāṁ javānāṁ chīe. — We are all going to a wedding."
    ],
    [
     "A",
     "લગ્ન ક્યાં છે?",
     "lagna kyāṁ che? — Where is the wedding?"
    ],
    [
     "B",
     "લગ્ન ગામમાં છે.",
     "lagna gāmmāṁ che. — The wedding is in the village."
    ],
    [
     "A",
     "તમે બસમાં જવાનાં છો?",
     "tame basmāṁ javānāṁ cho? — Are you all going by bus?"
    ],
    [
     "B",
     "ના, અમે તો ટ્રેનમાં જશું!",
     "nā, ame to ṭrenmāṁ jaśuṁ! — No, we will go by train!"
    ],
    [
     "A",
     "તમે હમણાં જ જવાનાં છો?",
     "tame hamṇāṁ ja javānāṁ cho? — Are you going right now?"
    ],
    [
     "B",
     "હા. આવજો!",
     "hā. āvjo! — Yes. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Where is the wedding?",
     "a": [
      "in the village",
      "the village",
      "village"
     ]
    },
    {
     "q": "How are they going to travel?",
     "a": [
      "by train",
      "train"
     ]
    }
   ]
  },
  "text": {
   "title": "અમારો તહેવાર",
   "kind": "Story",
   "paras": [
    [
     "આજે રજા છે. મારા છોટુકાકાનાં લગ્ન છે. લગ્ન ગામમાં છે. અમે બધાં લગ્નમાં જવાનાં છીએ.",
     "āje rajā che. mārā choṭukākānāṁ lagna che. lagna gāmmāṁ che. ame badhāṁ lagnamāṁ javānāṁ chīe. — Today is a holiday. My youngest uncle is getting married. The wedding is in the village. We are all going to the wedding."
    ],
    [
     "અમે તો ટ્રેનમાં જશું! સામાનમાં અમારી પાસે એક મોટી બેગ અને બે નાની બેગ છે. અમે આખી રાત જાગવાના છીએ.",
     "ame to ṭrenmāṁ jaśuṁ! sāmānmāṁ amārī pāse ek moṭī beg ane be nānī beg che. ame ākhī rāt jāgvānā chīe. — We will go by train! For luggage we have one big bag and two small bags. We are going to stay awake all night."
    ],
    [
     "આ ઋતુમાં ઘણા બધા તહેવારો આવે છે. ઓણમ એક આનંદનો તહેવાર છે. હમણાં દિવાળી પણ આવશે. મને ફટાકડા ફોડવા પણ બહુ ગમે છે. જલદી આવજો.",
     "ā r̥tumāṁ ghaṇā badhā tahevāro āve che. oṇam ek ānandno tahevār che. hamṇāṁ divāḷī paṇ āvśe. mane phaṭākḍā phoḍvā paṇ bahu game che. jaldī āvjo. — There are many festivals in this season. Onam is a festival of joy. Diwali will also come soon. I like to burst firecrackers too. Come soon."
    ]
   ],
   "qs": [
    {
     "q": "How many bags do they have?",
     "a": [
      "three",
      "3",
      "one big bag and two small bags",
      "one big and two small"
     ]
    },
    {
     "q": "Which festival will come soon?",
     "a": [
      "Diwali",
      "Deepavali"
     ]
    }
   ]
  }
 },
 {
  "level": "A2",
  "title": "અમે ખુશ હતા: how things were",
  "goal": "Describe how people, places and days were, and what used to happen.",
  "can": [
   "Say અમે ખુશ હતા and તે જગ્યા ગરમ હતી",
   "Say what used to happen: તેઓ ભેગા રમતા હતા",
   "Say what was not there: ગલુડિયું ન હતું"
  ],
  "words": [
   [
    "હતો",
    "was (masculine)",
    "v",
    "hato"
   ],
   [
    "હતી",
    "was (feminine)",
    "v",
    "hatī"
   ],
   [
    "ભેગા",
    "together",
    "adv",
    "bhegā"
   ],
   [
    "જગ્યા",
    "place",
    "n",
    "jagyā"
   ],
   [
    "અવાજ",
    "sound, noise",
    "n",
    "avāj"
   ],
   [
    "ગલુડિયું",
    "puppy",
    "n",
    "galuḍiyuṁ"
   ],
   [
    "બીમાર",
    "ill",
    "adj",
    "bīmār"
   ],
   [
    "પથારીમાં",
    "in bed",
    "adv",
    "pathārīmāṁ"
   ],
   [
    "બગીચામાં",
    "in the garden",
    "adv",
    "bagīcāmāṁ"
   ],
   [
    "આખો દિવસ",
    "all day",
    "phrase",
    "ākho divas"
   ],
   [
    "દડો",
    "ball",
    "n",
    "daḍo"
   ],
   [
    "સફેદ",
    "white",
    "adj",
    "saphed"
   ],
   [
    "કલાક",
    "hour",
    "n",
    "kalāk"
   ]
  ],
  "grammar": {
   "title": "Was, were and used to: હતો, રમતા હતા",
   "summary": "તેઓ ભેગા રમતા હતા. means “They used to play together.”",
   "body": [
    "“Was” and “were” match the person or thing: **હતો** (masculine), **હતી** (feminine), **હતું** (neuter), **હતા** (plural). અમે ખુશ **હતા**. (We were happy.) તે જગ્યા સૂકી અને ગરમ **હતી**. (That place was dry and hot.) જગ્યા is feminine.",
    "For “was not”, put **ન** before it: અમ્મુ પાસે ગલુડિયું **ન હતું**. (Ammu did not have a puppy.)",
    "For something that went on or used to happen, use the verb with **-તો, -તી, -તું, -તા** and then હતો, હતી, હતું, હતા: તેઓ ભેગા **રમતા હતા**. (They used to play together.) એ રૂના દડા જેવો **લાગતો હતો**. (He looked like a ball of cotton.)",
    "The “not” goes between the two parts: સહેજ પણ અવાજ **થતો ન હતો**. (There was no sound at all.)"
   ],
   "ex": [
    [
     "અમે ખુશ હતા.",
     "ame khuś hatā. — We were happy."
    ],
    [
     "તે જગ્યા સૂકી અને ગરમ હતી.",
     "te jagyā sūkī ane garam hatī. — That place was dry and hot."
    ],
    [
     "અમ્મુ પાસે ગલુડિયું ન હતું.",
     "ammu pāse galuḍiyuṁ na hatuṁ. — Ammu did not have a puppy."
    ],
    [
     "તેઓ ભેગા રમતા હતા.",
     "teo bhegā ramtā hatā. — They used to play together."
    ],
    [
     "એ રૂના દડા જેવો લાગતો હતો.",
     "e rūnā daḍā jevo lāgto hato. — He looked like a ball of cotton."
    ],
    [
     "સહેજ પણ અવાજ થતો ન હતો.",
     "sahej paṇ avāj thato na hato. — There was no sound at all."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: We were happy.",
     [
      "અમે ખુશ હતા.",
      "અમે ખુશ હતાં."
     ]
    ],
    [
     "Say in Gujarati: They used to play together.",
     [
      "તેઓ ભેગા રમતા હતા.",
      "તેઓ સાથે રમતા હતા."
     ]
    ],
    [
     "Say in Gujarati: Ammu did not have a puppy.",
     [
      "અમ્મુ પાસે ગલુડિયું ન હતું.",
      "અમ્મુ પાસે ગલુડિયું નહોતું."
     ]
    ],
    [
     "Say in Gujarati: That place was dry and hot. (dry: સૂકી)",
     [
      "તે જગ્યા સૂકી અને ગરમ હતી."
     ]
    ],
    [
     "Write the missing word, “was”: ત્યાં અવાજ થતો ન ___.",
     [
      "હતો"
     ]
    ]
   ],
   "mistake": [
    "તે જગ્યા ગરમ હતો.",
    "તે જગ્યા ગરમ હતી.",
    "જગ્યા (place) is feminine, so “was” is હતી."
   ]
  },
  "dialogue": {
   "title": "Where were you?",
   "lines": [
    [
     "A",
     "અમ્મુ, તું ગઈકાલે ક્યાં હતી?",
     "ammu, tuṁ gaīkāle kyāṁ hatī? — Ammu, where were you yesterday?"
    ],
    [
     "B",
     "હું ઘરમાં હતી. હું બીમાર હતી.",
     "huṁ gharmāṁ hatī. huṁ bīmār hatī. — I was at home. I was ill."
    ],
    [
     "A",
     "તું આખો દિવસ શું કરતી હતી?",
     "tuṁ ākho divas śuṁ kartī hatī? — What were you doing all day?"
    ],
    [
     "B",
     "હું પથારીમાં હતી.",
     "huṁ pathārīmāṁ hatī. — I was in bed."
    ],
    [
     "A",
     "તારી પાસે ગલુડિયું હતું?",
     "tārī pāse galuḍiyuṁ hatuṁ? — Did you have a puppy?"
    ],
    [
     "B",
     "ના, મારી પાસે ગલુડિયું ન હતું.",
     "nā, mārī pāse galuḍiyuṁ na hatuṁ. — No, I did not have a puppy."
    ],
    [
     "A",
     "તો બગીચામાં કોણ હતું?",
     "to bagīcāmāṁ koṇ hatuṁ? — Then who was in the garden?"
    ],
    [
     "B",
     "મને ખબર નથી.",
     "mane khabar nathī. — I don’t know."
    ]
   ],
   "qs": [
    {
     "q": "Why was Ammu at home?",
     "a": [
      "she was ill",
      "she was sick",
      "ill",
      "sick"
     ]
    },
    {
     "q": "Did she have a puppy?",
     "a": [
      "no",
      "no, she did not"
     ]
    }
   ]
  },
  "text": {
   "title": "અમ્મુ અને ગલુડિયું",
   "kind": "Story",
   "paras": [
    [
     "અમ્મુ પાસે ગલુડિયું ન હતું. પણ તેણે નિશાળમાં બધાને કહ્યું હતું કે તેની પાસે ગલુડિયું છે. \"શંકર મારી સાથે દડો રમે છે,\" તેણે ઉન્નીને કહ્યું.",
     "ammu pāse galuḍiyuṁ na hatuṁ. paṇ teṇe niśāḷmāṁ badhāne kahyuṁ hatuṁ ke tenī pāse galuḍiyuṁ che. \"śaṅkar mārī sāthe daḍo rame che,\" teṇe unnīne kahyuṁ. — Ammu did not have a puppy. But she had told everyone at school that she had a puppy. “Shankar plays ball with me,” she told Unni."
    ],
    [
     "\"તો પછી અમે આવતીકાલે આવીશું,\" અબ્દુલે કહ્યું. તેથી અમ્મુ નિશાળે ન ગઈ. તે આખો દિવસ પથારીમાં પડી રહી. એક કલાક પસાર થઈ ગયો. બે કલાક પસાર થઈ ગયા.",
     "\"to pachī ame āvtīkāle āvīśuṁ,\" abdule kahyuṁ. tethī ammu niśāḷe na gaī. te ākho divas pathārīmāṁ paḍī rahī. ek kalāk pasār thaī gayo. be kalāk pasār thaī gayā. — “Then we’ll come tomorrow,” said Abdul. So Ammu did not go to school. She lay in bed all day. One hour passed. Two hours passed."
    ],
    [
     "\"હું બીમાર છું,\" અમ્મુએ કહ્યું. \"અમે શંકરને જોયો,\" અબ્દુલે કહ્યું. \"બગીચામાં,\" કુમારીએ કહ્યું. અમ્મુ બહાર દોડી ગઈ.",
     "\"huṁ bīmār chuṁ,\" ammue kahyuṁ. \"ame śaṅkarne joyo,\" abdule kahyuṁ. \"bagīcāmāṁ,\" kumārīe kahyuṁ. ammu bahār doḍī gaī. — “I am ill,” said Ammu. “We saw Shankar,” said Abdul. “In the garden,” said Kumari. Ammu ran outside."
    ]
   ],
   "qs": [
    {
     "q": "What did Ammu tell everyone at school?",
     "a": [
      "that she had a puppy",
      "she had a puppy",
      "she has a puppy"
     ]
    },
    {
     "q": "Where did the children see Shankar?",
     "a": [
      "in the garden",
      "the garden",
      "garden"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5 or 6 sentences about an animal, a friend or a place from when you were little: how it was, and what you used to do.",
   "sub": "A good answer uses હતો, હતી, હતું or હતા to match each noun and at least one “used to” form such as રમતા હતા.",
   "use": [
    "ગલુડિયું",
    "ભેગા",
    "સફેદ"
   ],
   "model": [
    "હું નાનો હતો ત્યારે મારી પાસે ગલુડિયું હતું. તે એકદમ સફેદ હતું. અમે બગીચામાં ભેગા રમતા હતા. એક દિવસ તે બીમાર હતું. તે આખો દિવસ ઘરમાં હતું. હવે મારી પાસે ગલુડિયું નથી, પણ ત્યારે અમે ખુશ હતા.",
    "The verb matches each noun (હું … હતો, ગલુડિયું … હતું, અમે … હતા), and રમતા હતા tells what used to happen."
   ]
  }
 },
 {
  "level": "B1",
  "title": "ચાંદી જેવું: what things look like",
  "goal": "Compare things with what they resemble and say what something seems to be.",
  "can": [
   "Compare with જેવું and measure with જેટલું",
   "Say what seems to be happening with … હોય તેવું લાગે છે",
   "Describe how something looks with દેખાય છે"
  ],
  "words": [
   [
    "જેવી",
    "like, similar to (feminine)",
    "adj",
    "jevī"
   ],
   [
    "જેટલી",
    "as much as, as … as (feminine)",
    "adj",
    "jeṭlī"
   ],
   [
    "દેખાય",
    "looks, is visible",
    "v",
    "dekhāy"
   ],
   [
    "ચાંદી",
    "silver",
    "n",
    "cāndī"
   ],
   [
    "આકાશ",
    "sky",
    "n",
    "ākāś"
   ],
   [
    "વાદળો",
    "clouds",
    "n",
    "vādḷo"
   ],
   [
    "રૂ",
    "cotton",
    "n",
    "rū"
   ],
   [
    "ચમકીલાં",
    "bright, shiny (neuter plural)",
    "adj",
    "camkīlāṁ"
   ],
   [
    "લાંબી",
    "long (feminine)",
    "adj",
    "lāmbī"
   ],
   [
    "રેતી",
    "sand",
    "n",
    "retī"
   ],
   [
    "નદીની",
    "of the river (feminine)",
    "n",
    "nadīnī"
   ],
   [
    "વસ્તુઓ",
    "things",
    "n",
    "vastuo"
   ],
   [
    "આજુબાજુની",
    "surrounding, around (feminine)",
    "adj",
    "ājubājunī"
   ],
   [
    "અમારા જેવાં",
    "like us (neuter plural)",
    "phrase",
    "amārā jevāṁ"
   ]
  ],
  "grammar": {
   "title": "Likeness and impressions: જેવું, જેટલું, તેવું લાગે છે",
   "summary": "અમને શોધતા હોય તેવું લાગે છે. means “It seems he is looking for us.”",
   "body": [
    "Put **જેવો, જેવી, જેવું, જેવા, જેવાં** after the thing you compare with; its ending matches the thing described. In બધી વસ્તુઓ ચાંદી **જેવી** દેખાય છે (everything looks like silver), જેવી matches વસ્તુઓ.",
    "Pronouns such as “we” take their possessive form before it: **અમારા જેવાં** નાનાં બાળકો (little children like us).",
    "**જેટલું** compares size or amount: એની ટ્રેન તો આખા ઓટલા **જેટલી લાંબી** હતી! (Her train was as long as the whole verandah!) જેટલી and લાંબી both match ટ્રેન.",
    "For an impression of what is going on, use a verb with હોય and then **તેવું લાગે છે**: અમને શોધતા **હોય તેવું લાગે છે**. (It seems he is looking for us.) For simple appearance use દેખાય છે: તે રીતે તે બધું સારું **દેખાય છે**. (It all looks good that way.)"
   ],
   "ex": [
    [
     "પૂનમના અજવાળામાં આજુબાજુની બધી વસ્તુઓ ચાંદી જેવી દેખાય છે.",
     "pūnamnā ajvāḷāmāṁ ājubājunī badhī vastuo cāndī jevī dekhāy che. — In the full moon’s light everything around looks like silver."
    ],
    [
     "અને તેમાં રૂના પોલ જેવાં દેખાતાં ચમકીલાં સફેદ વાદળો છે.",
     "ane temāṁ rūnā pol jevāṁ dekhātāṁ camkīlāṁ saphed vādḷo che. — And in it there are bright white clouds that look like cotton balls."
    ],
    [
     "એની ટ્રેન તો આખા ઓટલા જેટલી લાંબી હતી!",
     "enī ṭren to ākhā oṭlā jeṭlī lāmbī hatī! — Her train was as long as the whole verandah!"
    ],
    [
     "અમને શોધતા હોય તેવું લાગે છે.",
     "amne śodhtā hoy tevuṁ lāge che. — It seems he is looking for us."
    ],
    [
     "અમારા જેવાં નાનાં બાળકો માટે તે એક નાની શાળા છે.",
     "amārā jevāṁ nānāṁ bāḷko māṭe te ek nānī śāḷā che. — It is a small school for little children like us."
    ],
    [
     "તે રીતે તે બધું સારું દેખાય છે.",
     "te rīte te badhuṁ sāruṁ dekhāy che. — It all looks good that way."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: It seems he is looking for us. (respectful “he”; leave the pronoun out)",
     [
      "અમને શોધતા હોય તેવું લાગે છે.",
      "અમને શોધતા હોય એવું લાગે છે."
     ]
    ],
    [
     "Say in Gujarati: It all looks good that way. (that way: તે રીતે)",
     [
      "તે રીતે તે બધું સારું દેખાય છે.",
      "તે રીતે બધું સારું દેખાય છે."
     ]
    ],
    [
     "Say in Gujarati: little children like us",
     [
      "અમારા જેવાં નાનાં બાળકો",
      "અમારા જેવા નાના બાળકો"
     ]
    ],
    [
     "Write the missing word, “like”: બધી વસ્તુઓ ચાંદી ___ દેખાય છે.",
     [
      "જેવી"
     ]
    ],
    [
     "Write the missing word, “as … as”: ટ્રેન આખા ઓટલા ___ લાંબી હતી.",
     [
      "જેટલી"
     ]
    ]
   ],
   "mistake": [
    "ટ્રેન આખા ઓટલા જેટલો લાંબી હતી.",
    "ટ્રેન આખા ઓટલા જેટલી લાંબી હતી.",
    "જેટલું matches the thing being measured: ટ્રેન is feminine, so જેટલી લાંબી."
   ]
  },
  "dialogue": {
   "title": "Under the full moon",
   "lines": [
    [
     "A",
     "આજે આકાશ કેવું દેખાય છે?",
     "āje ākāś kevuṁ dekhāy che? — How does the sky look today?"
    ],
    [
     "B",
     "ખૂબ સુંદર. વાદળો રૂ જેવાં સફેદ છે.",
     "khūb sundar. vādḷo rū jevāṁ saphed che. — Very beautiful. The clouds are white like cotton."
    ],
    [
     "A",
     "અને નદીની રેતી?",
     "ane nadīnī retī? — And the sand of the river?"
    ],
    [
     "B",
     "રેતી ચાંદી જેવી દેખાય છે.",
     "retī cāndī jevī dekhāy che. — The sand looks like silver."
    ],
    [
     "A",
     "ત્યાં કોઈ છે?",
     "tyāṁ koī che? — Is someone there?"
    ],
    [
     "B",
     "હા, અમને શોધતા હોય તેવું લાગે છે.",
     "hā, amne śodhtā hoy tevuṁ lāge che. — Yes, it seems he is looking for us."
    ],
    [
     "A",
     "એ કોણ હશે?",
     "e koṇ haśe? — Who could it be?"
    ],
    [
     "B",
     "મારા દાદાજી જેવા લાગે છે.",
     "mārā dādājī jevā lāge che. — He looks like my grandfather."
    ]
   ],
   "qs": [
    {
     "q": "What does the sand look like?",
     "a": [
      "silver",
      "like silver"
     ]
    },
    {
     "q": "Who does the person look like?",
     "a": [
      "the speaker’s grandfather",
      "grandfather",
      "his grandfather",
      "her grandfather",
      "my grandfather"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend (80–100 words) describing a place you love at night or in one season: what it looks like, what you compare it with, how it feels. End by inviting your friend.",
   "sub": "A good answer has at least two comparisons with a correctly agreeing જેવું, one impression with લાગે છે or દેખાય છે, and an invitation.",
   "use": [
    "ચાંદી",
    "વાદળો",
    "રેતી"
   ],
   "model": [
    "પ્રિય મિત્ર, કેમ છો? હું મારા આખા કુટુંબ સાથે અહીં રહું છું. અમારું ગામ નાનું છે, પણ પૂનમના અજવાળામાં તે ખૂબ સુંદર દેખાય છે. આકાશમાં રૂ જેવાં સફેદ વાદળો હોય છે. આજુબાજુની બધી વસ્તુઓ ચાંદી જેવી દેખાય છે. નદીની રેતી પણ ચાંદી જેવી લાગે છે. આસપાસ ખૂબ જ શાંતિ હોય છે અને સહેજ પણ અવાજ થતો નથી. મારા દાદાજી અમને વાર્તા કહે છે અને અમને ગરમાગરમ ખીર મળે છે. મને તો લાગે છે કે આખી દુનિયામાં અમારું ગામ સહુથી સરસ છે! તમે મારા ઘરે જરૂર આવજો, મને મળવા. જલદી આવજો.",
    "જેવાં matches વાદળો and જેવી matches રેતી; the model ends with a warm invitation."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite and informal requests: આવજે or આવજો",
  "goal": "Ask, invite and tell people to do things in the right register, and switch when you turn to someone else.",
  "can": [
   "Ask politely with મહેરબાની કરીને … ખોલો",
   "Invite with polite આવજો and informal આવજે",
   "Switch between તું and તમે commands in one conversation"
  ],
  "words": [
   [
    "મહેરબાની કરીને",
    "please",
    "phrase",
    "maherbānī karīne"
   ],
   [
    "બારણું",
    "door",
    "n",
    "bārṇũ"
   ],
   [
    "ખોલો",
    "open (polite command)",
    "v",
    "kholo"
   ],
   [
    "જાઓ",
    "go (polite command)",
    "v",
    "jāo"
   ],
   [
    "જા",
    "go (informal command)",
    "v",
    "jā"
   ],
   [
    "જરૂર",
    "certainly, do (come)",
    "adv",
    "jarūr"
   ],
   [
    "મળવા",
    "in order to meet",
    "v",
    "maḷvā"
   ],
   [
    "આવજે",
    "do come (informal)",
    "v",
    "āvje"
   ],
   [
    "ફરી વાર",
    "again",
    "phrase",
    "pharī vār"
   ],
   [
    "ઝડપ",
    "speed, hurry",
    "n",
    "jhaḍap"
   ],
   [
    "ઘોંઘાટ",
    "noise, racket",
    "n",
    "ghoṅghāṭ"
   ],
   [
    "સાંભળ",
    "listen (informal command)",
    "v",
    "sāmbhaḷ"
   ],
   [
    "થોડું",
    "a little",
    "adv",
    "thoṛũ"
   ],
   [
    "રમત",
    "game",
    "n",
    "ramat"
   ]
  ],
  "grammar": {
   "title": "Two registers for requests: -ો and -જો, bare verb and -જે",
   "summary": "તમે મારા ઘરે જરૂર આવજો, મને મળવા. is a polite “Do come to my house to see me.”",
   "body": [
    "To a friend or a child (તું), the bare verb is the command: **સાંભળ**. (Listen.) ઘોંઘાટ બંધ **કર** (Stop the noise.) To a stranger, an elder or several people (તમે), add -ો: ઝડપ **કરો** (Hurry up.) Compare **જાઓ** with **જા** (go).",
    "**મહેરબાની કરીને** makes a request softer. With someone you do not know well it goes with the તમે form: મહેરબાની કરીને થોડું વધારે બારણું **ખોલો**. (Please open the door a little more.)",
    "For something to be done later, such as an invitation, Gujarati has a second pair: polite **-જો** and informal **-જે**. તમે મારા ઘરે જરૂર **આવજો**, મને મળવા. (You must come and visit my home.) ફરી વાર **આવજે**! (Come again!, to a friend or child)",
    "Keep one register for one person, but change at once when you turn to someone else: તમે … આવજો to the guest, ઘોંઘાટ બંધ કર to your little brother."
   ],
   "ex": [
    [
     "મહેરબાની કરીને થોડું વધારે બારણું ખોલો.",
     "maherbānī karīne thoḍuṁ vadhāre bārṇuṁ kholo. — Please open the door a little more. (polite)"
    ],
    [
     "તમે મારા ઘરે જરૂર આવજો, મને મળવા.",
     "tame mārā ghare jarūr āvjo, mane maḷvā. — You must come and visit my home. (polite)"
    ],
    [
     "ફરી વાર આવજે!",
     "pharī vār āvje! — Come again! (informal)"
    ],
    [
     "ઝડપ કરો",
     "jhaḍap karo — Hurry up. (polite or to several people)"
    ],
    [
     "ઘોંઘાટ બંધ કર",
     "ghoṅghāṭ bandh kar — Stop the noise. (informal)"
    ],
    [
     "એક દિવસ ગોલુએ કહ્યું, “ચાલ, આજે આપણે નવી રમત રમીએ.”",
     "ek divas golue kahyuṁ, “cāl, āje āpṇe navī ramat ramīe.” — One day Golu said, “Come on, let’s play a new game today.” (informal)"
    ]
   ],
   "drills": [
    [
     "To a neighbour you do not know well: Please open the door a little more.",
     [
      "મહેરબાની કરીને થોડું વધારે બારણું ખોલો.",
      "મહેરબાની કરીને બારણું થોડું વધારે ખોલો."
     ]
    ],
    [
     "To a child who is leaving: Come again!",
     [
      "ફરી વાર આવજે!",
      "ફરી આવજે!"
     ]
    ],
    [
     "To your teacher: Do come to my house. (certainly: જરૂર)",
     [
      "તમે મારા ઘરે જરૂર આવજો.",
      "મારા ઘરે જરૂર આવજો."
     ]
    ],
    [
     "To your little brother: Stop the noise.",
     [
      "ઘોંઘાટ બંધ કર."
     ]
    ],
    [
     "To a group of visitors: Hurry up.",
     [
      "ઝડપ કરો."
     ]
    ],
    [
     "Change to the polite form: જા.",
     [
      "જાઓ."
     ]
    ]
   ],
   "mistake": [
    "તમે બારણું ખોલ.",
    "તમે બારણું ખોલો.",
    "With તમે the command needs -ો; the bare verb ખોલ belongs to તું."
   ]
  },
  "dialogue": {
   "title": "A visitor at the door",
   "lines": [
    [
     "A",
     "મહેરબાની કરીને બારણું ખોલો.",
     "maherbānī karīne bārṇuṁ kholo. — Please open the door."
    ],
    [
     "B",
     "આવો, બેસો. મનુ, ઘોંઘાટ બંધ કર!",
     "āvo, beso. manu, ghoṅghāṭ bandh kar! — Come in, sit down. Manu, stop the noise!"
    ],
    [
     "A",
     "તમારા દાદાજી ક્યાં છે?",
     "tamārā dādājī kyāṁ che? — Where is your grandfather?"
    ],
    [
     "B",
     "દાદાજી બહાર છે. મનુ, બહાર જા!",
     "dādājī bahār che. manu, bahār jā! — Grandfather is outside. Manu, go outside!"
    ],
    [
     "A",
     "તો હું જાઉં. તમે મારા ઘરે જરૂર આવજો.",
     "to huṁ jāuṁ. tame mārā ghare jarūr āvjo. — Then I’ll be going. Do come to my house."
    ],
    [
     "B",
     "આભાર. તમે પણ ફરી વાર આવજો.",
     "ābhār. tame paṇ pharī vār āvjo. — Thank you. Do come again, you too."
    ],
    [
     "A",
     "આવજો! મનુ, તું પણ આવજે!",
     "āvjo! manu, tuṁ paṇ āvje! — Goodbye! Manu, you come too!"
    ]
   ],
   "qs": [
    {
     "q": "Which form does the visitor use to invite little Manu: આવજો or આવજે?",
     "a": [
      "આવજે",
      "avje",
      "āvje"
     ]
    },
    {
     "q": "Where is the grandfather?",
     "a": [
      "outside",
      "he is outside"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are at an elderly neighbour’s house for the first time and the door is half shut. Ask her to open it.",
    "criteria": [
     "Uses the polite command ખોલો",
     "Adds મહેરબાની કરીને"
    ],
    "model": [
     "મહેરબાની કરીને બારણું ખોલો.",
     "maherbānī karīne bārṇuṁ kholo. — Please open the door."
    ],
    "evidence": [
     "મહેરબાની કરીને થોડું વધારે બારણું ખોલો.",
     "maherbānī karīne thoḍuṁ vadhāre bārṇuṁ kholo. — Please open the door a little more."
    ]
   },
   {
    "prompt": "Your eight-year-old cousin is going home after a visit. Tell him warmly to come again.",
    "criteria": [
     "Uses the informal -જે form",
     "Does not use the polite આવજો"
    ],
    "model": [
     "ફરી આવજે!",
     "pharī āvje! — Come again!"
    ],
    "evidence": [
     "ફરી વાર આવજે!",
     "pharī vār āvje! — Come again!"
    ]
   },
   {
    "prompt": "Your teacher is leaving after tea at your home while your little brother shouts in the next room. Invite the teacher to come again, then turn and tell your brother to stop the noise.",
    "criteria": [
     "Invites the teacher with તમે and આવજો",
     "Tells the brother with the bare command કર",
     "Changes register between the two sentences"
    ],
    "model": [
     "તમે ફરી વાર જરૂર આવજો. મનુ, ઘોંઘાટ બંધ કર!",
     "tame pharī vār jarūr āvjo. manu, ghoṅghāṭ bandh kar! — Do come again. Manu, stop the noise!"
    ],
    "evidence": [
     "તમે મારા ઘરે જરૂર આવજો, મને મળવા.",
     "tame mārā ghare jarūr āvjo, mane maḷvā. — You must come and visit my home."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal respect: speaking about elders and leaders",
  "goal": "Speak and write respectfully about a person who is not there, and drop back to the plain form for a child or close friend.",
  "can": [
   "Use the respectful plural: વડાપ્રધાન હતા, માસા આવી ગયા છે",
   "Contrast respectful તેમણે with plain તેણે",
   "Switch register when you move from an elder to a child"
  ],
  "words": [
   [
    "વડાપ્રધાન",
    "prime minister",
    "n",
    "vaḍāpradhān"
   ],
   [
    "રાષ્ટ્રપતિ",
    "president (of a country)",
    "n",
    "rāṣṭrapti"
   ],
   [
    "રાજા",
    "king",
    "n",
    "rājā"
   ],
   [
    "નેતા",
    "leader",
    "n",
    "netā"
   ],
   [
    "પ્રથમ",
    "first",
    "adj",
    "pratham"
   ],
   [
    "ચોથા",
    "fourth (respectful or oblique form)",
    "adj",
    "cothā"
   ],
   [
    "વંશના",
    "of the dynasty",
    "n",
    "vaṁśnā"
   ],
   [
    "પ્રતિષ્ઠિત",
    "distinguished, respected",
    "adj",
    "pratiṣṭhit"
   ],
   [
    "તેમણે",
    "he, she (respectful; subject of a past transitive verb)",
    "pron",
    "temṇe"
   ],
   [
    "તેણે",
    "he, she (plain; subject of a past transitive verb)",
    "pron",
    "teṇe"
   ],
   [
    "માસા",
    "uncle (mother’s sister’s husband)",
    "n",
    "māsā"
   ],
   [
    "પિતાજી",
    "father (respectful)",
    "n",
    "pitājī"
   ],
   [
    "અવસાન",
    "death, passing (formal)",
    "n",
    "avsān"
   ],
   [
    "અકસ્માતમાં",
    "in an accident",
    "n",
    "akasmātmāṁ"
   ],
   [
    "ટિકિટો",
    "stamps; tickets",
    "n",
    "ṭikiṭo"
   ]
  ],
  "grammar": {
   "title": "The respectful plural for one person",
   "summary": "જવાહરલાલ નેહરુ ભારતના પ્રથમ વડાપ્રધાન હતા. uses plural હતા for one respected man.",
   "body": [
    "One respected person takes plural agreement. Compare જવાહરલાલ નેહરુ ભારતના પ્રથમ વડાપ્રધાન **હતા** with the plain singular in a news item: ઝાયત અકસ્માતમાં સહીસલામત **રહ્યો હતો**. (Zayat was unhurt in the accident.)",
    "Possessives and adjectives follow: **મારા** માસા પણ આવી **ગયા** છે (my uncle has come too), not the singular મારો and ગયો. A respected woman can take the -ાં ending: મારા દાદીમા એમની પાછળ જ **ચાલ્યાં** આવે છે. (My grandmother is coming right behind him.)",
    "The pronouns change too. Respectful **તેમણે**: **તેમણે** સ્વીડનની અને બીજા 28 દેશોની 1,000 કરતાં વધારે ટિકિટો બનાવી. (He produced over 1,000 stamps for Sweden and 28 other countries.) Plain **તેણે**: **તેણે** પોતાના ભાઈને બચાવવા લોહી આપ્યું. (He gave blood to save his brother.)",
    "Formal writing also chooses its words: **અવસાન પામ્યા** (passed away) in તેઓ મંગળવારે ઓસાકામાં અવસાન પામ્યા."
   ],
   "ex": [
    [
     "જવાહરલાલ નેહરુ ભારતના પ્રથમ વડાપ્રધાન હતા.",
     "javāharlāl nehru bhāratnā pratham vaḍāpradhān hatā. — Jawaharlal Nehru was the first prime minister of India."
    ],
    [
     "રાજા સેજોંગ જોસન વંશના ચોથા રાજા હતા અને તેઓ સૌથી વધુ પ્રતિષ્ઠિત હતા.",
     "rājā sejoṅg josan vaṁśnā cothā rājā hatā ane teo sauthī vadhu pratiṣṭhit hatā. — King Sejong was the fourth king of the Joseon dynasty and was the most highly regarded."
    ],
    [
     "એમના પાતળા પતિદેવ - મારા માસા પણ આવી ગયા છે.",
     "emnā pātḷā patidev - mārā māsā paṇ āvī gayā che. — Her thin husband, my uncle, has come too."
    ],
    [
     "મારા દાદીમા એમની પાછળ જ ચાલ્યાં આવે છે.",
     "mārā dādīmā emnī pāchaḷ ja cālyāṁ āve che. — My grandmother is coming right behind him."
    ],
    [
     "તેઓ મંગળવારે ઓસાકામાં અવસાન પામ્યા.",
     "teo maṅgaḷvāre osākāmāṁ avsān pāmyā. — He passed away in Osaka on Tuesday."
    ],
    [
     "ઝાયત અકસ્માતમાં સહીસલામત રહ્યો હતો.",
     "jhāyat akasmātmāṁ sahīsalāmat rahyo hato. — Zayat was unhurt in the accident. (plain singular)"
    ]
   ],
   "drills": [
    [
     "In a formal talk: Jawaharlal Nehru was the first prime minister of India.",
     [
      "જવાહરલાલ નેહરુ ભારતના પ્રથમ વડાપ્રધાન હતા."
     ]
    ],
    [
     "Respectfully: My uncle (માસા) has come too.",
     [
      "મારા માસા પણ આવી ગયા છે."
     ]
    ],
    [
     "Formally: He passed away on Tuesday. (Use તેઓ and અવસાન.)",
     [
      "તેઓ મંગળવારે અવસાન પામ્યા."
     ]
    ],
    [
     "Give the respectful counterpart of તેણે.",
     [
      "તેમણે",
      "એમણે"
     ]
    ],
    [
     "Write the missing word, “was”, respectfully: રાજા સેજોંગ ચોથા રાજા ___.",
     [
      "હતા"
     ]
    ]
   ],
   "mistake": [
    "મારા દાદાજી આવી ગયો છે.",
    "મારા દાદાજી આવી ગયા છે.",
    "Respectful મારા needs the plural verb ગયા; plural and singular agreement cannot be mixed for one person."
   ]
  },
  "dialogue": {
   "title": "Talking about the family",
   "lines": [
    [
     "A",
     "તમારા દાદાજી શું કામ કરતા હતા?",
     "tamārā dādājī śuṁ kām kartā hatā? — What work did your grandfather do?"
    ],
    [
     "B",
     "તેઓ શિક્ષક હતા.",
     "teo śikṣak hatā. — He was a teacher."
    ],
    [
     "A",
     "અને તમારા પિતાજી?",
     "ane tamārā pitājī? — And your father?"
    ],
    [
     "B",
     "મારા પિતાજી પણ શિક્ષક છે. તેમણે એક પુસ્તક લખ્યું છે.",
     "mārā pitājī paṇ śikṣak che. temṇe ek pustak lakhyuṁ che. — My father is a teacher too. He has written a book."
    ],
    [
     "A",
     "એ પુસ્તક કોના વિશે છે?",
     "e pustak konā viśe che? — Who is that book about?"
    ],
    [
     "B",
     "ભારતના પ્રથમ રાષ્ટ્રપતિ વિશે. તેઓ એક પ્રતિષ્ઠિત નેતા હતા.",
     "bhāratnā pratham rāṣṭrapati viśe. teo ek pratiṣṭhit netā hatā. — About the first president of India. He was a distinguished leader."
    ],
    [
     "A",
     "અને તમારો નાનો ભાઈ ક્યાં છે?",
     "ane tamāro nāno bhāī kyāṁ che? — And where is your little brother?"
    ],
    [
     "B",
     "એ બહાર ગયો છે.",
     "e bahār gayo che. — He has gone out."
    ]
   ],
   "qs": [
    {
     "q": "Who is the father’s book about?",
     "a": [
      "the first president of India",
      "India’s first president",
      "the first Indian president"
     ]
    },
    {
     "q": "Is the little brother spoken of with the respectful or the plain form?",
     "a": [
      "plain",
      "the plain form",
      "plain form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are giving a short formal talk at a school about Jawaharlal Nehru. Say who he was and that he was a distinguished leader.",
    "criteria": [
     "Uses plural હતા for one person",
     "Uses the respectful pronoun તેઓ"
    ],
    "model": [
     "જવાહરલાલ નેહરુ ભારતના પ્રથમ વડાપ્રધાન હતા. તેઓ પ્રતિષ્ઠિત નેતા હતા.",
     "javāharlāl nehru bhāratnā pratham vaḍāpradhān hatā. teo pratiṣṭhit netā hatā. — Jawaharlal Nehru was the first prime minister of India. He was a distinguished leader."
    ],
    "evidence": [
     "રાજા સેજોંગ જોસન વંશના ચોથા રાજા હતા અને તેઓ સૌથી વધુ પ્રતિષ્ઠિત હતા.",
     "rājā sejoṅg josan vaṁśnā cothā rājā hatā ane teo sauthī vadhu pratiṣṭhit hatā. — King Sejong was the fourth king of the Joseon dynasty and was the most highly regarded."
    ]
   },
   {
    "prompt": "At a family wedding an older guest asks who has arrived. Tell her that your uncle (માસા) has come, and that your little brother has come too.",
    "criteria": [
     "Uses મારા … આવી ગયા છે for the uncle",
     "Uses singular મારો … આવી ગયો છે for the little brother",
     "Changes register between the two people"
    ],
    "model": [
     "મારા માસા આવી ગયા છે. મારો નાનો ભાઈ પણ આવી ગયો છે.",
     "mārā māsā āvī gayā che. māro nāno bhāī paṇ āvī gayo che. — My uncle has come. My little brother has come too."
    ],
    "evidence": [
     "એમના પાતળા પતિદેવ - મારા માસા પણ આવી ગયા છે.",
     "emnā pātḷā patidev - mārā māsā paṇ āvī gayā che. — Her thin husband, my uncle, has come too."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "રંધાય છે, જઈ શકાય છે: what is done and can be done",
  "goal": "Give information without naming who does it, as in guides and descriptions of places.",
  "can": [
   "Say what is done with રંધાય છે and યોજાય છે",
   "Say what one can do with જઈ શકાય છે and જોડી શકાય",
   "Say what cannot be done with ખરીદી શકાતું નથી"
  ],
  "words": [
   [
    "રસોઈ",
    "cooking, food",
    "n",
    "rasoī"
   ],
   [
    "સ્વાદિષ્ટ",
    "tasty",
    "adj",
    "svādiṣṭ"
   ],
   [
    "રંધાય",
    "is cooked",
    "v",
    "randhāy"
   ],
   [
    "યોજાય",
    "is held, takes place",
    "v",
    "yojāy"
   ],
   [
    "શકાય",
    "can be (done)",
    "v",
    "śakāy"
   ],
   [
    "રિક્ષા",
    "rickshaw",
    "n",
    "rikṣā"
   ],
   [
    "ખાનગી",
    "private",
    "adj",
    "khāngī"
   ],
   [
    "વાહનમાં",
    "by vehicle, in a vehicle",
    "n",
    "vāhanmāṁ"
   ],
   [
    "તેમજ",
    "as well as",
    "conj",
    "temaj"
   ],
   [
    "સરળતાથી",
    "easily",
    "adv",
    "saraḷtāthī"
   ],
   [
    "તળાવની",
    "of the lake (feminine)",
    "n",
    "taḷāvnī"
   ],
   [
    "પ્રખ્યાત",
    "famous",
    "adj",
    "prakhyāt"
   ],
   [
    "ઋતુમાં",
    "in the season",
    "n",
    "r̥tumāṁ"
   ],
   [
    "પ્રાચીન",
    "ancient",
    "adj",
    "prācīn"
   ],
   [
    "તુલના",
    "comparison",
    "n",
    "tulnā"
   ],
   [
    "પ્રતિબંધોનો",
    "of restrictions, of sanctions",
    "n",
    "pratibandhono"
   ]
  ],
  "grammar": {
   "title": "Impersonal -ાય and શકાય",
   "summary": "રસોડામાં સ્વાદિષ્ટ રસોઈ રંધાય છે. means “Tasty food is cooked in the kitchen.”",
   "body": [
    "Some verbs have a form in **-ાય** that says what is done without naming the doer: રસોડામાં સ્વાદિષ્ટ રસોઈ **રંધાય છે**. (Tasty food is cooked in the kitchen.) પ્રખ્યાત ‘બોટ રેસ’ **યોજાય છે** (the famous boat races are held).",
    "**શકાય** after a verb means “can be done” or “one can”: રિક્ષા તેમજ ખાનગી વાહનમાં પણ **જઈ શકાય** છે (one can also go by rickshaw or private vehicle). It works even with “go”, where English has no passive.",
    "In guides and reference writing છે can be left out after શકાય: આ સ્થળની મુલાકાતને સરળતાથી તળાવની બોટ મુસાફરી સાથે **જોડી શકાય**. (A visit to the site can easily be combined with a boat trip on the lake.)",
    "The negative is **શકાતું નથી**: નવા હવાઈ જહાજને **ખરીદી શકાતું નથી** (new aircraft cannot be purchased)."
   ],
   "ex": [
    [
     "રસોડામાં સ્વાદિષ્ટ રસોઈ રંધાય છે.",
     "rasoḍāmāṁ svādiṣṭ rasoī randhāy che. — Tasty food is cooked in the kitchen."
    ],
    [
     "આ જ સમયે કેરળમાં પ્રખ્યાત ‘બોટ રેસ’ યોજાય છે.",
     "ā ja samaye keraḷmāṁ prakhyāt ‘boṭ res’ yojāy che. — At this same time the famous boat races are held in Kerala."
    ],
    [
     "આ સિવાય રિક્ષા તેમજ ખાનગી વાહનમાં પણ જઈ શકાય છે.",
     "ā sivāy rikṣā temaj khāngī vāhanmāṁ paṇ jaī śakāy che. — Apart from this, one can also go by rickshaw or private vehicle."
    ],
    [
     "આ સ્થળની મુલાકાતને સરળતાથી તળાવની બોટ મુસાફરી સાથે જોડી શકાય.",
     "ā sthaḷnī mulākātne saraḷtāthī taḷāvnī boṭ musāpharī sāthe joḍī śakāy. — A visit to the site can easily be combined with a boat trip on the lake."
    ],
    [
     "સંસ્કૃત એક પ્રાચીન ભાષા છે અને તેની યુરોપમાં બોલાતી લેટિન ભાષા સાથે તુલના કરી શકાય એમ છે.",
     "saṁskr̥t ek prācīn bhāṣā che ane tenī yuropmāṁ bolātī leṭin bhāṣā sāthe tulnā karī śakāy em che. — Sanskrit is an ancient language and is comparable to the Latin spoken in Europe."
    ],
    [
     "આંતરરાષ્ટ્રીય પ્રતિબંધોનો અર્થ એવો થાય છે કે નવા હવાઈ જહાજને ખરીદી શકાતું નથી.",
     "āntarrāṣṭrīy pratibandhono arth evo thāy che ke navā havāī jahājne kharīdī śakātuṁ nathī. — International sanctions mean that new aircraft cannot be purchased."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: Tasty food is cooked in the kitchen.",
     [
      "રસોડામાં સ્વાદિષ્ટ રસોઈ રંધાય છે."
     ]
    ],
    [
     "Say with શકાય: One can go by private vehicle.",
     [
      "ખાનગી વાહનમાં જઈ શકાય છે.",
      "ખાનગી વાહનમાં જઈ શકાય."
     ]
    ],
    [
     "Write the missing word, “are held”: આ જ સમયે પ્રખ્યાત ‘બોટ રેસ’ ___ છે.",
     [
      "યોજાય"
     ]
    ],
    [
     "Say with શકાતું નથી: It cannot be purchased.",
     [
      "ખરીદી શકાતું નથી.",
      "તે ખરીદી શકાતું નથી.",
      "તેને ખરીદી શકાતું નથી."
     ]
    ],
    [
     "Say with શકાય: One can easily go there.",
     [
      "ત્યાં સરળતાથી જઈ શકાય છે.",
      "સરળતાથી ત્યાં જઈ શકાય છે.",
      "ત્યાં સરળતાથી જઈ શકાય."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How does one get there?",
   "lines": [
    [
     "A",
     "તળાવ સુધી કેવી રીતે જઈ શકાય?",
     "taḷāv sudhī kevī rīte jaī śakāy? — How can one get to the lake?"
    ],
    [
     "B",
     "બસમાં સરળતાથી જઈ શકાય છે.",
     "basmāṁ saraḷtāthī jaī śakāy che. — One can easily go by bus."
    ],
    [
     "A",
     "બસ સિવાય?",
     "bas sivāy? — Apart from the bus?"
    ],
    [
     "B",
     "રિક્ષા તેમજ ખાનગી વાહનમાં પણ જઈ શકાય છે.",
     "rikṣā temaj khāngī vāhanmāṁ paṇ jaī śakāy che. — One can also go by rickshaw or private vehicle."
    ],
    [
     "A",
     "ત્યાં શું જોઈ શકાય?",
     "tyāṁ śuṁ joī śakāy? — What can one see there?"
    ],
    [
     "B",
     "ત્યાં એક પ્રાચીન મંદિર છે.",
     "tyāṁ ek prācīn mandir che. — There is an ancient temple there."
    ],
    [
     "A",
     "ત્યાં સારું ભોજન મળે છે?",
     "tyāṁ sāruṁ bhojan maḷe che? — Is good food available there?"
    ],
    [
     "B",
     "હા, ત્યાં સ્વાદિષ્ટ રસોઈ રંધાય છે.",
     "hā, tyāṁ svādiṣṭ rasoī randhāy che. — Yes, tasty food is cooked there."
    ]
   ],
   "qs": [
    {
     "q": "Name one way to reach the lake apart from the bus.",
     "a": [
      "rickshaw",
      "by rickshaw",
      "private vehicle",
      "by private vehicle",
      "rickshaw or private vehicle"
     ]
    },
    {
     "q": "What can one see there?",
     "a": [
      "an ancient temple",
      "a temple",
      "temple"
     ]
    }
   ]
  },
  "text": {
   "title": "તળાવની મુલાકાત",
   "kind": "Article",
   "paras": [
    [
     "આ ગામ પાસે એક પ્રખ્યાત તળાવ છે. ત્યાં બસમાં સરળતાથી જઈ શકાય છે. આ સિવાય રિક્ષા તેમજ ખાનગી વાહનમાં પણ જઈ શકાય છે.",
     "ā gām pāse ek prakhyāt taḷāv che. tyāṁ basmāṁ saraḷtāthī jaī śakāy che. ā sivāy rikṣā temaj khāngī vāhanmāṁ paṇ jaī śakāy che. — Near this village there is a famous lake. One can easily go there by bus. Apart from this, one can also go by rickshaw or private vehicle."
    ],
    [
     "ગામના લોકોનો મુખ્ય વ્યવસાય ખેતી છે. અહીં સ્વાદિષ્ટ રસોઈ રંધાય છે. પ્રાચીન મંદિરની મુલાકાતને સરળતાથી તળાવની બોટ મુસાફરી સાથે જોડી શકાય.",
     "gāmnā lokono mukhya vyavsāy khetī che. ahīṁ svādiṣṭ rasoī randhāy che. prācīn mandirnī mulākātne saraḷtāthī taḷāvnī boṭ musāpharī sāthe joḍī śakāy. — The main occupation of the village people is farming. Tasty food is cooked here. A visit to the ancient temple can easily be combined with a boat trip on the lake."
    ],
    [
     "આ ઋતુમાં ઘણા બધા તહેવારો આવે છે. આ જ સમયે અહીં ‘બોટ રેસ’ યોજાય છે. પર્યટકો માટે પણ આ ગામ આકર્ષણનું કેન્દ્ર છે.",
     "ā r̥tumāṁ ghaṇā badhā tahevāro āve che. ā ja samaye ahīṁ ‘boṭ res’ yojāy che. paryaṭko māṭe paṇ ā gām ākarṣaṇnuṁ kendra che. — There are many festivals in this season. At this same time a boat race is held here. For tourists too, this village is a centre of attraction."
    ]
   ],
   "qs": [
    {
     "q": "What is the main occupation of the village?",
     "a": [
      "farming",
      "agriculture"
     ]
    },
    {
     "q": "What can be combined with a visit to the temple?",
     "a": [
      "a boat trip on the lake",
      "a boat trip",
      "boat trip"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "હશે, હોવા જોઈએ, સંભાવના છે: drawing conclusions",
  "goal": "Say how likely something is and what must have happened, using the evidence you have.",
  "can": [
   "Guess with હશે: એ શું હશે?",
   "Conclude with … આવ્યા હોવા જોઈએ",
   "Report likelihood with સંભાવના છે, અંદાજ છે and શક્ય છે કે … હોય"
  ],
  "words": [
   [
    "હશે",
    "will be; must be, probably is",
    "v",
    "haśe"
   ],
   [
    "સંભાવના",
    "likelihood",
    "n",
    "sambhāvnā"
   ],
   [
    "શક્ય",
    "possible",
    "adj",
    "śakya"
   ],
   [
    "અંદાજ",
    "estimate",
    "n",
    "andāj"
   ],
   [
    "પૂરના",
    "of the flood",
    "n",
    "pūrnā"
   ],
   [
    "કાંઠે",
    "on the bank, on the shore",
    "adv",
    "kāṇṭhe"
   ],
   [
    "સાપ",
    "snake",
    "n",
    "sāp"
   ],
   [
    "ગઈ રાતે",
    "last night",
    "phrase",
    "gaī rāte"
   ],
   [
    "વંટોળિયો",
    "typhoon, whirlwind",
    "n",
    "vaṇṭoḷiyo"
   ],
   [
    "ઝડપે",
    "at a speed",
    "n",
    "jhaḍpe"
   ],
   [
    "મૃતકોની",
    "of the dead",
    "n",
    "mr̥tkonī"
   ],
   [
    "ઓછામાં ઓછી",
    "at least (feminine)",
    "phrase",
    "ochāmāṁ ochī"
   ],
   [
    "વાનગીઓ",
    "dishes (food)",
    "n",
    "vāngīo"
   ],
   [
    "ચૂંટણીમાં",
    "in the election",
    "n",
    "cūṇṭaṇīmāṁ"
   ],
   [
    "ખેતરમાં",
    "in the field",
    "n",
    "khetarmāṁ"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability: હશે, હોવા જોઈએ, સંભાવના છે",
   "summary": "તેઓ … ઘસડાઈ આવ્યા હોવા જોઈએ means “they must have been washed ashore”.",
   "body": [
    "The future **હશે** also makes a guess about now: એ શું **હશે**? (What could it be?) મને લાગે છે તેમાં ભાવતી વાનગીઓ ઘણી **હશે**. (I think there must be many tasty dishes in it.)",
    "For a firm conclusion about the past, this unit’s model is a past participle with **હોવા જોઈએ**: ગઈ રાતે પૂરના પાણીની સાથે સાથે તેઓ નદીના કાંઠે ઘસડાઈ **આવ્યા હોવા જોઈએ**. Jadav did not see it happen; he concludes it from the snakes on the bank.",
    "News and reports use nouns. **-વાની સંભાવના છે** (is likely to): જે વધવાની **સંભાવના છે** (which is likely to rise). **-વાનો અંદાજ છે** (is estimated to): ચીન તરફ જવાનો **અંદાજ છે**.",
    "After **શક્ય છે કે** (it is possible that), a past event ends in હોય: **શક્ય છે કે** નોટેશનનો માત્ર લેબલ તરીકે ઉમેરો કરવામાં આવ્યો **હોય**. (It is possible that the notation was added simply as a label.)"
   ],
   "ex": [
    [
     "મને લાગે છે તેમાં ભાવતી વાનગીઓ ઘણી હશે.",
     "mane lāge che temāṁ bhāvtī vāngīo ghaṇī haśe. — I think there must be many tasty dishes in it."
    ],
    [
     "ગઈ રાતે પૂરના પાણીની સાથે સાથે તેઓ નદીના કાંઠે ઘસડાઈ આવ્યા હોવા જોઈએ, જાદવે વિચાર્યું.",
     "gaī rāte pūrnā pāṇīnī sāthe sāthe teo nadīnā kāṇṭhe ghasḍāī āvyā hovā joīe, jādve vicāryuṁ. — Last night’s flood waters must have washed them up on the river bank, Jadav thought."
    ],
    [
     "મૃતકોની સંખ્યા ઓછામાં ઓછી 15 છે, જે વધવાની સંભાવના છે.",
     "mr̥tkonī saṅkhyā ochāmāṁ ochī 15 che, je vadhvānī sambhāvnā che. — The number of dead is at least 15, and is likely to rise."
    ],
    [
     "વંટોળિયો અગિયાર કિલોમીટર પ્રતિ કલાકની ઝડપે ચીન તરફ જવાનો અંદાજ છે.",
     "vaṇṭoḷiyo agiyār kilomīṭar prati kalāknī jhaḍpe cīn taraph javāno andāj che. — The typhoon is estimated to be moving toward China at eleven kilometres per hour."
    ],
    [
     "તેથી, શક્ય છે કે નોટેશનનો માત્ર લેબલ તરીકે ઉમેરો કરવામાં આવ્યો હોય.",
     "tethī, śakya che ke noṭeśanno mātra lebal tarīke umero karvāmāṁ āvyo hoy. — So it is possible that the notation was added simply as a label."
    ],
    [
     "એના 2016ની ચૂંટણીમાં રાષ્ટ્રપતિ પદ માટે લડવાની સંભાવના છે.",
     "enā 2016nī cūṇṭaṇīmāṁ rāṣṭrapati pad māṭe laḍvānī sambhāvnā che. — He is likely to run for president in the 2016 election."
    ]
   ],
   "drills": [
    [
     "Guess with હશે: What could it be?",
     [
      "એ શું હશે?",
      "તે શું હશે?"
     ]
    ],
    [
     "Say with સંભાવના: The number is likely to rise. (number: સંખ્યા; to rise: વધવું)",
     [
      "સંખ્યા વધવાની સંભાવના છે."
     ]
    ],
    [
     "Write the two missing words, “must have”: તેઓ નદીના કાંઠે ઘસડાઈ આવ્યા ___.",
     [
      "હોવા જોઈએ"
     ]
    ],
    [
     "Write the missing word: શક્ય છે કે નોટેશનનો ઉમેરો કરવામાં આવ્યો ___.",
     [
      "હોય"
     ]
    ],
    [
     "Write the missing word, “estimate”: વંટોળિયો ચીન તરફ જવાનો ___ છે.",
     [
      "અંદાજ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After the flood",
   "lines": [
    [
     "A",
     "જુઓ, નદીના કાંઠે ઘણા સાપ છે!",
     "juo, nadīnā kāṇṭhe ghaṇā sāp che! — Look, there are many snakes on the river bank!"
    ],
    [
     "B",
     "ગઈ રાતે પૂરના પાણીની સાથે ઘસડાઈ આવ્યા હોવા જોઈએ.",
     "gaī rāte pūrnā pāṇīnī sāthe ghasḍāī āvyā hovā joīe. — They must have been washed up with last night’s flood waters."
    ],
    [
     "A",
     "ખેતરમાં પણ સાપ હશે?",
     "khetarmāṁ paṇ sāp haśe? — Could there be snakes in the field too?"
    ],
    [
     "B",
     "શક્ય છે. ત્યાં પણ પાણી આવ્યું હતું.",
     "śakya che. tyāṁ paṇ pāṇī āvyuṁ hatuṁ. — It is possible. The water came there too."
    ],
    [
     "A",
     "આજે પણ વરસાદ પડવાની સંભાવના છે?",
     "āje paṇ varsād paḍvānī sambhāvnā che? — Is it likely to rain today too?"
    ],
    [
     "B",
     "હા, અને વંટોળિયો આ તરફ આવવાની પણ સંભાવના છે.",
     "hā, ane vaṇṭoḷiyo ā taraph āvvānī paṇ sambhāvnā che. — Yes, and the typhoon is also likely to come this way."
    ],
    [
     "A",
     "તો આપણે હમણાં જ ઘેર જવું જોઈએ.",
     "to āpṇe hamṇāṁ ja gher javuṁ joīe. — Then we should go home right now."
    ]
   ],
   "qs": [
    {
     "q": "How do they think the snakes got there?",
     "a": [
      "the flood washed them up",
      "with the flood waters",
      "the flood",
      "last night’s flood"
     ]
    },
    {
     "q": "What do they decide to do?",
     "a": [
      "go home",
      "go home right now",
      "go home now"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short report (80–120 words) for a village notice after a night of heavy rain: what people found, what must have happened, what is likely next, and what people should do.",
   "sub": "A good answer separates facts from conclusions: at least one … હોવા જોઈએ, one સંભાવના છે and one શક્ય છે કે … હોય.",
   "use": [
    "કાંઠે",
    "સંભાવના",
    "શક્ય"
   ],
   "model": [
    "ગઈ રાતે ખૂબ વરસાદ પડ્યો અને અમારા ગામ પાસે નદીમાં પૂર આવ્યું હતું. આજે સવારે નદીના કાંઠે ઘણા સાપ હતા. પૂરના પાણીની સાથે સાથે તેઓ ઘસડાઈ આવ્યા હોવા જોઈએ. ગામના બધા લોકો સલામત છે, પણ એક જૂનું ઝાડ રસ્તા પર પડી ગયું છે. શક્ય છે કે ખેતરમાં પણ નુકસાન થયું હોય. અધિકારીઓ આ ઘટનાની તપાસ કરી રહ્યા છે. આજે ફરીથી વરસાદ પડવાની સંભાવના છે, તેથી નદીમાં પાણી હજી વધી શકે છે. કૃપા કરીને નદીના કાંઠે ન જાઓ અને બાળકોને ઘરમાં રાખો. અધિકારીઓની સલાહ લો અને સલામતી ચેતવણીઓ પર ધ્યાન આપો.",
    "The facts come first in the plain past; each conclusion then shows its strength through હોવા જોઈએ, શક્ય છે કે or સંભાવના છે."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ને બદલે, સિવાય, ઉપરાંત: instead, except, besides",
  "goal": "Add, exclude and replace ideas within one sentence when discussing work and events.",
  "can": [
   "Replace one action with another: પ્રશંસા કરવાને બદલે",
   "Exclude with સિવાય and add with ઉપરાંત"
  ],
  "words": [
   [
    "બદલે",
    "instead (of)",
    "adv",
    "badle"
   ],
   [
    "સિવાય",
    "except, apart from",
    "adv",
    "sivāya"
   ],
   [
    "ઉપરાંત",
    "in addition to, besides",
    "adv",
    "uprānt"
   ],
   [
    "કાર્યસ્થળે",
    "at the workplace",
    "adv",
    "kāryasthaḷe"
   ],
   [
    "સુમેળ",
    "harmony",
    "n",
    "sumeḷ"
   ],
   [
    "સમૂહના",
    "of the group",
    "n",
    "samūhnā"
   ],
   [
    "પ્રયાસ",
    "effort, attempt",
    "n",
    "prayās"
   ],
   [
    "સિદ્ધિઓની",
    "of achievements",
    "n",
    "siddhionī"
   ],
   [
    "પ્રશંસા",
    "praise",
    "n",
    "praśaṁsā"
   ],
   [
    "ભાર",
    "weight; emphasis",
    "n",
    "bhār"
   ],
   [
    "ધરપકડ",
    "arrest",
    "n",
    "dharpakaṛ"
   ],
   [
    "કશું",
    "anything",
    "pron",
    "kaśũ"
   ],
   [
    "જહાજો",
    "ships",
    "n",
    "jahājo"
   ],
   [
    "ડૂબી",
    "sinking (in ડૂબી ગયા, sank)",
    "v",
    "ḍūbī"
   ],
   [
    "શિકારી",
    "hunter, predator",
    "n",
    "śikārī"
   ],
   [
    "અવરોધ",
    "obstacle",
    "n",
    "avrodh"
   ]
  ],
  "grammar": {
   "title": "Replacing, excluding, adding: ને બદલે, સિવાય, ઉપરાંત",
   "summary": "પ્રશંસા કરવાને બદલે means “instead of praising”.",
   "body": [
    "**-ને બદલે** means “instead of”. With a verb, the infinitive in -વું becomes -વા: કરવું, **કરવાને બદલે**. વ્યક્તિની સિદ્ધિઓની પ્રશંસા **કરવાને બદલે** સમૂહના પ્રયાસ પર ભાર મુકાવો જોઈએ (emphasis should be put on group effort instead of praising individual achievements).",
    "**સિવાય** means “except” or “apart from” and can follow its noun directly: એક બ્રિટિશ ક્રૂઝર **સિવાય** તમામ જહાજો ડૂબી ગયા હતા. (All the ships had sunk except one British cruiser.)",
    "In a negative sentence with કોઈ or કશું, સિવાય gives “no one but, nothing but”: તેને અન્ય મોસાસોરસ **સિવાય** કોઈનો ડર લાગ્યો નહીં (it feared no one except other mosasaurs).",
    "**ઉપરાંત** adds: આજની ધરપકડ **ઉપરાંત** (beyond today’s arrest). With a verb it follows -વા: બરફને કચડી નાખવા **ઉપરાંત** (in addition to crushing the ice)."
   ],
   "ex": [
    [
     "કાર્યસ્થળે સુમેળ અત્યંત જરૂરી છે, જેમાં વ્યક્તિની સિદ્ધિઓની પ્રશંસા કરવાને બદલે સમૂહના પ્રયાસ પર ભાર મુકાવો જોઈએ.",
     "kāryasthaḷe sumeḷ atyant jarūrī che, jemāṁ vyaktinī siddhionī praśaṁsā karvāne badle samūhnā prayās par bhār mukāvo joīe. — Harmony at the workplace is essential; emphasis should be put on group effort instead of praising individual achievements."
    ],
    [
     "એક બ્રિટિશ ક્રૂઝર સિવાય તમામ જહાજો ડૂબી ગયા હતા. લગભગ 200 અમેરિકન અને જર્મન લોકોના જીવ ગયા હતા.",
     "ek briṭiś krūjhar sivāy tamām jahājo ḍūbī gayā hatā. lagbhag 200 amerikan ane jarman lokonā jīv gayā hatā. — All the ships had sunk except one British cruiser. Nearly 200 American and German lives were lost."
    ],
    [
     "મોસાસોરસ તેના સમયનો સર્વોચ્ચ શિકારી હતો, તેથી તેને અન્ય મોસાસોરસ સિવાય કોઈનો ડર લાગ્યો નહીં.",
     "mosāsoras tenā samayno sarvocc śikārī hato, tethī tene anya mosāsoras sivāy koīno ḍar lāgyo nahīṁ. — Mosasaurus was the top predator of its time, so it feared no one except other mosasaurs."
    ],
    [
     "સત્તાધારીઓએ આજની ધરપકડ ઉપરાંત આધિકારિક રૂપે બીજું કશું ન કહ્યું.",
     "sattādhārīoe ājnī dharapkaḍ uprānt ādhikārik rūpe bījuṁ kaśuṁ na kahyuṁ. — Beyond today’s arrest, the authorities officially said nothing else."
    ],
    [
     "બરફને કચડી નાખવા ઉપરાંત, અતિભારે હવામાનને કારણે બચાવ કાર્યમાં અવરોધ ઊભા થયા.",
     "baraphne kacḍī nākhvā uprānt, atibhāre havāmānne kārṇe bacāv kāryamāṁ avrodh ūbhā thayā. — In addition to the crushing ice, extreme weather created obstacles in the rescue work."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: instead of fighting (to fight: લડવું)",
     [
      "લડવાને બદલે"
     ]
    ],
    [
     "Say in Gujarati: instead of praising (to praise: પ્રશંસા કરવી)",
     [
      "પ્રશંસા કરવાને બદલે"
     ]
    ],
    [
     "Say with સિવાય: apart from this",
     [
      "આ સિવાય",
      "આના સિવાય"
     ]
    ],
    [
     "Say in Gujarati: in addition to today’s arrest",
     [
      "આજની ધરપકડ ઉપરાંત"
     ]
    ],
    [
     "Say in Gujarati: All the ships had sunk except one cruiser. (cruiser: ક્રૂઝર; all: તમામ)",
     [
      "એક ક્રૂઝર સિવાય તમામ જહાજો ડૂબી ગયા હતા."
     ]
    ]
   ],
   "mistake": [
    "તેમણે લડવું ને બદલે કામ કર્યું.",
    "તેમણે લડવાને બદલે કામ કર્યું.",
    "Before ને બદલે the infinitive ending -વું changes to -વા."
   ]
  },
  "dialogue": {
   "title": "After the meeting",
   "lines": [
    [
     "A",
     "આજની બેઠકમાં શું થયું?",
     "ājnī beṭhakmāṁ śuṁ thayuṁ? — What happened in today’s meeting?"
    ],
    [
     "B",
     "કાર્યસ્થળે સુમેળ વિશે વાત થઈ.",
     "kāryasthaḷe sumeḷ viśe vāt thaī. — There was talk about harmony at the workplace."
    ],
    [
     "A",
     "તેમણે તમારી પ્રશંસા કરી?",
     "temṇe tamārī praśaṁsā karī? — Did they praise you?"
    ],
    [
     "B",
     "ના, એક વ્યક્તિની પ્રશંસા કરવાને બદલે તેમણે સમૂહના પ્રયાસ પર ભાર મૂક્યો.",
     "nā, ek vyaktinī praśaṁsā karvāne badle temṇe samūhnā prayās par bhār mūkyo. — No, instead of praising one person they put emphasis on the group’s effort."
    ],
    [
     "A",
     "એ સિવાય કોઈ વાત થઈ?",
     "e sivāy koī vāt thaī? — Was anything discussed apart from that?"
    ],
    [
     "B",
     "હા, એ ઉપરાંત નવી યોજના વિશે પણ વાત થઈ.",
     "hā, e uprānt navī yojnā viśe paṇ vāt thaī. — Yes, besides that there was also talk about the new plan."
    ],
    [
     "A",
     "બીજું કશું?",
     "bījuṁ kaśuṁ? — Anything else?"
    ],
    [
     "B",
     "ના, બીજું કશું નહીં.",
     "nā, bījuṁ kaśuṁ nahīṁ. — No, nothing else."
    ]
   ],
   "qs": [
    {
     "q": "What was emphasised instead of praising one person?",
     "a": [
      "the group’s effort",
      "group effort",
      "the effort of the group"
     ]
    },
    {
     "q": "What else was discussed?",
     "a": [
      "the new plan",
      "a new plan"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "લટકેલી ટોપી, ઊગતાં કેળાં: packing a clause into a noun phrase",
  "goal": "Read and build long noun phrases in which a participle does the work of a whole relative clause.",
  "can": [
   "Use -તું for what is going on: ખેતરમાં ઊગતાં કેળાં",
   "Use -ેલું for what has happened: ઝાડ પર લટકેલી ટોપી",
   "Use -નાર for the one who does it: યોજના બનાવનાર વ્યક્તિ"
  ],
  "words": [
   [
    "ઊગતાં",
    "growing (neuter plural)",
    "adj",
    "ūgtāṁ"
   ],
   [
    "લટકેલી",
    "hanging, left hanging (feminine)",
    "adj",
    "laṭkelī"
   ],
   [
    "પડેલી",
    "lying, fallen (feminine)",
    "adj",
    "paḍelī"
   ],
   [
    "ચમકતી",
    "shining (feminine)",
    "adj",
    "camaktī"
   ],
   [
    "બનાવનાર",
    "one who makes",
    "n",
    "banāvnār"
   ],
   [
    "ઝાડ",
    "tree",
    "n",
    "jhāḍ"
   ],
   [
    "કેળાં",
    "bananas",
    "n",
    "keḷāṁ"
   ],
   [
    "મીઠાં",
    "sweet (neuter plural)",
    "adj",
    "mīṭhāṁ"
   ],
   [
    "પાકાં",
    "ripe (neuter plural)",
    "adj",
    "pākāṁ"
   ],
   [
    "શિંગો",
    "pods",
    "n",
    "śiṅgo"
   ],
   [
    "વરુ",
    "wolf",
    "n",
    "varu"
   ],
   [
    "દાઝી",
    "getting scalded (in દાઝી ગયેલું, scalded)",
    "v",
    "dājhī"
   ],
   [
    "ઉપજનું",
    "of the harvest, of the produce",
    "n",
    "upajnuṁ"
   ],
   [
    "પાડોશી",
    "neighbour",
    "n",
    "pāḍośī"
   ],
   [
    "પૂજારીએ",
    "priest (subject of a past transitive verb)",
    "n",
    "pūjārīe"
   ],
   [
    "વ્યાવસાયિક",
    "professional",
    "adj",
    "vyāvsāyik"
   ],
   [
    "પ્રશિક્ષણ",
    "training",
    "n",
    "praśikṣaṇ"
   ]
  ],
  "grammar": {
   "title": "Participles as relative clauses: -તું, -ેલું, -નાર",
   "summary": "ઝાડ પર લટકેલી મારી ટોપી means “my cap, which was hanging on the tree”.",
   "body": [
    "The whole clause goes before its noun and the participle matches that noun. With **-તું** the action is going on: એના ખેતરમાં **ઊગતાં** મીઠાં, પાકાં કેળાં (the sweet, ripe bananas growing in his field). ઊગતાં, મીઠાં and પાકાં all match કેળાં.",
    "With **-ેલું** the action is complete and its result remains: પીપળાના જૂના ઝાડ પર **લટકેલી** મારી ટોપી (my cap hanging on the old pipal tree); ઝાડની આસપાસ **પડેલી** બટકી શિંગો (the pudgy pods lying around the tree). Compound verbs do the same: દાઝી **ગયેલું** વરુ (the scalded wolf).",
    "**-નાર** names the doer: મુલાકાત લેવાની યોજના **બનાવનાર** દરેક વ્યક્તિએ (everyone who is planning a visit).",
    "A જે … તે clause says the same at greater length. Use the participle for compact description; keep જે … તે when the clause is long or needs its own emphasis."
   ],
   "ex": [
    [
     "એણે પીપળાના જૂના ઝાડ પર લટકેલી મારી ટોપી સામે જોયું.",
     "eṇe pīpḷānā jūnā jhāḍ par laṭkelī mārī ṭopī sāme joyuṁ. — It looked at my cap hanging on the old pipal tree."
    ],
    [
     "કોઈને પણ એના ખેતરમાં ઊગતાં મીઠાં, પાકાં કેળાં નહોતાં જોઈતાં.",
     "koīne paṇ enā khetarmāṁ ūgtāṁ mīṭhāṁ, pākāṁ keḷāṁ nahotāṁ joītāṁ. — Nobody wanted the sweet, ripe bananas growing in his field."
    ],
    [
     "બીજે દિવસે નિશાળેથી આવ્યા પછી, મારી મમ્મીએ મને ચમકતી નવી લાલ ટોપી આપી.",
     "bīje divse niśāḷethī āvyā pachī, mārī mammīe mane camaktī navī lāl ṭopī āpī. — The next day, after I came home from school, my mother gave me a shiny new red cap."
    ],
    [
     "દાઝી ગયેલું વરુ એકદમ ગભરાઈ ગયું.",
     "dājhī gayeluṁ varu ekdam gabhrāī gayuṁ. — The scalded wolf was terrified."
    ],
    [
     "ઝાડની આસપાસ પડેલી બટકી શિંગો ટૂકાને સૌથી વધુ ગમતાં બિયાં છે.",
     "jhāḍnī āspās paḍelī baṭkī śiṅgo ṭūkāne sauthī vadhu gamtāṁ biyāṁ che. — The pudgy pods lying around the tree are Tooka’s favourite seeds."
    ],
    [
     "યુદ્ધ ક્ષેત્રમાં ગણાઈ શકે તેવા દેશની મુલાકાત લેવાની યોજના બનાવનાર દરેક વ્યક્તિએ વ્યાવસાયિક પ્રશિક્ષણ લેવું જોઈએ.",
     "yuddh kṣetramāṁ gaṇāī śake tevā deśnī mulākāt levānī yojnā banāvnār darek vyaktie vyāvsāyik praśikṣaṇ levuṁ joīe. — Everyone planning a visit to a country that could be considered a war zone should get professional training."
    ]
   ],
   "drills": [
    [
     "Say as one noun phrase: my cap hanging on the tree",
     [
      "ઝાડ પર લટકેલી મારી ટોપી",
      "મારી ઝાડ પર લટકેલી ટોપી"
     ]
    ],
    [
     "Say as one noun phrase: the bananas growing in the field",
     [
      "ખેતરમાં ઊગતાં કેળાં"
     ]
    ],
    [
     "Say with ગયેલું: the scalded wolf",
     [
      "દાઝી ગયેલું વરુ"
     ]
    ],
    [
     "Say in Gujarati: a shiny new red cap",
     [
      "ચમકતી નવી લાલ ટોપી",
      "એક ચમકતી નવી લાલ ટોપી"
     ]
    ],
    [
     "Say with -નાર: every person who makes a plan",
     [
      "યોજના બનાવનાર દરેક વ્યક્તિ",
      "દરેક યોજના બનાવનાર વ્યક્તિ"
     ]
    ]
   ],
   "mistake": [
    "ઝાડ પર લટકેલો મારી ટોપી",
    "ઝાડ પર લટકેલી મારી ટોપી",
    "The participle matches the noun it describes: ટોપી is feminine, so લટકેલી."
   ]
  },
  "dialogue": {
   "title": "Whose is it?",
   "lines": [
    [
     "A",
     "ઝાડ પર લટકેલી ટોપી કોની છે?",
     "jhāḍ par laṭkelī ṭopī konī che? — Whose is the cap hanging on the tree?"
    ],
    [
     "B",
     "એ મારી છે. ગઈ રાતે ખૂબ પવન હતો.",
     "e mārī che. gaī rāte khūb pavan hato. — It is mine. There was a lot of wind last night."
    ],
    [
     "A",
     "અને ઝાડની આસપાસ પડેલી શિંગો?",
     "ane jhāḍnī āspās paḍelī śiṅgo? — And the pods lying around the tree?"
    ],
    [
     "B",
     "એ તો ટૂકાને ગમતાં બિયાં છે.",
     "e to ṭūkāne gamtāṁ biyāṁ che. — Those are the seeds that Tooka likes."
    ],
    [
     "A",
     "તમારા ખેતરમાં ઊગતાં કેળાં મીઠાં છે?",
     "tamārā khetarmāṁ ūgtāṁ keḷāṁ mīṭhāṁ che? — Are the bananas growing in your field sweet?"
    ],
    [
     "B",
     "હા, મીઠાં અને પાકાં. મારો પાડોશી પણ એ કેળાં ખાય છે.",
     "hā, mīṭhāṁ ane pākāṁ. māro pāḍośī paṇ e keḷāṁ khāy che. — Yes, sweet and ripe. My neighbour eats those bananas too."
    ]
   ],
   "qs": [
    {
     "q": "Where is the cap?",
     "a": [
      "hanging on the tree",
      "on the tree",
      "on a tree"
     ]
    },
    {
     "q": "Who else eats the bananas?",
     "a": [
      "the neighbour",
      "the neighbor",
      "neighbour",
      "his neighbour",
      "her neighbour"
     ]
    }
   ]
  },
  "text": {
   "title": "આટલાં બધાં કેળાં જાય છે ક્યાં?",
   "kind": "Story",
   "paras": [
    [
     "કોઈને પણ એના ખેતરમાં ઊગતાં મીઠાં, પાકાં કેળાં નહોતાં જોઈતાં. હવે આ કેળાંની ભરપૂર ઉપજનું શું કરવું? બિચારો શ્રીંગેરી શ્રીનિવાસ!",
     "koīne paṇ enā khetarmāṁ ūgtāṁ mīṭhāṁ, pākāṁ keḷāṁ nahotāṁ joītāṁ. have ā keḷāṁnī bharpūr upajnuṁ śuṁ karvuṁ? bicāro śrīṅgerī śrīnivās! — Nobody wanted the sweet, ripe bananas growing in his field. What was to be done now with this rich harvest of bananas? Poor Sringeri Srinivas!"
    ],
    [
     "થોડા દિવસો પછી, શ્રીંગેરી શ્રીનિવાસ ખુશખુશાલ ઘેર પાછો આવ્યો. તેણે તેના ખેતરમાં ફરીથી કેળાંની ખેતી શરૂ કરી. આખરે આટલાં બધાં કેળાં જાય છે ક્યાં?",
     "thoḍā divso pachī, śrīṅgerī śrīnivās khuśkhuśāl gher pācho āvyo. teṇe tenā khetarmāṁ pharīthī keḷāṁnī khetī śarū karī. ākhre āṭlāṁ badhāṁ keḷāṁ jāy che kyāṁ? — A few days later Sringeri Srinivas came back home very happy. He started growing bananas in his field again. Where were all these bananas going?"
    ],
    [
     "એક દિવસ તેના પાડોશી શિવન્નાએ પોતાને ઘેર મોટી પૂજાનું આયોજન કર્યું. પૂજારીએ ભગવાનને પ્રસાદ ધરાવવા ૧૦૮ પાકાં કેળાં મંગાવ્યાં. ત્યારે જ શ્રીંગેરી શ્રીનિવાસ એક મોટો થેલો લઈને આવી પહોંચ્યો.",
     "ek divas tenā pāḍośī śivannāe potāne gher moṭī pūjānuṁ āyojan karyuṁ. pūjārīe bhagvānne prasād dharāvvā 108 pākāṁ keḷāṁ maṅgāvyāṁ. tyāre ja śrīṅgerī śrīnivās ek moṭo thelo laīne āvī pahoñcyo. — One day his neighbour Shivanna arranged a big pooja at his home. The priest asked for 108 ripe bananas to offer to God. Just then Sringeri Srinivas arrived carrying a big bag."
    ]
   ],
   "qs": [
    {
     "q": "What was the problem at the beginning?",
     "a": [
      "nobody wanted his bananas",
      "no one wanted the bananas",
      "nobody wanted the bananas"
     ]
    },
    {
     "q": "How many bananas did the priest ask for?",
     "a": [
      "108"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "જેટલું … તેટલું: degree and proportion",
  "goal": "Express how one thing grows with another, and how far something goes, in explanation and instruction.",
  "can": [
   "Link two scales with જેટલું … તેટલું",
   "Give advice with શક્ય તેટલું",
   "Express a result of degree with એટલું … કે"
  ],
  "words": [
   [
    "તેટલો",
    "that much, so much (masculine)",
    "adj",
    "teṭlo"
   ],
   [
    "પાંખો",
    "wings",
    "n",
    "pāṅkho"
   ],
   [
    "જોરથી",
    "forcefully, hard",
    "adv",
    "jorthī"
   ],
   [
    "ઉપર-નીચે",
    "up and down",
    "adv",
    "upar-nīce"
   ],
   [
    "ઊડતી વખતે",
    "while flying",
    "phrase",
    "ūḍtī vakhte"
   ],
   [
    "શક્ય તેટલી",
    "as … as possible (feminine)",
    "phrase",
    "śakya teṭlī"
   ],
   [
    "થકવશો",
    "you will tire (someone)",
    "v",
    "thakavśo"
   ],
   [
    "યાદ રાખો",
    "remember (polite command)",
    "phrase",
    "yād rākho"
   ],
   [
    "કળ",
    "key (of an instrument), switch",
    "n",
    "kaḷ"
   ],
   [
    "દબાવવાની",
    "of pressing",
    "v",
    "dabāvvānī"
   ],
   [
    "બળ",
    "force, strength",
    "n",
    "baḷ"
   ],
   [
    "સમાન",
    "similar, equal",
    "adj",
    "samān"
   ],
   [
    "પરસ્પર",
    "mutually",
    "adv",
    "paraspar"
   ],
   [
    "ભિન્ન",
    "different, varying",
    "adj",
    "bhinna"
   ],
   [
    "પ્રકારની",
    "of a kind, of a type (feminine)",
    "n",
    "prakārnī"
   ],
   [
    "હળવો",
    "light, relaxed (masculine)",
    "adj",
    "haḷvo"
   ]
  ],
  "grammar": {
   "title": "Proportion and degree: જેટલું … તેટલું, શક્ય તેટલું, એટલું … કે",
   "summary": "પાંખ જેટલી નાની તેટલા વધુ જોરથી means “the smaller the wing, the harder …”.",
   "body": [
    "**જેટલું … તેટલું** links two scales. પાંખ **જેટલી** નાની **તેટલા** વધુ જોરથી (the smaller the wing, the harder): each half matches its own noun, so જેટલી goes with પાંખ and તેટલા with જોરથી.",
    "The second half can also describe a result: **જેટલા** જોરથી પાંખો ઉપર-નીચે થાય **તેટલો** આ અવાજ મોટો થાય (the harder the wings beat, the louder the sound). તેટલો matches અવાજ.",
    "**શક્ય તેટલું** means “as … as possible”: તમે તમારી જાતને **શક્ય તેટલી ઓછી** થકવશો (you will tire yourself as little as possible), matching feminine જાત.",
    "**એટલું … કે** gives the result of a degree: બંને **એટલી સમાન** તો છે જ **કે** પરસ્પર સમજી શકાય (the two are similar enough to be mutually intelligible)."
   ],
   "ex": [
    [
     "પાંખ જેટલી નાની તેટલા વધુ જોરથી એમને આ પાંખો ઉપર-નીચે કરવી પડે છે.",
     "pāṅkh jeṭlī nānī teṭlā vadhu jorthī emne ā pāṅkho upar-nīce karvī paḍe che. — The smaller the wing, the harder they have to beat these wings up and down."
    ],
    [
     "તો ઊડતી વખતે પણ જેટલા જોરથી પાંખો ઉપર-નીચે થાય તેટલો આ અવાજ મોટો થાય.",
     "to ūḍtī vakhte paṇ jeṭlā jorthī pāṅkho upar-nīce thāy teṭlo ā avāj moṭo thāy. — So while flying too, the harder the wings beat, the louder this sound becomes."
    ],
    [
     "આ રીતે, તમે તમારી જાતને શક્ય તેટલી ઓછી થકવશો. યાદ રાખો કે પિયાનોની જેમ મોટા અવાજ માટે ખૂબ બળ કરીને કળ દબાવવાની જરૂર નથી.",
     "ā rīte, tame tamārī jātne śakya teṭlī ochī thakavśo. yād rākho ke piyānonī jem moṭā avāj māṭe khūb baḷ karīne kaḷ dabāvvānī jarūr nathī. — This way you will tire yourself as little as possible. Remember that there is no need to press the keys with great force for a loud sound, as on the piano."
    ],
    [
     "બેલ્જિયમ અને સ્વિત્ઝર્લેન્ડમાં બોલાતી ભિન્ન પ્રકારની ફ્રેંચ ભાષા ફ્રાંસમાં બોલાતી ફ્રેંચ ભાષા કરતાં થોડી અલગ છે, તેમ છતાં બંને એટલી સમાન તો છે જ કે પરસ્પર સમજી શકાય.",
     "beljiyam ane svitjharlenḍmāṁ bolātī bhinna prakārnī phrenc bhāṣā phrānsmāṁ bolātī phrenc bhāṣā kartāṁ thoḍī alag che, tem chatāṁ banne eṭlī samān to che ja ke paraspar samjī śakāy. — The varieties of French spoken in Belgium and Switzerland differ a little from the French spoken in France, yet the two are similar enough to be mutually intelligible."
    ]
   ],
   "drills": [
    [
     "Write the missing word: જેટલા જોરથી પાંખો ઉપર-નીચે થાય ___ આ અવાજ મોટો થાય.",
     [
      "તેટલો",
      "એટલો"
     ]
    ],
    [
     "Write the missing word: પાંખ ___ નાની તેટલા વધુ જોરથી",
     [
      "જેટલી"
     ]
    ],
    [
     "Say in Gujarati: Talk with as many people as possible. (polite; to talk: વાત કરવી)",
     [
      "શક્ય તેટલા લોકો સાથે વાત કરો.",
      "શક્ય તેટલા વધુ લોકો સાથે વાત કરો."
     ]
    ],
    [
     "Write the missing word, “so”: બંને ભાષા ___ સમાન છે કે પરસ્પર સમજી શકાય.",
     [
      "એટલી"
     ]
    ],
    [
     "Say in Gujarati: You will tire yourself as little as possible. (polite)",
     [
      "તમે તમારી જાતને શક્ય તેટલી ઓછી થકવશો."
     ]
    ]
   ],
   "mistake": [
    "જેટલા જોરથી પાંખો ઉપર-નીચે થાય તેટલી અવાજ મોટો થાય.",
    "જેટલા જોરથી પાંખો ઉપર-નીચે થાય તેટલો અવાજ મોટો થાય.",
    "The second half matches its own noun: અવાજ is masculine (મોટો), so તેટલો, not તેટલી."
   ]
  },
  "dialogue": {
   "title": "A music lesson",
   "lines": [
    [
     "A",
     "મારો હાથ ખૂબ થાકી જાય છે.",
     "māro hāth khūb thākī jāy che. — My hand gets very tired."
    ],
    [
     "B",
     "હાથ શક્ય તેટલો હળવો રાખો.",
     "hāth śakya teṭlo haḷvo rākho. — Keep your hand as relaxed as possible."
    ],
    [
     "A",
     "મોટા અવાજ માટે બળ જોઈએ ને?",
     "moṭā avāj māṭe baḷ joīe ne? — Doesn’t a loud sound need force?"
    ],
    [
     "B",
     "ના, યાદ રાખો કે કળ જોરથી દબાવવાની જરૂર નથી.",
     "nā, yād rākho ke kaḷ jorthī dabāvvānī jarūr nathī. — No, remember that there is no need to press the key hard."
    ],
    [
     "A",
     "શીખવા માટે કેટલો સમય જોઈએ?",
     "śīkhvā māṭe keṭlo samay joīe? — How much time is needed to learn?"
    ],
    [
     "B",
     "જેટલો વધુ સમય આપો, તેટલો વધુ ફાયદો થાય.",
     "jeṭlo vadhu samay āpo, teṭlo vadhu phāydo thāy. — The more time you give, the greater the benefit."
    ]
   ],
   "qs": [
    {
     "q": "How should the learner hold the hand?",
     "a": [
      "as relaxed as possible",
      "relaxed",
      "as light as possible",
      "lightly"
     ]
    },
    {
     "q": "Is it necessary to press the key hard?",
     "a": [
      "no"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ભલે … પણ, તો પણ: granting a point and holding your ground",
  "goal": "Accept a fact or a possibility and still maintain your argument.",
  "can": [
   "Concede with ભલે … પણ",
   "Say “even if” with … તો પણ",
   "Say “whether or not” with ભલે … હોય કે ન હોય"
  ],
  "words": [
   [
    "ભલે",
    "even if, although",
    "conj",
    "bhale"
   ],
   [
    "તો પણ",
    "even then, even so",
    "phrase",
    "to paṇ"
   ],
   [
    "ગેરકાનૂની",
    "illegal",
    "adj",
    "gerkānūnī"
   ],
   [
    "વિમાનમથકે",
    "at the airport",
    "adv",
    "vimānmathke"
   ],
   [
    "ભીડભાડ",
    "crowding, crowds",
    "n",
    "bhīḍbhāḍ"
   ],
   [
    "ડ્રોન",
    "drone",
    "n",
    "ḍron"
   ],
   [
    "ઉડાડવાનો",
    "of flying (something)",
    "v",
    "uḍāḍvāno"
   ],
   [
    "ખરાબ",
    "bad",
    "adj",
    "kharāb"
   ],
   [
    "રમતવીરો",
    "athletes",
    "n",
    "ramatvīro"
   ],
   [
    "પ્રાધાન્ય",
    "preference, priority",
    "n",
    "prādhānya"
   ],
   [
    "ફાયદો",
    "benefit",
    "n",
    "phāyado"
   ],
   [
    "ભૌતિક",
    "physical",
    "adj",
    "bhautik"
   ],
   [
    "રાસાયણિક",
    "chemical",
    "adj",
    "rāsāyaṇik"
   ],
   [
    "અવસ્થા",
    "state, condition",
    "n",
    "avasthā"
   ],
   [
    "પરિણીત",
    "married",
    "adj",
    "pariṇīt"
   ],
   [
    "જોખમ",
    "risk",
    "n",
    "jokham"
   ]
  ],
  "grammar": {
   "title": "Concession in argument: ભલે … પણ and … તો પણ",
   "summary": "ભલે … ગેરકાનૂની નથી પણ … વિચાર ખરાબ છે means “even if it is not illegal, the idea is a bad one”.",
   "body": [
    "**ભલે** opens the point you grant, and **પણ** opens the point you hold: **ભલે** તમારા વિસ્તારમાં આ વસ્તુ ગેરકાનૂની નથી **પણ** … ડ્રોન ઉડાડવાનો વિચાર ખરાબ છે. With નથી, the speaker accepts the fact.",
    "The granted clause can also come last, after **પછી ભલે**. Here the verb ends in હોય: **પછી ભલે** તેમાંથી ખરી રીતે કોઈ ફાયદો ન થતો **હોય** (even if there is really no benefit from it).",
    "**તો પણ** after a verb means “even if, even though”: તેની ભૌતિક અવસ્થા **બદલાય તો પણ** તેની રાસાયણિક અવસ્થા સમાન જ રહે છે. (Even if its physical state changes, its chemical state stays the same.) After અને it means “and even so”: **અને તો પણ** સમયને સમજવું એ અઘરું છે.",
    "“Whether or not” sets the condition aside altogether: **ભલે** તેઓ પરણેલા **હોય કે ન હોય** (whether they are married or not)."
   ],
   "ex": [
    [
     "ભલે તમારા વિસ્તારમાં આ વસ્તુ ગેરકાનૂની નથી પણ વિમાનમથકે કે ભીડભાડવાળી જગ્યાએ ડ્રોન ઉડાડવાનો વિચાર ખરાબ છે.",
     "bhale tamārā vistārmāṁ ā vastu gerkānūnī nathī paṇ vimānmathke ke bhīḍbhāḍvāḷī jagyāe ḍron uḍāḍvāno vicār kharāb che. — Even if it is not illegal in your area, flying a drone at an airport or in a crowded place is a bad idea."
    ],
    [
     "રમતવીરો અમુક ઉત્પાદનોને પ્રાધાન્ય આપે છે, પછી ભલે તેમાંથી ખરી રીતે કોઈ ફાયદો ન થતો હોય.",
     "ramatvīro amuk utpādnone prādhānya āpe che, pachī bhale temāṁthī kharī rīte koī phāydo na thato hoy. — Athletes prefer certain products, even if they really get no benefit from them."
    ],
    [
     "જોકે, તેની ભૌતિક અવસ્થા બદલાય તો પણ તેની રાસાયણિક અવસ્થા સમાન જ રહે છે.",
     "joke, tenī bhautik avasthā badlāy to paṇ tenī rāsāyaṇik avasthā samān ja rahe che. — However, even if its physical state changes, its chemical state stays the same."
    ],
    [
     "સમય હંમેશા આપણી આસપાસ આપણને વળગીને રહે છે અને આપણે જે કંઈ પણ કરીએ એને અસર કરે છે, અને તો પણ સમયને સમજવું એ અઘરું છે.",
     "samay hammeśā āpṇī āspās āpaṇne vaḷgīne rahe che ane āpṇe je kaṁī paṇ karīe ene asar kare che, ane to paṇ samayne samajvuṁ e aghruṁ che. — Time always clings around us and affects everything we do, and even so it is hard to understand time."
    ],
    [
     "મહિલાઓ: એવી સલાહ છે કે કોઈ પણ મહિલા મુસાફરે તે પરિણીત છે તેમ જ કહેવું, ભલે તેઓ પરણેલા હોય કે ન હોય.",
     "mahilāo: evī salāh che ke koī paṇ mahilā musāphre te pariṇīt che tem ja kahevuṁ, bhale teo parṇelā hoy ke na hoy. — Women: the advice is that any woman traveller should say that she is married, whether or not she is."
    ]
   ],
   "drills": [
    [
     "Write the missing word, “even if”: ___ આ વસ્તુ ગેરકાનૂની નથી પણ આ વિચાર ખરાબ છે.",
     [
      "ભલે"
     ]
    ],
    [
     "Say with તો પણ: even if its physical state changes (its: તેની)",
     [
      "તેની ભૌતિક અવસ્થા બદલાય તો પણ"
     ]
    ],
    [
     "Say with તો પણ: and even so it is hard to understand time",
     [
      "અને તો પણ સમયને સમજવું એ અઘરું છે",
      "અને તો પણ સમયને સમજવું અઘરું છે"
     ]
    ],
    [
     "Say with ભલે: whether they are married or not (married: પરણેલા)",
     [
      "ભલે તેઓ પરણેલા હોય કે ન હોય"
     ]
    ],
    [
     "Write the missing word: પછી ભલે કોઈ ફાયદો ન થતો ___.",
     [
      "હોય"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The drone",
   "lines": [
    [
     "A",
     "હું વિમાનમથકે ડ્રોન ઉડાડવાનો છું.",
     "huṁ vimānmathke ḍron uḍāḍvāno chuṁ. — I am going to fly a drone at the airport."
    ],
    [
     "B",
     "એ વિચાર ખરાબ છે.",
     "e vicār kharāb che. — That is a bad idea."
    ],
    [
     "A",
     "પણ અહીં એ ગેરકાનૂની નથી.",
     "paṇ ahīṁ e gerkānūnī nathī. — But it is not illegal here."
    ],
    [
     "B",
     "ભલે ગેરકાનૂની નથી, પણ ત્યાં જોખમ છે.",
     "bhale gerkānūnī nathī, paṇ tyāṁ jokham che. — Even if it is not illegal, there is a risk there."
    ],
    [
     "A",
     "મારું ડ્રોન તો ખૂબ નાનું છે.",
     "māruṁ ḍron to khūb nānuṁ che. — My drone is very small."
    ],
    [
     "B",
     "ભલે નાનું હોય, તો પણ તે નુકસાન કરી શકે છે.",
     "bhale nānuṁ hoy, to paṇ te nuksān karī śake che. — Even if it is small, it can still do damage."
    ],
    [
     "A",
     "તો હું ક્યાં જાઉં?",
     "to huṁ kyāṁ jāuṁ? — Then where should I go?"
    ],
    [
     "B",
     "ભીડભાડ ન હોય તેવી જગ્યાએ.",
     "bhīḍbhāḍ na hoy tevī jagyāe. — To a place where there are no crowds."
    ]
   ],
   "qs": [
    {
     "q": "What does the second speaker grant first?",
     "a": [
      "that it is not illegal",
      "it is not illegal",
      "it is not illegal here"
     ]
    },
    {
     "q": "Where should the drone be flown?",
     "a": [
      "where there are no crowds",
      "a place without crowds",
      "away from crowds"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "જણાવ્યા મુજબ, કથિત રૂપે: whose claim is it?",
  "goal": "Report claims in academic or news style so that the reader always knows the source and your distance from it.",
  "can": [
   "Attribute with … ના જણાવ્યા મુજબ / અનુસાર",
   "Mark an unproved claim with કથિત રૂપે",
   "Report an inference with હોવાનું દેખાય છે"
  ],
  "words": [
   [
    "મુજબ",
    "according to",
    "adv",
    "mujab"
   ],
   [
    "અનુસાર",
    "according to, in line with",
    "adv",
    "anusār"
   ],
   [
    "જણાવ્યા",
    "stated (in જણાવ્યા મુજબ, according to)",
    "v",
    "jaṇāvyā"
   ],
   [
    "કથિત રૂપે",
    "allegedly",
    "phrase",
    "kathit rūpe"
   ],
   [
    "મીડિયાના",
    "of the media",
    "n",
    "mīḍiyānā"
   ],
   [
    "સાક્ષીઓના",
    "of the witnesses",
    "n",
    "sākṣīonā"
   ],
   [
    "વાહનના",
    "of the vehicle",
    "n",
    "vāhannā"
   ],
   [
    "વળાંક",
    "turn, bend",
    "n",
    "vaḷāṅk"
   ],
   [
    "ગુનાના",
    "of a crime, criminal",
    "n",
    "gunānā"
   ],
   [
    "આરોપનો",
    "of a charge, of an accusation",
    "n",
    "āropno"
   ],
   [
    "સામનો",
    "confrontation, facing",
    "n",
    "sāmno"
   ],
   [
    "વિસ્ફોટકો",
    "explosives",
    "n",
    "visphoṭko"
   ],
   [
    "ટોળામાં",
    "into a crowd, in a crowd",
    "n",
    "ṭoḷāmāṁ"
   ],
   [
    "શરીર",
    "body",
    "n",
    "śarīr"
   ],
   [
    "માણસ",
    "man, person",
    "n",
    "māṇas"
   ],
   [
    "દાવો",
    "claim",
    "n",
    "dāvo"
   ]
  ],
  "grammar": {
   "title": "Attribution: મુજબ, અનુસાર, કથિત રૂપે, હોવાનું દેખાય છે",
   "summary": "પોલીસના જણાવ્યા અનુસાર means “according to police”.",
   "body": [
    "**… ના જણાવ્યા મુજબ** and **… ના જણાવ્યા અનુસાર** name the person who said it, in the possessive: **સાક્ષીઓના જણાવ્યા મુજબ** (according to witnesses), **પોલીસના જણાવ્યા અનુસાર** (according to police).",
    "A document or a report needs no જણાવ્યા: સ્થાનિક મીડિયાના **અહેવાલો મુજબ** (according to local media reports).",
    "**કથિત રૂપે** (allegedly) keeps an unproved claim at a distance inside the sentence: માણસ **કથિત રૂપે** વિસ્ફોટકો ભરેલું ત્રિચક્રી વાહન ટોળામાં હંકારી ગયો.",
    "**હોવાનું દેખાય છે** (it appears that) reports an inference, not an observation: શરીર લગભગ એક દિવસથી ત્યાં પડી રહ્યું **હોવાનું દેખાય છે** (the body appears to have been lying there for about a day)."
   ],
   "ex": [
    [
     "સ્થાનિક મીડિયાના અહેવાલો મુજબ, જવાબ આપતી વખતે એરપોર્ટ ફાયરનું વાહન પલટી ગયું હતું.",
     "sthānik mīḍiyānā ahevālo mujab, javāb āptī vakhte erporṭ phāyarnuṁ vāhan palṭī gayuṁ hatuṁ. — According to local media reports, an airport fire vehicle overturned while responding."
    ],
    [
     "શનિવારે સવારે 1:15 વાગ્યે, સાક્ષીઓના જણાવ્યા મુજબ, બસ લીલી લાઇટથી પસાર થઈ રહી હતી ત્યારે કારે તેની સામે વળાંક લીધો.",
     "śanivāre savāre 1:15 vāgye, sākṣīonā jaṇāvyā mujab, bas līlī lāiṭthī pasār thaī rahī hatī tyāre kāre tenī sāme vaḷāṅk līdho. — At 1:15 on Saturday morning, according to witnesses, the bus was going through a green light when the car turned in front of it."
    ],
    [
     "પોલીસના જણાવ્યા અનુસાર, ફોટોગ્રાફર સાથે અથડાયેલા વાહનના ડ્રાઇવરને ગુનાના આરોપનો સામનો કરવો પડે તેની સંભાવના નથી.",
     "polīsnā jaṇāvyā anusār, phoṭogrāphar sāthe athḍāyelā vāhannā ḍrāivarne gunānā āropno sāmno karvo paḍe tenī sambhāvnā nathī. — According to police, the driver of the vehicle that hit the photographer is unlikely to face criminal charges."
    ],
    [
     "માણસ કથિત રૂપે વિસ્ફોટકો ભરેલું ત્રિચક્રી વાહન ટોળામાં હંકારી ગયો.",
     "māṇas kathit rūpe visphoṭko bhareluṁ tricakrī vāhan ṭoḷāmāṁ haṅkārī gayo. — The man allegedly drove a three-wheeled vehicle filled with explosives into a crowd."
    ],
    [
     "પોલીસે કહ્યું કે શરીર લગભગ એક દિવસથી ત્યાં પડી રહ્યું હોવાનું દેખાય છે.",
     "polīse kahyuṁ ke śarīr lagbhag ek divasthī tyāṁ paḍī rahyuṁ hovānuṁ dekhāy che. — Police said that the body appears to have been lying there for about a day."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: according to police (use જણાવ્યા)",
     [
      "પોલીસના જણાવ્યા અનુસાર",
      "પોલીસના જણાવ્યા મુજબ"
     ]
    ],
    [
     "Say in Gujarati: according to witnesses (use જણાવ્યા)",
     [
      "સાક્ષીઓના જણાવ્યા મુજબ",
      "સાક્ષીઓના જણાવ્યા અનુસાર"
     ]
    ],
    [
     "Say in Gujarati: according to local media reports",
     [
      "સ્થાનિક મીડિયાના અહેવાલો મુજબ",
      "સ્થાનિક મીડિયાના અહેવાલો અનુસાર"
     ]
    ],
    [
     "Write the two missing words, “allegedly”: માણસ ___ વાહન ટોળામાં હંકારી ગયો.",
     [
      "કથિત રૂપે"
     ]
    ],
    [
     "Write the missing word: શરીર એક દિવસથી ત્યાં પડી રહ્યું ___ દેખાય છે.",
     [
      "હોવાનું"
     ]
    ]
   ],
   "mistake": [
    "પોલીસ જણાવ્યા અનુસાર",
    "પોલીસના જણાવ્યા અનુસાર",
    "The source stands in the possessive before જણાવ્યા: પોલીસના."
   ]
  },
  "dialogue": {
   "title": "Checking the story",
   "lines": [
    [
     "A",
     "અકસ્માત કેવી રીતે થયો?",
     "akasmāt kevī rīte thayo? — How did the accident happen?"
    ],
    [
     "B",
     "સાક્ષીઓના જણાવ્યા મુજબ, કારે બસની સામે વળાંક લીધો.",
     "sākṣīonā jaṇāvyā mujab, kāre basnī sāme vaḷāṅk līdho. — According to witnesses, the car turned in front of the bus."
    ],
    [
     "A",
     "પોલીસ શું કહે છે?",
     "polīs śuṁ kahe che? — What do the police say?"
    ],
    [
     "B",
     "પોલીસના જણાવ્યા અનુસાર, હજી તપાસ ચાલે છે.",
     "polīsnā jaṇāvyā anusār, hajī tapās cāle che. — According to police, the investigation is still going on."
    ],
    [
     "A",
     "ડ્રાઇવરને આરોપનો સામનો કરવો પડશે?",
     "ḍrāivarne āropno sāmno karvo paḍśe? — Will the driver have to face a charge?"
    ],
    [
     "B",
     "સ્થાનિક મીડિયાના અહેવાલો મુજબ, તેની સંભાવના નથી.",
     "sthānik mīḍiyānā ahevālo mujab, tenī sambhāvnā nathī. — According to local media reports, that is not likely."
    ],
    [
     "A",
     "તો એ માત્ર મીડિયાના લોકોનો દાવો છે?",
     "to e mātra mīḍiyānā lokono dāvo che? — So that is only a claim by media people?"
    ],
    [
     "B",
     "હા. તેથી આપણે “અહેવાલો મુજબ” લખવું જોઈએ.",
     "hā. tethī āpṇe “ahevālo mujab” lakhvuṁ joīe. — Yes. So we should write “according to reports”."
    ]
   ],
   "qs": [
    {
     "q": "Who says the car turned in front of the bus?",
     "a": [
      "witnesses",
      "the witnesses"
     ]
    },
    {
     "q": "What do the police say?",
     "a": [
      "the investigation is still going on",
      "the investigation continues",
      "they are still investigating"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ટકા, ગણું, ઘટાડો: describing data and trends",
  "goal": "Describe figures, comparisons and changes precisely and in a neutral, professional style.",
  "can": [
   "State shares with ટકા and multiples with ગણું",
   "Compare with … ની સરખામણીમાં",
   "Describe a trend with નોંધપાત્ર ઘટાડો થયો"
  ],
  "words": [
   [
    "ટકા",
    "per cent",
    "n",
    "ṭakā"
   ],
   [
    "ગણું",
    "times, -fold (neuter)",
    "adj",
    "gaṇuṁ"
   ],
   [
    "આર્થિક",
    "economic",
    "adj",
    "ārthik"
   ],
   [
    "કદ",
    "size",
    "n",
    "kad"
   ],
   [
    "સરખામણીમાં",
    "in comparison (with)",
    "adv",
    "sarkhāmṇīmāṁ"
   ],
   [
    "પુરુષોની",
    "of men",
    "n",
    "puruṣonī"
   ],
   [
    "મહિલાઓમાં",
    "among women",
    "n",
    "mahilāomāṁ"
   ],
   [
    "શક્યતા",
    "possibility, probability",
    "n",
    "śakyatā"
   ],
   [
    "સંશોધનમાં",
    "in research",
    "n",
    "saṁśodhanmāṁ"
   ],
   [
    "બેરોજગાર",
    "unemployed",
    "adj",
    "berojgār"
   ],
   [
    "રોજગાર",
    "employment",
    "n",
    "rojgār"
   ],
   [
    "અર્થવ્યવસ્થામાં",
    "in the economy",
    "n",
    "arthavyavasthāmāṁ"
   ],
   [
    "નોંધપાત્ર",
    "considerable, notable",
    "adj",
    "nondhpātra"
   ],
   [
    "ઘટાડો",
    "decrease",
    "n",
    "ghaṭāḍo"
   ],
   [
    "વસતીમાં",
    "in the population",
    "n",
    "vastīmāṁ"
   ],
   [
    "દશકમાં",
    "in a decade, in decades",
    "n",
    "daśakmāṁ"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: ટકા, ગણું, સરખામણીમાં, ઘટાડો",
   "summary": "ત્યારથી, ચીનનું આર્થિક કદ 90 ગણું વધ્યું. means “Since then, China’s economic size has grown 90-fold.”",
   "body": [
    "**ટકા** (per cent) stands between the number and the noun: વેનેઝુએલાના **અઢાર ટકા લોકો** બેરોજગાર છે (eighteen per cent of Venezuelans are unemployed).",
    "**ગણું** (times, -fold) matches the thing that is multiplied: આર્થિક કદ 90 **ગણું** વધ્યું (the economic size grew 90-fold), but શક્યતા બે **ગણી** વધારે (the probability is two times higher), because શક્યતા is feminine.",
    "**… ની સરખામણીમાં** follows the point of comparison: **પુરુષોની સરખામણીમાં** મહિલાઓમાં (among women in comparison with men).",
    "Formal writing turns a change into a noun with થયો: વસતીમાં **નોંધપાત્ર ઘટાડો થયો હતો** (there was a considerable decrease in the population). For a forecast, use શકે છે: કરતાં **વધી શકે છે** (could exceed)."
   ],
   "ex": [
    [
     "ત્યારથી, ચીનનું આર્થિક કદ 90 ગણું વધ્યું.",
     "tyārthī, cīnnuṁ ārthik kad 90 gaṇuṁ vadhyuṁ. — Since then, China’s economic size has grown 90-fold."
    ],
    [
     "સંશોધનમાં જણાવ્યું છે કે પુરુષોની સરખામણીમાં મહિલાઓમાં એમએસ થવાની શક્યતા બે ગણી વધારે હોય છે.",
     "saṁśodhanmāṁ jaṇāvyuṁ che ke puruṣonī sarkhāmṇīmāṁ mahilāomāṁ em es thavānī śakyatā be gaṇī vadhāre hoy che. — Research says that, in comparison with men, the probability of getting MS is two times higher among women."
    ],
    [
     "વેનેઝુએલાના અઢાર ટકા લોકો બેરોજગાર છે, અને મોટાભાગના લોકો જેમની પાસે રોજગાર છે તેઓ છૂટક અર્થવ્યવસ્થામાં કામ કરે છે.",
     "venejhuelānā aḍhār ṭakā loko berojgār che, ane moṭābhāgnā loko jemnī pāse rojgār che teo chūṭak arthavyavasthāmāṁ kām kare che. — Eighteen per cent of Venezuelans are unemployed, and most of those who have employment work in the informal economy."
    ],
    [
     "યુરોપિયન સંશોધકોના આગમન પછીના થોડા ટૂંકા વર્ષોમાં, સ્પેનિશ વિજેતાઓ દ્વારા તાઈનોસની વસતીમાં નોંધપાત્ર ઘટાડો થયો હતો.",
     "yuropiyan saṁśodhkonā āgman pachīnā thoḍā ṭūṅkā varṣomāṁ, speniś vijetāo dvārā tāīnosnī vastīmāṁ nondhpātra ghaṭāḍo thayo hato. — Within a few short years of the arrival of European explorers, the population of the Tainos had been considerably reduced by the Spanish conquerors."
    ],
    [
     "બે દશકમાં ચીનનો GDP યુનાઇટેડ સ્ટેટ્સના GDP કરતાં વધી શકે છે.",
     "be daśakmāṁ cīnno GDP yunāiṭeḍ sṭeṭsnā GDP kartāṁ vadhī śake che. — Within two decades China’s GDP could exceed that of the United States."
    ]
   ],
   "drills": [
    [
     "Say in Gujarati: Eighteen per cent of people are unemployed.",
     [
      "અઢાર ટકા લોકો બેરોજગાર છે."
     ]
    ],
    [
     "Write the missing word, “-fold”: આર્થિક કદ 90 ___ વધ્યું.",
     [
      "ગણું"
     ]
    ],
    [
     "Say in Gujarati: in comparison with men",
     [
      "પુરુષોની સરખામણીમાં"
     ]
    ],
    [
     "Say in Gujarati: There was a considerable decrease in the population. (in the population: વસતીમાં)",
     [
      "વસતીમાં નોંધપાત્ર ઘટાડો થયો.",
      "વસતીમાં નોંધપાત્ર ઘટાડો થયો હતો."
     ]
    ],
    [
     "Write the missing word, “times”: શક્યતા બે ___ વધારે હોય છે.",
     [
      "ગણી"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading the report",
   "lines": [
    [
     "A",
     "આ અહેવાલમાં શું લખ્યું છે?",
     "ā ahevālmāṁ śuṁ lakhyuṁ che? — What does this report say?"
    ],
    [
     "B",
     "ગામની વસતીમાં નોંધપાત્ર ઘટાડો થયો છે.",
     "gāmnī vastīmāṁ nondhpātra ghaṭāḍo thayo che. — There has been a considerable decrease in the village’s population."
    ],
    [
     "A",
     "અને શહેરમાં?",
     "ane śahermāṁ? — And in the city?"
    ],
    [
     "B",
     "ગામની સરખામણીમાં શહેરમાં વધુ રોજગાર છે, તેથી ત્યાં વસતી વધી છે.",
     "gāmnī sarkhāmṇīmāṁ śahermāṁ vadhu rojgār che, tethī tyāṁ vastī vadhī che. — In comparison with the village there is more employment in the city, so the population has grown there."
    ],
    [
     "A",
     "ગામમાં કેટલા લોકો બેરોજગાર છે?",
     "gāmmāṁ keṭlā loko berojgār che? — How many people in the village are unemployed?"
    ],
    [
     "B",
     "અઢાર ટકા.",
     "aḍhār ṭakā. — Eighteen per cent."
    ],
    [
     "A",
     "આ સંખ્યા વધવાની શક્યતા છે?",
     "ā saṅkhyā vadhvānī śakyatā che? — Is this number likely to rise?"
    ],
    [
     "B",
     "હા, સંશોધનમાં એવું લખ્યું છે.",
     "hā, saṁśodhanmāṁ evuṁ lakhyuṁ che. — Yes, the research says so."
    ]
   ],
   "qs": [
    {
     "q": "What has happened to the village’s population?",
     "a": [
      "it has decreased considerably",
      "it has decreased",
      "a considerable decrease",
      "it fell"
     ]
    },
    {
     "q": "What share of the village’s people are unemployed?",
     "a": [
      "18%",
      "18 per cent",
      "eighteen per cent",
      "18 percent",
      "eighteen percent"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short neutral report (120–150 words) comparing a village and a city with figures you make up for the exercise: population, employment and one change over time. Give a likely cause and a conclusion.",
   "sub": "A good answer uses ટકા and ગણું with correct agreement, names the point of comparison with સરખામણીમાં, and keeps figures apart from explanation.",
   "use": [
    "ટકા",
    "ઘટાડો",
    "રોજગાર"
   ],
   "model": [
    "આ અહેવાલમાં એક ગામ અને એક શહેરની સરખામણી કરવામાં આવી છે. છેલ્લા બે દશકમાં શહેરની વસતી બે ગણી વધી છે. તેની સરખામણીમાં ગામની વસતીમાં નોંધપાત્ર ઘટાડો થયો છે. ગામના અઢાર ટકા લોકો બેરોજગાર છે, જ્યારે શહેરમાં માત્ર સાત ટકા લોકો બેરોજગાર છે. ગામના લોકોનો મુખ્ય વ્યવસાય ખેતી છે, પરંતુ તેમાં આવક ઓછી છે. શહેરમાં રોજગાર સરળતાથી મળે છે, તેથી ઘણા યુવાનો ગામ છોડીને ત્યાં જાય છે. ગામની વસતીમાં ઘટાડો થવાનું સૌથી મોટું કારણ કદાચ આ જ છે. જોકે, શહેરમાં પણ બધાને સારું કામ મળતું નથી. વધુમાં, શહેરમાં ઘરનું ભાડું ગામની સરખામણીમાં ત્રણ ગણું વધારે છે. આવતા દશકમાં શહેરની વસતી હજી વધવાની સંભાવના છે. ટૂંકમાં, ગામના આર્થિક વિકાસ પર ધ્યાન આપવું જરૂરી છે. જો ગામમાં જ રોજગાર મળે, તો ઘણા લોકોને પોતાનું ઘર છોડવાની જરૂર નહીં પડે.",
    "The figures (invented for the exercise) come first, the cause follows with તેથી, and જોકે limits the claim before the conclusion."
   ]
  }
 },
 {
  "level": "C1",
  "title": "તો, જ, ય, વળી: small words that carry the tone",
  "goal": "Hear and use the particles that add contrast, emphasis, reluctance or surprise.",
  "can": [
   "Set something apart with તો: એનાથી તો હું ડરતી નથી",
   "Concede reluctantly with … છે તો ખરી",
   "Play something down with આમે ય and show surprise with વળી"
  ],
  "words": [
   [
    "તો ખરી",
    "true enough (feminine; a grudging “yes”)",
    "phrase",
    "to kharī"
   ],
   [
    "આમે ય",
    "anyway, in any case",
    "phrase",
    "āme ya"
   ],
   [
    "વીજળી",
    "electricity; lightning",
    "n",
    "vījaḷī"
   ],
   [
    "અંધારું",
    "darkness; dark",
    "n",
    "andhārũ"
   ],
   [
    "અરે",
    "oh!, hey!",
    "particle",
    "are"
   ],
   [
    "બિલાડી",
    "cat",
    "n",
    "bilāḍī"
   ],
   [
    "ડરતી",
    "afraid, fearing (feminine)",
    "v",
    "ḍartī"
   ],
   [
    "કૂવો",
    "well (for water)",
    "n",
    "kūvo"
   ],
   [
    "મીઠડી",
    "sweet, darling (feminine)",
    "adj",
    "mīṭhḍī"
   ],
   [
    "કોઈક વાર",
    "sometimes",
    "phrase",
    "koīk vār"
   ],
   [
    "ફક્ત",
    "only",
    "adv",
    "phakt"
   ],
   [
    "બ્રેડની",
    "of bread (feminine)",
    "n",
    "breḍnī"
   ],
   [
    "સહેજ પણ",
    "(not) even slightly",
    "phrase",
    "sahej paṇ"
   ],
   [
    "થોડીવારમાં",
    "in a little while",
    "adv",
    "thoḍīvārmāṁ"
   ],
   [
    "હસવા લાગ્યું",
    "began to laugh (neuter)",
    "phrase",
    "hasvā lāgyuṁ"
   ],
   [
    "તાળી",
    "clap",
    "n",
    "tāḷī"
   ],
   [
    "ખરું",
    "true, right; really? (neuter)",
    "adj",
    "kharũ"
   ]
  ],
  "grammar": {
   "title": "Particles of nuance: તો, જ, ય, વળી, ખરું",
   "summary": "કોઈક વાર તું મીઠડી છોકરી છે તો ખરી. means “Sometimes you are a sweet girl, I’ll admit.”",
   "body": [
    "**તો** sets the word before it apart from others. એનાથી **તો** હું ડરતી નથી. (That, at least, I am not afraid of.) In આ **તો** બિલાડી it adds “why, it’s only …”. In થોડીવારમાં **તો** it stresses how quickly things happened.",
    "**જ** narrows to exactly one: તેણે ફક્ત બ્રેડની **એક જ** સ્લાઈસ ખાધી. (She ate only one slice of bread.) With ફક્ત the limit is stated twice, for emphasis.",
    "**તો ખરી** after the verb grants a point with a smile or some reluctance: કોઈક વાર તું મીઠડી છોકરી **છે તો ખરી**. Leave it out and the sentence is a plain compliment. In a question, કોઈ છે **ખરું**? asks “is there really anyone?”",
    "**આમે ય** waves a point away: **આમે ય** વીજળી નથી આવતી. (There’s no electricity anyway.) **વળી** in a question shows surprise: એ **વળી** શું? (Now what on earth is that?)"
   ],
   "ex": [
    [
     "અરે! આ તો બિલાડી. એનાથી તો હું ડરતી નથી.",
     "are! ā to bilāḍī. enāthī to huṁ ḍartī nathī. — Oh, it’s only the cat. That I’m not afraid of."
    ],
    [
     "હા, કોઈક વાર તું મીઠડી છોકરી છે તો ખરી.",
     "hā, koīk vār tuṁ mīṭhḍī chokrī che to kharī. — Yes, sometimes you are a sweet girl, I’ll admit."
    ],
    [
     "આમે ય વીજળી નથી આવતી.",
     "āme ya vījḷī nathī āvtī. — There’s no electricity anyway."
    ],
    [
     "તેણે ફક્ત બ્રેડની એક જ સ્લાઈસ ખાધી.",
     "teṇe phakt breḍnī ek ja slāīs khādhī. — She ate only one slice of bread."
    ],
    [
     "થોડીવારમાં તો આખું ગામ હસવા લાગ્યું. અને સૌ તાળી પાડવા લાગ્યા.",
     "thoḍīvārmāṁ to ākhuṁ gām hasvā lāgyuṁ. ane sau tāḷī pāḍvā lāgyā. — In no time the whole village began to laugh. And everyone began to clap."
    ],
    [
     "કેટલું બધું અંધારું છે! અરે! અહીં કોઈ છે? કોઈ છે ખરું?",
     "keṭluṁ badhuṁ andhāruṁ che! are! ahīṁ koī che? koī che kharuṁ? — How dark it is! Hey! Is someone here? Is there really anyone?"
    ]
   ],
   "drills": [
    [
     "Wave the point away with ય: There’s no electricity anyway.",
     [
      "આમે ય વીજળી નથી આવતી."
     ]
    ],
    [
     "A girl is speaking, with તો: That, at least, I am not afraid of.",
     [
      "એનાથી તો હું ડરતી નથી."
     ]
    ],
    [
     "Grudgingly, to a little girl: Sometimes you are a sweet girl, I’ll admit. (sweet: મીઠડી)",
     [
      "કોઈક વાર તું મીઠડી છોકરી છે તો ખરી."
     ]
    ],
    [
     "With વળી: Now what on earth is that?",
     [
      "એ વળી શું?"
     ]
    ],
    [
     "Write the missing particle, “exactly one”: તેણે ફક્ત બ્રેડની એક ___ સ્લાઈસ ખાધી.",
     [
      "જ"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the dark",
   "lines": [
    [
     "A",
     "કેટલું બધું અંધારું છે!",
     "keṭluṁ badhuṁ andhāruṁ che! — How dark it is!"
    ],
    [
     "B",
     "આમે ય વીજળી નથી આવતી.",
     "āme ya vījḷī nathī āvtī. — There’s no electricity anyway."
    ],
    [
     "A",
     "અરે! એ વળી શું?",
     "are! e vaḷī śuṁ? — Oh! Now what on earth is that?"
    ],
    [
     "B",
     "આ તો બિલાડી.",
     "ā to bilāḍī. — It’s only the cat."
    ],
    [
     "A",
     "અને એ મોટી કાળી વસ્તુ?",
     "ane e moṭī kāḷī vastu? — And that big black thing?"
    ],
    [
     "B",
     "આ તો કૂવો છે. એનાથી તો હું ડરતી નથી.",
     "ā to kūvo che. enāthī to huṁ ḍartī nathī. — It’s only the well. That I’m not afraid of."
    ],
    [
     "A",
     "તને સહેજ પણ ડર નથી લાગતો?",
     "tane sahej paṇ ḍar nathī lāgto? — Aren’t you even slightly afraid?"
    ],
    [
     "B",
     "કોઈક વાર ડર લાગે છે, એ ખરું!",
     "koīk vār ḍar lāge che, e kharuṁ! — Sometimes I do get scared, that’s true!"
    ]
   ],
   "qs": [
    {
     "q": "What is the big black thing?",
     "a": [
      "the well",
      "a well",
      "well"
     ]
    },
    {
     "q": "When is the second speaker afraid: never, sometimes or always?",
     "a": [
      "sometimes"
     ]
    }
   ]
  }
 }
]);
