import { advBlock } from './_adv.js';

// Nepali B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NE = advBlock('ne', 27, [
 {
  "level": "A2",
  "title": "म भन्दा छिटो: comparing people and things",
  "goal": "Compare two people or things with भन्दा, ask who is taller or faster, and say which one you prefer.",
  "can": [
   "Compare with X भन्दा + adjective: टम म भन्दा बहादुर छ",
   "Ask को अग्लो छ, तपाईं वा टम?",
   "Say what you prefer with X भन्दा Y रुचाउँछु and the most with सबैभन्दा"
  ],
  "words": [
   [
    "भन्दा",
    "than",
    "prep",
    "bhandā"
   ],
   [
    "छिटो",
    "fast, quickly",
    "adv",
    "chiṭo"
   ],
   [
    "अग्लो",
    "tall",
    "adj",
    "aglo"
   ],
   [
    "बहादुर",
    "brave",
    "adj",
    "bahādur"
   ],
   [
    "कडा",
    "strong (of coffee), hard",
    "adj",
    "kaḍā"
   ],
   [
    "हल्का",
    "weak, light",
    "adj",
    "halkā"
   ],
   [
    "रुचाउँछु",
    "I prefer, I like more",
    "v",
    "rucāũchu"
   ],
   [
    "सबैभन्दा",
    "most, -est (than all)",
    "adv",
    "sabaibhandā"
   ],
   [
    "अझ",
    "even more, still",
    "adv",
    "ajha"
   ],
   [
    "पोशाक",
    "dress, outfit",
    "n",
    "pośāk"
   ],
   [
    "कुद्छ",
    "runs",
    "v",
    "kudcha"
   ],
   [
    "फरक",
    "different",
    "adj",
    "pharak"
   ]
  ],
  "grammar": {
   "title": "Comparing with भन्दा",
   "summary": "Put भन्दा after the thing you compare against: टम म भन्दा बहादुर छ — Tom is braver than I am.",
   "body": [
    "To compare two people or things, Nepali puts **भन्दा** (bhandā, 'than') after the person or thing you are comparing against, and the adjective itself does not change. In **टम म भन्दा बहादुर छ** ('Tom is braver than I am') the word **बहादुर** is the ordinary word for 'brave'; there is no special 'braver' form. Nepali uses postpositions, so **भन्दा** follows its noun just as **मा** or **बाट** do.",
    "The same pattern works with adverbs and in the past. **ऊ म भन्दा छिटो कुद्छ** means 'He runs faster than I do', and **टम मेरी भन्दा छिटो थियो** means 'Tom was faster than Mary': only the verb changes (**छ** becomes **थियो**), the comparison stays the same.",
    "To ask which of two is more, use the plain adjective and join the choices with **वा** ('or'): **को अग्लो छ, तपाईं वा टम?** ('Who is taller, you or Tom?'). The answer then uses **भन्दा**: **टम म भन्दा अग्लो छ**.",
    "For 'the most', put **सबैभन्दा** ('than all') before the adjective: **पृथ्वीमा सबैभन्दा ठूलो रोमन क्याथोलिक देश ब्राजिल हो** ('Brazil is the largest Roman Catholic country on Earth'). To say what you prefer, combine **भन्दा** with **रुचाउँछु**: **म हल्का कफी भन्दा कडा कफी रुचाउँछु** ('I like strong coffee more than weak')."
   ],
   "ex": [
    [
     "टम म भन्दा बहादुर छ।",
     "ṭam ma bhandā bahādur cha — Tom is braver than I am."
    ],
    [
     "ऊ म भन्दा छिटो कुद्छ।",
     "ū ma bhandā chiṭo kudcha — He can run faster than I can."
    ],
    [
     "टम मेरी भन्दा छिटो थियो।",
     "ṭam merī bhandā chiṭo thiyo — Tom was faster than Mary."
    ],
    [
     "को अग्लो छ, तपाईं वा टम?",
     "ko aglo cha, tapāīṃ vā ṭam? — Who is taller, you or Tom?"
    ],
    [
     "म हल्का कफी भन्दा कडा कफी रुचाउँछु।",
     "ma halkā kaphī bhandā kaḍā kaphī rucāũchu — I like strong coffee more than weak."
    ],
    [
     "पृथ्वीमा सबैभन्दा ठूलो रोमन क्याथोलिक देश ब्राजिल हो।",
     "pr̥thvīmā sabaibhandā ṭhūlo roman kyāthalik deś brājil ho — Brazil is the largest Roman Catholic country on Earth."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Tom is braver than I am.",
     [
      "टम म भन्दा बहादुर छ।"
     ]
    ],
    [
     "Say in Nepali: He can run faster than I can.",
     [
      "ऊ म भन्दा छिटो कुद्छ।"
     ]
    ],
    [
     "Say in Nepali: Tom was faster than Mary.",
     [
      "टम मेरी भन्दा छिटो थियो।"
     ]
    ],
    [
     "Ask in Nepali: Who is taller, you or Tom?",
     [
      "को अग्लो छ, तपाईं वा टम?"
     ]
    ],
    [
     "Say in Nepali: I like strong coffee more than weak.",
     [
      "म हल्का कफी भन्दा कडा कफी रुचाउँछु।"
     ]
    ],
    [
     "Say in Nepali: That dress is cheap.",
     [
      "त्यो पोशाक सस्तो छ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "टम र म",
   "lines": [
    [
     "A",
     "को अग्लो छ, तपाईं वा टम?",
     "ko aglo cha, tapāīṃ vā ṭam? — Who is taller, you or Tom?"
    ],
    [
     "B",
     "टम म भन्दा अग्लो छ।",
     "ṭam ma bhandā aglo cha — Tom is taller than me."
    ],
    [
     "A",
     "के टम छिटो पनि छ?",
     "ke ṭam chiṭo pani cha? — Is Tom fast too?"
    ],
    [
     "B",
     "हो, ऊ म भन्दा छिटो कुद्छ।",
     "ho, ū ma bhandā chiṭo kudcha — Yes, he runs faster than I do."
    ],
    [
     "A",
     "म हल्का कफी भन्दा कडा कफी रुचाउँछु।",
     "ma halkā kaphī bhandā kaḍā kaphī rucāũchu — I like strong coffee more than weak."
    ],
    [
     "B",
     "म कफी भन्दा चिया रुचाउँछु।",
     "ma kaphī bhandā ciyā rucāũchu — I prefer tea to coffee."
    ]
   ],
   "qs": [
    {
     "q": "Who is taller, B or Tom?",
     "a": [
      "Tom",
      "Tom is taller"
     ]
    },
    {
     "q": "What does B prefer to coffee?",
     "a": [
      "tea"
     ]
    }
   ]
  },
  "text": {
   "title": "मेरो साथी टम",
   "kind": "Story",
   "paras": [
    [
     "टम मेरो साथी हो। टम म भन्दा अग्लो छ। ऊ म भन्दा छिटो कुद्छ।",
     "ṭam mero sāthī ho. ṭam ma bhandā aglo cha. ū ma bhandā chiṭo kudcha — Tom is my friend. Tom is taller than me. He runs faster than I do."
    ],
    [
     "टम र म सँगै नाच्यौं। म एकदम राम्रो नृत्य गर्छु। तर टम म भन्दा बहादुर छ।",
     "ṭam ra ma sãgai nācyauṃ. ma ekdam rāmro nr̥tya garchu. tara ṭam ma bhandā bahādur cha — Tom and I danced together. I dance quite well. But Tom is braver than I am."
    ],
    [
     "म हल्का कफी भन्दा कडा कफी रुचाउँछु। टमलाई चिया मन पर्छ।",
     "ma halkā kaphī bhandā kaḍā kaphī rucāũchu. ṭamlāī ciyā man parcha — I like strong coffee more than weak. Tom likes tea."
    ]
   ],
   "qs": [
    {
     "q": "Who runs faster, the narrator or Tom?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What kind of coffee does the narrator prefer?",
     "a": [
      "strong coffee",
      "strong"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description comparing yourself with a friend: who is taller, who is faster, who is braver, and what each of you prefers to drink.",
   "sub": "A good answer names the friend, makes at least three comparisons with भन्दा, and states one preference with रुचाउँछु.",
   "use": [
    "भन्दा",
    "अग्लो",
    "छिटो"
   ],
   "model": [
    "टम मेरो साथी हो। टम म भन्दा अग्लो छ। ऊ म भन्दा छिटो कुद्छ। टम म भन्दा बहादुर छ। म हल्का कफी भन्दा कडा कफी रुचाउँछु।",
    "Every comparison keeps the adjective unchanged and puts भन्दा after the person compared against."
   ]
  }
 },
 {
  "level": "B1",
  "title": "खाइसकेपछि: telling events in order",
  "goal": "Narrate a sequence of past events, saying what happened first, what happened after something else, and what came later.",
  "can": [
   "Link events with -एपछि and -इसकेपछि: अँध्यारो भएपछि, खाना खाइसकेपछि",
   "Order events with पहिले, त्यसपछि and time + पछि: ३ महिनापछि",
   "Join two actions with -एर: म फर्केर आएँ"
  ],
  "words": [
   [
    "पछि",
    "after, later",
    "prep",
    "pachi"
   ],
   [
    "त्यसपछि",
    "after that, then",
    "adv",
    "tyaspachi"
   ],
   [
    "खाइसकेपछि",
    "after (having finished) eating",
    "v",
    "khāisakepachi"
   ],
   [
    "भएपछि",
    "after (it) became",
    "v",
    "bhaepachi"
   ],
   [
    "भेटेपछि",
    "after meeting",
    "v",
    "bheṭepachi"
   ],
   [
    "फर्केर",
    "having come back",
    "v",
    "pharkera"
   ],
   [
    "सिधै",
    "straight, directly",
    "adv",
    "sidhai"
   ],
   [
    "भेटें",
    "I met",
    "v",
    "bheṭẽ"
   ],
   [
    "फर्किइन्",
    "she returned",
    "v",
    "pharkiin"
   ],
   [
    "अँध्यारो",
    "dark, darkness",
    "adj",
    "ãdhyāro"
   ],
   [
    "हुलाक कार्यालय",
    "post office",
    "n",
    "hulāk kāryālay"
   ],
   [
    "थाल्यो",
    "began, started",
    "v",
    "thālyo"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: -एपछि, -इसकेपछि and -एर",
   "summary": "Add -पछि to a verb to say 'after': उनी अँध्यारो भएपछि घर फर्किइन् — She came home after dark.",
   "body": [
    "To say 'after something happened', Nepali adds **-पछि** ('after') to the verb form ending in **-ए**: **भएपछि** ('after it became'), **भेटेपछि** ('after meeting'). Because Nepali is verb-final (SOV), the 'after' clause comes first and the main event last: **उनी अँध्यारो भएपछि घर फर्किइन्** ('She came home after dark', literally 'after it became dark she returned home').",
    "To stress that one action was completely finished before the next, Nepali uses **सक्नु** ('to finish') in the same way: **खाइसकेपछि** ('after having finished eating'). **खाना खाइसकेपछि जान्छौं** means 'We'll go after we eat'. The same clause works with any tense in the main verb: **उहाँलाई भेटेपछि मलाई पनि नाच्न मन लाग्न थाल्यो** ('after meeting him I started to like dancing, too').",
    "**पछि** also follows a time expression: **३ महिनापछि म स्थायी कर्मचारी बन्नेछु** ('After 3 months I will become a permanent employee'). The opposite idea, 'first', is **पहिले**: **म पहिले गएँ** ('I went first'). In a story, **त्यसपछि** ('after that') starts the next step.",
    "When the same person does two actions one after the other, the first verb can take **-एर** ('having done'): **म फर्केर आएँ** ('I came back', literally 'having returned, I came'). Only the last verb carries the tense and person ending."
   ],
   "ex": [
    [
     "उनी अँध्यारो भएपछि घर फर्किइन्।",
     "unī ãdhyāro bhaepachi ghar pharkiin — She came home after dark."
    ],
    [
     "खाना खाइसकेपछि जान्छौं।",
     "khānā khāisakepachi jānchauṃ — We'll go after we eat."
    ],
    [
     "उहाँलाई भेटेपछि मलाई पनि नाच्न मन लाग्न थाल्यो।",
     "uhā̃lāī bheṭepachi malāī pani nācna man lāgna thālyo — After meeting him I started to like dancing, too."
    ],
    [
     "३ महिनापछि म स्थायी कर्मचारी बन्नेछु।",
     "tīn mahināpachi ma sthāyī karmacārī bannechu — After 3 months I will become a permanent employee."
    ],
    [
     "म पहिले गएँ।",
     "ma pahile gaẽ — I went first."
    ],
    [
     "म फर्केर आएँ।",
     "ma pharkera āẽ — I came back."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: We'll go after we eat.",
     [
      "खाना खाइसकेपछि जान्छौं।"
     ]
    ],
    [
     "Say in Nepali: She came home after dark.",
     [
      "उनी अँध्यारो भएपछि घर फर्किइन्।"
     ]
    ],
    [
     "Say in Nepali: I went first.",
     [
      "म पहिले गएँ।"
     ]
    ],
    [
     "Say in Nepali: I came back.",
     [
      "म फर्केर आएँ।"
     ]
    ],
    [
     "Say in Nepali: After 3 months I will become a permanent employee.",
     [
      "३ महिनापछि म स्थायी कर्मचारी बन्नेछु।"
     ]
    ],
    [
     "Say in Nepali: I went straight to the post office.",
     [
      "म सिधै हुलाक कार्यालय गएँ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "हिजो के भयो?",
   "lines": [
    [
     "A",
     "हिजो के गर्नुभयो?",
     "hijo ke garnubhayo? — What did you do yesterday?"
    ],
    [
     "B",
     "म सिधै हुलाक कार्यालय गएँ।",
     "ma sidhai hulāk kāryālay gaẽ — I went straight to the post office."
    ],
    [
     "A",
     "त्यसपछि?",
     "tyaspachi? — And after that?"
    ],
    [
     "B",
     "हिजो मैले जापान हुँदै साइकल चलाउने दुई अमेरिकीहरूलाई भेटें।",
     "hijo maile jāpān hũdai sāikal calāune dui amerikīharūlāī bheṭẽ — Yesterday I met two Americans who are bicycling through Japan."
    ],
    [
     "A",
     "तपाईं घर कहिले जानुभयो?",
     "tapāīṃ ghar kahile jānubhayo? — When did you go home?"
    ],
    [
     "B",
     "म अँध्यारो भएपछि घर गएँ।",
     "ma ãdhyāro bhaepachi ghar gaẽ — I went home after dark."
    ],
    [
     "A",
     "भोलि के गर्ने?",
     "bholi ke garne? — What shall we do tomorrow?"
    ],
    [
     "B",
     "खाना खाइसकेपछि जान्छौं।",
     "khānā khāisakepachi jānchauṃ — We'll go after we eat."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first yesterday?",
     "a": [
      "to the post office",
      "the post office"
     ]
    },
    {
     "q": "When did B go home?",
     "a": [
      "after dark"
     ]
    }
   ]
  },
  "text": {
   "title": "हिजोको दिन",
   "kind": "Story",
   "paras": [
    [
     "हिजो म सिधै हुलाक कार्यालय गएँ। त्यसपछि मैले टमलाई क्लबमा भेटें।",
     "hijo ma sidhai hulāk kāryālay gaẽ. tyaspachi maile ṭamlāī klabmā bheṭẽ — Yesterday I went straight to the post office. After that I met Tom at a club."
    ],
    [
     "टम र म सँगै नाच्यौं। टमलाई भेटेपछि मलाई पनि नाच्न मन लाग्न थाल्यो।",
     "ṭam ra ma sãgai nācyauṃ. ṭamlāī bheṭepachi malāī pani nācna man lāgna thālyo — Tom and I danced together. After meeting Tom I started to like dancing, too."
    ],
    [
     "म अँध्यारो भएपछि घर गएँ। म भोलि बिदामा छु।",
     "ma ãdhyāro bhaepachi ghar gaẽ. ma bholi bidāmā chu — I went home after dark. I'm off tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "Where did the narrator meet Tom?",
     "a": [
      "at a club",
      "a club"
     ]
    },
    {
     "q": "What did the narrator start to like after meeting Tom?",
     "a": [
      "dancing"
     ]
    },
    {
     "q": "When did the narrator go home?",
     "a": [
      "after dark"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "भर्खरै, अझै: what has happened so far",
  "goal": "Say what has just happened, what has not happened yet and what has changed so far, using the present perfect.",
  "can": [
   "Form the present perfect with -एको छु / -एका छन्: मैले सुधार गरेको छु",
   "Say 'not yet' with अझै … -एको छैन",
   "Use भर्खरै, अहिलेसम्म and त्यसबेलादेखि with results"
  ],
  "words": [
   [
    "भर्खरै",
    "just, just now",
    "adv",
    "bharkharai"
   ],
   [
    "अझै",
    "yet, still",
    "adv",
    "ajhai"
   ],
   [
    "अहिलेसम्म",
    "so far, until now",
    "adv",
    "ahilesamma"
   ],
   [
    "त्यसबेलादेखि",
    "since then",
    "adv",
    "tyasbelādekhi"
   ],
   [
    "सुधार",
    "improvement",
    "n",
    "sudhār"
   ],
   [
    "छुट्यो",
    "left, departed (a vehicle)",
    "v",
    "chuṭyo"
   ],
   [
    "भागेका",
    "(have) fled",
    "v",
    "bhāgekā"
   ],
   [
    "बढेको",
    "(has) grown, increased",
    "v",
    "baḍheko"
   ],
   [
    "बनाएका",
    "(have) made",
    "v",
    "banāekā"
   ],
   [
    "पक्कै",
    "definitely, surely",
    "adv",
    "pakkai"
   ],
   [
    "मद्दत",
    "help",
    "n",
    "maddat"
   ],
   [
    "अभाव",
    "shortage, lack",
    "n",
    "abhāv"
   ],
   [
    "देख्नुभयो",
    "you (hon.) saw, have seen",
    "v",
    "dekhnubhayo"
   ]
  ],
  "grammar": {
   "title": "The present perfect: results so far",
   "summary": "Use the -एको participle with छु/छ for a present result: मैले सुधार गरेको छु — I have improved.",
   "body": [
    "The present perfect is built from the participle in **-एको** plus the present of हुनु: **गरेको छु** ('I have done'), **भएको छु** ('I have become'). It presents a past event as a result that matters now. With a transitive verb the subject still takes **ले**: **मैले सुधार गरेको छु** ('I have improved'); with an intransitive verb it does not: **म भर्खरै बिरामी भएको छु** ('I've just been sick').",
    "With plural or respectful subjects the participle ends in **-एका** and the verb is **छन्**: **राष्ट्रपति राजधानीबाट भागेका छन्** ('The President has fled the capital'), **सामीले थप भिडियोहरू बनाएका छन्** ('Sami made more videos').",
    "'Not yet' is **अझै** with the negative **-एको छैन**: **मैले अझै मेरो कफी खाएको छैन** ('I haven't had my coffee yet'). Nepali shows negation as a verb suffix, so the negative sits on **छैन**, not on the participle.",
    "Time words frame the result. **भर्खरै** means 'just': **बस भर्खरै छुट्यो** ('The bus has just left') — here the simple past is used. **अहिलेसम्म** asks 'so far': **अहिलेसम्म के देख्नुभयो?** ('What have you seen so far?'). **त्यसबेलादेखि** ('since then') pairs with the perfect: **त्यसबेलादेखि, चीनको आर्थिक आकार 90 गुणा बढेको छ** ('Since then, China's economic size has grown by 90 times')."
   ],
   "ex": [
    [
     "मैले सुधार गरेको छु।",
     "maile sudhār gareko chu — I have improved."
    ],
    [
     "म भर्खरै बिरामी भएको छु।",
     "ma bharkharai birāmī bhaeko chu — I've just been sick."
    ],
    [
     "मैले अझै मेरो कफी खाएको छैन।",
     "maile ajhai mero kaphī khāeko chaina — I haven't had my coffee yet."
    ],
    [
     "राष्ट्रपति राजधानीबाट भागेका छन्।",
     "rāṣṭrapati rājdhānībāṭa bhāgekā chan — The President has fled the capital."
    ],
    [
     "यसले पक्कै पनि मलाई मद्दत गरेको छ।",
     "yasle pakkai pani malāī maddat gareko cha — It has definitely helped me."
    ],
    [
     "खाद्यान्नको अभाव भएको छ।",
     "khādyānnako abhāv bhaeko cha — Food has been in short supply."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: I have improved.",
     [
      "मैले सुधार गरेको छु।"
     ]
    ],
    [
     "Say in Nepali: I've just been sick.",
     [
      "म भर्खरै बिरामी भएको छु।"
     ]
    ],
    [
     "Say in Nepali: The bus has just left.",
     [
      "बस भर्खरै छुट्यो।"
     ]
    ],
    [
     "Say in Nepali: I haven't had my coffee yet.",
     [
      "मैले अझै मेरो कफी खाएको छैन।"
     ]
    ],
    [
     "Ask in Nepali (polite): What have you seen so far?",
     [
      "अहिलेसम्म के देख्नुभयो?"
     ]
    ],
    [
     "Say in Nepali: The President has fled the capital.",
     [
      "राष्ट्रपति राजधानीबाट भागेका छन्।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "अब कस्तो छ?",
   "lines": [
    [
     "A",
     "तपाईं कस्तो हुनुहुन्छ?",
     "tapāīṃ kasto hunuhuncha? — How are you?"
    ],
    [
     "B",
     "म भर्खरै बिरामी भएको छु।",
     "ma bharkharai birāmī bhaeko chu — I've just been sick."
    ],
    [
     "A",
     "अब तपाईं ठीक हुनुहुन्छ?",
     "aba tapāīṃ ṭhīk hunuhuncha? — Are you all right now?"
    ],
    [
     "B",
     "हो, मैले सुधार गरेको छु।",
     "ho, maile sudhār gareko chu — Yes, I have improved."
    ],
    [
     "A",
     "कफी खाऔं?",
     "kaphī khāauṃ? — Shall we have a coffee?"
    ],
    [
     "B",
     "हो, मैले अझै मेरो कफी खाएको छैन।",
     "ho, maile ajhai mero kaphī khāeko chaina — Yes, I haven't had my coffee yet."
    ],
    [
     "A",
     "ओहो, बस भर्खरै छुट्यो।",
     "oho, bas bharkharai chuṭyo — Oh, the bus has just left."
    ]
   ],
   "qs": [
    {
     "q": "What has just happened to B?",
     "a": [
      "B has been sick",
      "been sick",
      "B was sick"
     ]
    },
    {
     "q": "What has B not had yet?",
     "a": [
      "coffee",
      "their coffee"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "सधैं, प्राय, गर्ने गर्दथिन्: habits and change",
  "goal": "Describe how often you do things, what someone used to do, and what has changed these days.",
  "can": [
   "Use सधैं, प्राय, सामान्यतया and हरेक with the present habitual",
   "Say what someone used to do with -ने गर्दथिन्",
   "Describe change with आजकल, अझै पनि and बानी छ / छैन"
  ],
  "words": [
   [
    "सधैं",
    "always",
    "adv",
    "sadhaiṃ"
   ],
   [
    "प्राय",
    "often, usually",
    "adv",
    "prāya"
   ],
   [
    "सामान्यतया",
    "usually, generally",
    "adv",
    "sāmānyatayā"
   ],
   [
    "कम्तिमा",
    "at least",
    "adv",
    "kamtimā"
   ],
   [
    "पटक",
    "time (occasion)",
    "n",
    "paṭak"
   ],
   [
    "सबेरै",
    "early",
    "adv",
    "saberai"
   ],
   [
    "आजकल",
    "these days, nowadays",
    "adv",
    "ājkal"
   ],
   [
    "बानी",
    "habit",
    "n",
    "bānī"
   ],
   [
    "अझै पनि",
    "still",
    "adv",
    "ajhai pani"
   ],
   [
    "गर्दथिन्",
    "she used to do",
    "v",
    "gardathin"
   ],
   [
    "मेहनत",
    "hard work, effort",
    "n",
    "mehanat"
   ],
   [
    "आइतबार",
    "Sunday",
    "n",
    "āitabār"
   ],
   [
    "उठ्नुहुन्छ",
    "(he/she, hon.) gets up",
    "v",
    "uṭhnuhuncha"
   ]
  ],
  "grammar": {
   "title": "Frequency, past habits and change",
   "summary": "Put a frequency word before the verb: मेरी आमा सधैं बिहान सबेरै उठ्नुहुन्छ — Mother always gets up early in the morning.",
   "body": [
    "Frequency words such as **सधैं** ('always'), **प्राय** ('often') and **सामान्यतया** ('usually') sit before the verb, which is in the present habitual: **मेरी आमा सधैं बिहान सबेरै उठ्नुहुन्छ** ('Mother always gets up early in the morning'), **म प्राय टमसँग काम गर्छु** ('I often work with Tom').",
    "To count how often, use **पटक** ('time') with a number, and **दिनमा** ('in a day') for the period: **म सामान्यतया दिनमा कम्तिमा दुई पटक भात खान्छु** ('I usually eat rice at least twice a day'). **हरेक** ('every') goes before the time word: **उनी हरेक आइतबार टेनिस खेल्ने गर्दथिन्**.",
    "That last sentence shows the past habit: the **-ने** form of the verb plus a past form of गर्नु, here **गर्दथिन्**, means 'used to': 'She used to play tennis every Sunday'.",
    "For change and the present situation, **आजकल** ('these days') combines with the progressive: **सुसान आजकल धेरै कडा मेहनत गरिरहेकी छिन्** ('Susan is working very hard these days'). **अझै पनि** asks whether a habit continues: **के टम अझै पनि गल्फ खेल्छन्?** ('Does Tom still play golf?'). A habit itself is **बानी**: **मलाई सार्वजनिक रूपमा भाषण गर्ने बानी छैन** ('I'm not used to making speeches in public')."
   ],
   "ex": [
    [
     "मेरी आमा सधैं बिहान सबेरै उठ्नुहुन्छ।",
     "merī āmā sadhaiṃ bihāna saberai uṭhnuhuncha — Mother always gets up early in the morning."
    ],
    [
     "म सामान्यतया दिनमा कम्तिमा दुई पटक भात खान्छु।",
     "ma sāmānyatayā dinmā kamtimā dui paṭak bhāt khānchu — I usually eat rice at least twice a day."
    ],
    [
     "उनी हरेक आइतबार टेनिस खेल्ने गर्दथिन्।",
     "unī harek āitabār ṭenis khelne gardathin — She used to play tennis every Sunday."
    ],
    [
     "सुसान आजकल धेरै कडा मेहनत गरिरहेकी छिन्।",
     "susān ājkal dherai kaḍā mehanat garirahekī chin — Susan is working very hard these days."
    ],
    [
     "के टम अझै पनि गल्फ खेल्छन्?",
     "ke ṭam ajhai pani galph khelchan? — Does Tom still play golf?"
    ],
    [
     "मलाई सार्वजनिक रूपमा भाषण गर्ने बानी छैन।",
     "malāī sārvajanik rūpmā bhāṣaṇ garne bānī chaina — I'm not used to making speeches in public."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Mother always gets up early in the morning.",
     [
      "मेरी आमा सधैं बिहान सबेरै उठ्नुहुन्छ।"
     ]
    ],
    [
     "Say in Nepali: She used to play tennis every Sunday.",
     [
      "उनी हरेक आइतबार टेनिस खेल्ने गर्दथिन्।"
     ]
    ],
    [
     "Say in Nepali: I usually eat rice at least twice a day.",
     [
      "म सामान्यतया दिनमा कम्तिमा दुई पटक भात खान्छु।"
     ]
    ],
    [
     "Say in Nepali: I often work with Tom.",
     [
      "म प्राय टमसँग काम गर्छु।"
     ]
    ],
    [
     "Say in Nepali: I'm not used to making speeches in public.",
     [
      "मलाई सार्वजनिक रूपमा भाषण गर्ने बानी छैन।"
     ]
    ],
    [
     "Ask in Nepali: Does Tom still play golf?",
     [
      "के टम अझै पनि गल्फ खेल्छन्?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "आजकल के गर्छन्?",
   "lines": [
    [
     "A",
     "के टम अझै पनि गल्फ खेल्छन्?",
     "ke ṭam ajhai pani galph khelchan? — Does Tom still play golf?"
    ],
    [
     "B",
     "होइन। टम अहिले सुपरमार्केटमा काम गर्दैछ।",
     "hoina. ṭam ahile suparmārkeṭmā kām gardaicha — No. Tom is working at a supermarket now."
    ],
    [
     "A",
     "र सुसान?",
     "ra susān? — And Susan?"
    ],
    [
     "B",
     "सुसान आजकल धेरै कडा मेहनत गरिरहेकी छिन्।",
     "susān ājkal dherai kaḍā mehanat garirahekī chin — Susan is working very hard these days."
    ],
    [
     "A",
     "उनी हरेक आइतबार टेनिस खेल्ने गर्दथिन्।",
     "unī harek āitabār ṭenis khelne gardathin — She used to play tennis every Sunday."
    ],
    [
     "B",
     "हो, तर अब समय छैन।",
     "ho, tara aba samay chaina — Yes, but now there is no time."
    ]
   ],
   "qs": [
    {
     "q": "Where does Tom work now?",
     "a": [
      "at a supermarket",
      "a supermarket"
     ]
    },
    {
     "q": "What did Susan use to do every Sunday?",
     "a": [
      "play tennis",
      "tennis"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe in 80–100 words your daily routine and the habits of someone in your family: what they always or often do, how many times a day you do something, and one thing you are not used to doing.",
   "sub": "A good answer uses at least two frequency words, one count with पटक, and one sentence with बानी.",
   "use": [
    "सधैं",
    "प्राय",
    "बानी"
   ],
   "model": [
    "म सामान्यतया बिहान छ बजे उठ्छु। मेरी आमा सधैं मभन्दा सबेरै उठ्नुहुन्छ र हामी सबैका लागि चिया बनाउनुहुन्छ। म दिनमा कम्तिमा दुई पटक भात खान्छु, र तीन पटक चिया पिउँछु। खाना खाएपछि म बसमा काममा जान्छु। म प्राय टमसँग काम गर्छु। साँझ मेरो बुबा प्राय बगैंचामा काम गर्नुहुन्छ, र कहिलेकाहीं छिमेकीहरूसँग कुरा गर्नुहुन्छ। हप्तामा एक पटक हामी सबै सँगै बजार जान्छौं। मलाई सार्वजनिक रूपमा भाषण गर्ने बानी छैन। तर आजकल मैले कार्यालयमा धेरै मानिसहरूको अगाडि बोल्नुपर्छ, त्यसैले म हरेक दिन घरमा अभ्यास गर्छु। आमा सधैं मेरो कुरा सुन्नुहुन्छ, र प्राय हाँस्नुहुन्छ।",
    "Frequency words stand before the verb, and the habit noun बानी is used with छैन."
   ]
  }
 },
 {
  "level": "B1",
  "title": "जाने योजना: plans and intentions",
  "goal": "Say what you want to do, what you are planning and what you have decided, and talk about arranged future events.",
  "can": [
   "Say what you want with -न चाहन्छु and चाहन्न",
   "Describe plans with -ने योजनामा छौं and decisions with -ने निर्णय गरें",
   "Use the progressive for arranged events: अर्को हप्ता परीक्षा आउँदैछ"
  ],
  "words": [
   [
    "योजना",
    "plan",
    "n",
    "yojanā"
   ],
   [
    "निर्णय",
    "decision",
    "n",
    "nirṇay"
   ],
   [
    "चाहन्छु",
    "I want, I would like",
    "v",
    "cāhanchu"
   ],
   [
    "चाहन्न",
    "I don't want",
    "v",
    "cāhanna"
   ],
   [
    "चाहन्थे",
    "(he) wanted",
    "v",
    "cāhanthe"
   ],
   [
    "पर्खने",
    "to wait (verbal noun)",
    "v",
    "parkhane"
   ],
   [
    "हप्ता",
    "week",
    "n",
    "haptā"
   ],
   [
    "परीक्षा",
    "exam",
    "n",
    "parīkṣā"
   ],
   [
    "प्रस्थान",
    "departure",
    "n",
    "prasthān"
   ],
   [
    "छोड्दै",
    "leaving",
    "v",
    "choḍdai"
   ],
   [
    "बस्न",
    "to stay",
    "v",
    "basna"
   ],
   [
    "केवल",
    "only, just",
    "adv",
    "keval"
   ],
   [
    "सहयोगी",
    "helpful",
    "adj",
    "sahayogī"
   ],
   [
    "अर्को शरद ऋतुमा",
    "next autumn",
    "phrase",
    "arko śarad r̥tumā"
   ]
  ],
  "grammar": {
   "title": "Intentions: -न चाहन्छु, -ने योजना and -ने निर्णय",
   "summary": "Put the infinitive in -न before चाहन्छु to say what you want: म अझै केही दिन यहाँ बस्न चाहन्छु — I'd like to stay here for a few more days.",
   "body": [
    "To say what you want to do, put the verb in its **-न** form before **चाहन्छु**: **म अझै केही दिन यहाँ बस्न चाहन्छु** ('I'd like to stay here for a few more days'). The negative ending is on the verb of wanting: **म कसैलाई चोट पुर्याउन चाहन्न** ('I don't want anybody to get hurt'). The past is **चाहन्थे**: **टम केवल सहयोगी हुन चाहन्थे** ('Tom just wanted to be helpful').",
    "A plan uses the **-ने** form with **योजनामा** ('in the plan'): **टम र म अर्को शरद ऋतुमा अष्ट्रेलिया जाने योजनामा छौं** ('Tom and I are planning on going to Australia next fall'). The **-ने** form works like 'going-to': **जाने योजना** is 'the plan of going'.",
    "A decision uses the same **-ने** form with **निर्णय गर्नु**: **मैले पर्खने निर्णय गरें** ('I decided to wait'). Because **गर्नु** is transitive, the subject takes **ले**: **मैले**.",
    "For something already arranged, Nepali can use the progressive, as English does: **म यो कम्पनी छोड्दै छु** ('I am leaving this company'), **अर्को हप्ता परीक्षा आउँदैछ** ('The exam is coming up next week'). For a scheduled trip you can ask **उहाँ कहिले बेइजिङ प्रस्थान गर्नुहुन्छ?** ('When will he leave for Beijing?')."
   ],
   "ex": [
    [
     "म अझै केही दिन यहाँ बस्न चाहन्छु।",
     "ma ajhai kehī din yahā̃ basna cāhanchu — I'd like to stay here for a few more days."
    ],
    [
     "टम र म अर्को शरद ऋतुमा अष्ट्रेलिया जाने योजनामा छौं।",
     "ṭam ra ma arko śarad r̥tumā aṣṭreliyā jāne yojanāmā chauṃ — Tom and I are planning on going to Australia next fall."
    ],
    [
     "मैले पर्खने निर्णय गरें।",
     "maile parkhane nirṇay garẽ — I decided to wait."
    ],
    [
     "म यो कम्पनी छोड्दै छु।",
     "ma yo kampanī choḍdai chu — I am leaving this company."
    ],
    [
     "अर्को हप्ता परीक्षा आउँदैछ।",
     "arko haptā parīkṣā āũdaicha — The exam is coming up next week."
    ],
    [
     "टम केवल सहयोगी हुन चाहन्थे।",
     "ṭam keval sahayogī huna cāhanthe — Tom just wanted to be helpful."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: I decided to wait.",
     [
      "मैले पर्खने निर्णय गरें।"
     ]
    ],
    [
     "Say in Nepali: I'd like to stay here for a few more days.",
     [
      "म अझै केही दिन यहाँ बस्न चाहन्छु।"
     ]
    ],
    [
     "Say in Nepali: Tom and I are planning on going to Australia next fall.",
     [
      "टम र म अर्को शरद ऋतुमा अष्ट्रेलिया जाने योजनामा छौं।"
     ]
    ],
    [
     "Say in Nepali: The exam is coming up next week.",
     [
      "अर्को हप्ता परीक्षा आउँदैछ।"
     ]
    ],
    [
     "Say in Nepali: I don't want anybody to get hurt.",
     [
      "म कसैलाई चोट पुर्याउन चाहन्न।"
     ]
    ],
    [
     "Ask in Nepali (polite): When will he leave for Beijing?",
     [
      "उहाँ कहिले बेइजिङ प्रस्थान गर्नुहुन्छ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "अर्को शरद ऋतुमा",
   "lines": [
    [
     "A",
     "टम र म अर्को शरद ऋतुमा अष्ट्रेलिया जाने योजनामा छौं।",
     "ṭam ra ma arko śarad r̥tumā aṣṭreliyā jāne yojanāmā chauṃ — Tom and I are planning on going to Australia next fall."
    ],
    [
     "B",
     "साँच्चै? म यो कम्पनी छोड्दै छु।",
     "sā̃ccai? ma yo kampanī choḍdai chu — Really? I am leaving this company."
    ],
    [
     "A",
     "किन?",
     "kina? — Why?"
    ],
    [
     "B",
     "म अझ धेरै सिक्न चाहन्छु।",
     "ma ajha dherai sikna cāhanchu — I want to learn more."
    ],
    [
     "A",
     "तपाईं कहिले जानुहुन्छ?",
     "tapāīṃ kahile jānuhuncha? — When are you going?"
    ],
    [
     "B",
     "मैले अर्को हप्ता जाने निर्णय गरें।",
     "maile arko haptā jāne nirṇay garẽ — I decided to go next week."
    ],
    [
     "A",
     "म तपाईलाई शुभ दिनको कामना गर्दछु!",
     "ma tapāīlāī śubh dinko kāmanā gardachu! — I wish you a nice day!"
    ]
   ],
   "qs": [
    {
     "q": "Where are A and Tom planning to go?",
     "a": [
      "to Australia",
      "Australia"
     ]
    },
    {
     "q": "When has B decided to go?",
     "a": [
      "next week"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "काश … भए: wishes and what could have been",
  "goal": "Express regret about the past, say what someone could have done, and describe acting as if something were true.",
  "can": [
   "Express regret with काश … -एको भए: काश मैले टमलाई विश्वास नगरेको भए",
   "Say 'could have' with सक्थ्यो / सक्थे / सक्नुहुन्थ्यो and 'would not' with -ने थिएन",
   "Say 'as if' with जस्तो व्यवहार गर्नु and जसरी"
  ],
  "words": [
   [
    "काश",
    "if only, I wish",
    "particle",
    "kāś"
   ],
   [
    "विश्वास",
    "trust, belief",
    "n",
    "viśvās"
   ],
   [
    "नगरेको",
    "not having done",
    "v",
    "nagareko"
   ],
   [
    "सक्थे",
    "(he) could have",
    "v",
    "sakthe"
   ],
   [
    "सक्थ्यो",
    "(it) could have",
    "v",
    "sakthyo"
   ],
   [
    "सक्नुहुन्थ्यो",
    "(he, hon.) could have",
    "v",
    "saknuhunthyo"
   ],
   [
    "सोचेँ",
    "I thought",
    "v",
    "socẽ"
   ],
   [
    "रुने",
    "(who) would cry",
    "v",
    "rune"
   ],
   [
    "थिएन",
    "was not",
    "v",
    "thiena"
   ],
   [
    "व्यवहार",
    "behaviour, conduct",
    "n",
    "vyavahār"
   ],
   [
    "जसरी",
    "as, in the way that",
    "conj",
    "jasarī"
   ],
   [
    "प्रभावशाली",
    "impressive, impactful",
    "adj",
    "prabhāvśālī"
   ],
   [
    "दृश्य",
    "view, scene",
    "n",
    "dr̥śya"
   ]
  ],
  "grammar": {
   "title": "Unreal past: wishes, could-have and as-if",
   "summary": "Use काश with a negative -एको भए to regret the past: काश मैले टमलाई विश्वास नगरेको भए — I wish I hadn't believed Tom.",
   "body": [
    "To regret something in the past, Nepali opens with **काश** ('if only') and ends with the **-एको** participle plus **भए** ('if it had been'): **काश मैले टमलाई विश्वास नगरेको भए** ('I wish I hadn't believed Tom'). The negative is the prefix **न-** on the participle (**नगरेको**, 'not having done'), and the subject keeps **ले** because **विश्वास गर्नु** is transitive.",
    "'Could have' is the verb **सक्नु** with the past-habitual ending **-थ्यो**: **टमले गर्न सक्थे** ('Tom could have done it'), **ट्राइसेराटोप्सले काण्ड खानुभन्दा पहिले यसको बलियो चुच्चो प्रयोग गरी पातहरू उखाल्न सक्थ्यो** ('A Triceratops could have used its strong beak to strip off the leaves'). The honorific form is **सक्नुहुन्थ्यो**: **उहाँले आफ्ना जनताको लागि धेरै गर्नुभयो, तर उहाँले अझ धेरै गर्न सक्नुहुन्थ्यो**.",
    "'Would not' about a hypothetical reaction uses the **-ने** form with **थिएन**: **टम रुने थिएन** ('Tom wouldn't cry'). A mistaken past belief is reported with **सोचेँ कि**: **मैले सोचेँ कि हामीले त्यसो गर्नु पर्दैन** ('I thought that we wouldn't have to do that').",
    "'As if' is expressed with **जस्तो व्यवहार गर्नु** ('behave like'): **केही भएको छैन जस्तो व्यवहार गर्नुहोस्** ('Act as if nothing happened'), or with **जसरी** after a participle: **तपाईँ खाली अलकत्रामा चलाएको जसरी गाडी चलाउन सक्नुहुन्न** ('you cannot drive as if you were on bare asphalt')."
   ],
   "ex": [
    [
     "काश मैले टमलाई विश्वास नगरेको भए।",
     "kāś maile ṭamlāī viśvās nagareko bhae — I wish I hadn't believed Tom."
    ],
    [
     "टमले गर्न सक्थे।",
     "ṭamle garna sakthe — Tom could have done it."
    ],
    [
     "उहाँले आफ्ना जनताको लागि धेरै गर्नुभयो, तर उहाँले अझ धेरै गर्न सक्नुहुन्थ्यो।",
     "uhā̃le āphnā jantāko lāgi dherai garnubhayo, tara uhā̃le ajha dherai garna saknuhunthyo — He did a lot for his people, but he could have done much more."
    ],
    [
     "टम रुने थिएन।",
     "ṭam rune thiena — Tom wouldn't cry."
    ],
    [
     "केही भएको छैन जस्तो व्यवहार गर्नुहोस्।",
     "kehī bhaeko chaina jasto vyavahār garnuhos — Act as if nothing happened."
    ],
    [
     "यस्तो प्रभावशाली दृश्य कसको आँखाले देखेको होला ?",
     "yasto prabhāvśālī dr̥śya kasko ā̃khāle dekheko holā? — Whose eyes would have seen such an impactful view?"
    ]
   ],
   "drills": [
    [
     "Say in Nepali: I wish I hadn't believed Tom.",
     [
      "काश मैले टमलाई विश्वास नगरेको भए।"
     ]
    ],
    [
     "Say in Nepali: Tom could have done it.",
     [
      "टमले गर्न सक्थे।"
     ]
    ],
    [
     "Say in Nepali: Tom wouldn't cry.",
     [
      "टम रुने थिएन।"
     ]
    ],
    [
     "Say in Nepali (polite): Act as if nothing happened.",
     [
      "केही भएको छैन जस्तो व्यवहार गर्नुहोस्।"
     ]
    ],
    [
     "Say in Nepali: I thought that we wouldn't have to do that.",
     [
      "मैले सोचेँ कि हामीले त्यसो गर्नु पर्दैन।"
     ]
    ],
    [
     "Say in Nepali (about a respected leader): He did a lot for his people, but he could have done much more.",
     [
      "उहाँले आफ्ना जनताको लागि धेरै गर्नुभयो, तर उहाँले अझ धेरै गर्न सक्नुहुन्थ्यो।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "काश …",
   "lines": [
    [
     "A",
     "काश मैले टमलाई विश्वास नगरेको भए।",
     "kāś maile ṭamlāī viśvās nagareko bhae — I wish I hadn't believed Tom."
    ],
    [
     "B",
     "किन? के भयो?",
     "kina? ke bhayo? — Why? What happened?"
    ],
    [
     "A",
     "टमले गर्न सक्थे।",
     "ṭamle garna sakthe — Tom could have done it."
    ],
    [
     "B",
     "मैले सोचेँ कि हामीले त्यसो गर्नु पर्दैन।",
     "maile socẽ ki hāmīle tyaso garnu pardaina — I thought that we wouldn't have to do that."
    ],
    [
     "A",
     "अब के गर्ने?",
     "aba ke garne? — What do we do now?"
    ],
    [
     "B",
     "केही भएको छैन जस्तो व्यवहार गर्नुहोस्।",
     "kehī bhaeko chaina jasto vyavahār garnuhos — Act as if nothing happened."
    ],
    [
     "A",
     "म त्यसो गर्न सक्दिन।",
     "ma tyaso garna saktina — I can't do that."
    ]
   ],
   "qs": [
    {
     "q": "What does A regret?",
     "a": [
      "believing Tom",
      "having believed Tom"
     ]
    },
    {
     "q": "What does B advise A to do?",
     "a": [
      "act as if nothing happened"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a reflection (100–130 words) on a past situation you regret: what you wish you had not done, what someone could have done, and how you behaved afterwards.",
   "sub": "A good answer opens with a काश sentence, uses at least one 'could have' form with सक्थ्यो / सक्थे / सक्नुहुन्थ्यो, and ends with what you can or cannot do now.",
   "use": [
    "काश",
    "विश्वास",
    "सक्थे"
   ],
   "model": [
    "काश मैले टमलाई विश्वास नगरेको भए। गत वर्ष हामीले सँगै एउटा सानो पसल खोल्यौं। टमले पैसाको सबै काम गर्थे, र मैले एक पटक पनि हिसाब हेरिनँ। केही महिनापछि मैले थाहा पाएँ कि उनले पसलको भाडा तिरेका थिएनन्। उनले मलाई यो समस्याको बारेमा पहिले नै भन्न सक्थे, तर उनी चुप बसे। गल्ती मेरो पनि थियो। मैले हरेक महिना हिसाब हेर्न सक्थें, तर मैले त्यसो गरिनँ। त्यो दिन म धेरै रिसाएँ, र त्यसपछि मैले धेरै दिनसम्म उनको फोन पनि उठाइनँ। काश मैले त्यस्तो व्यवहार नगरेको भए। मेरी दिदीले हामीलाई मद्दत गर्न सक्नुहुन्थ्यो, तर हामीले उहाँलाई केही भनेनौं। अब पसल बन्द भइसकेको छ। म केही भएको छैन जस्तो व्यवहार गर्न सक्दिनँ, तर म टमलाई भेटेर माफी माग्न सक्छु।",
    "It moves from regret (काश … भए) to unrealised possibilities (सक्थे, सक्थें, सक्नुहुन्थ्यो), tells how the writer behaved and ends with what is possible now. The story is invented."
   ]
  }
 },
 {
  "level": "B2",
  "title": "कारणले, ले गर्दा: cause and effect",
  "goal": "Explain causes and their effects within and across sentences, in conversation and in written reports.",
  "can": [
   "State a cause with … को कारणले / का कारण and the instrumental ले",
   "Link cause and effect with -एर, -एकोमा and -एको हुनाले",
   "Give a reason after the main clause with किनकि"
  ],
  "words": [
   [
    "कारणले",
    "because of, due to",
    "prep",
    "kāraṇle"
   ],
   [
    "कारण",
    "reason, cause",
    "n",
    "kāraṇ"
   ],
   [
    "बोझले",
    "by the weight",
    "n",
    "bojhle"
   ],
   [
    "भाँचियो",
    "broke, was broken",
    "v",
    "bhā̃ciyo"
   ],
   [
    "पढेर",
    "having read, by reading",
    "v",
    "paḍhera"
   ],
   [
    "किनकि",
    "because, since",
    "conj",
    "kinaki"
   ],
   [
    "हुनाले",
    "because (it) is / was",
    "conj",
    "hunāle"
   ],
   [
    "भएकोमा",
    "for having been",
    "v",
    "bhaekomā"
   ],
   [
    "माफी",
    "apology, forgiveness",
    "n",
    "māphī"
   ],
   [
    "अवसर",
    "opportunity",
    "n",
    "avasar"
   ],
   [
    "बाधा",
    "obstacle, hindrance",
    "n",
    "bādhā"
   ],
   [
    "चरम",
    "extreme",
    "adj",
    "caram"
   ],
   [
    "निरन्तर",
    "constant, continuous",
    "adj",
    "nirantar"
   ],
   [
    "टुटफुट",
    "wear and tear",
    "n",
    "ṭuṭphuṭ"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences",
   "summary": "Add को कारणले to a noun to give a cause: टमले तिम्रो कारणले छोड्यो — Tom left because of you.",
   "body": [
    "The commonest way to name a cause is a genitive noun followed by **कारणले** or **कारण** ('because of'): **टमले तिम्रो कारणले छोड्यो** ('Tom left because of you'); in formal reports the plural genitive **-का** appears: **पिसाउने बरफका साथसाथै चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ** ('In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts').",
    "The instrumental **ले** can itself mark a natural cause, not just the doer: **हिउँको बोझले हाँगा भाँचियो** ('The branch broke under the weight of the snow'). Likewise **फलामले वाहनहरूको काठका पाङ्ग्राहरूमा बढी टुटफुट गरायो** ('the iron caused more wear on the wooden wheels').",
    "A verb in **-एर** can state the cause of a feeling: **यो वाक्य पढेर मलाई पिउन मन लाग्यो** ('Reading this sentence made me want to drink'). The participle with **-मा** gives the reason for an apology or a feeling: **धेरै ढिलो भएकोमा माफी चाहन्छु** ('Sorry for being so late').",
    "Across clauses, a reason can follow the main statement with **किनकि**: **यसले अरोरा बोरलिसलाई हेर्नका लागि राम्रो अवसर प्रदान गर्छ, किनकि आकाश प्राय:जसो समयमा अध्यारो हुने छ** ('This offers a good opportunity to see the Aurora borealis, as the sky will be dark more or less around the clock'). Or the reason comes first with **-एको हुनाले**: **कुनै राष्ट्रिय कार्यकारी र न्यायपालिका नभएको हुनाले** ('because there was no national executive or judiciary')."
   ],
   "ex": [
    [
     "टमले तिम्रो कारणले छोड्यो।",
     "ṭamle timro kāraṇle choḍyo — Tom left because of you."
    ],
    [
     "हिउँको बोझले हाँगा भाँचियो।",
     "hiũko bojhle hā̃gā bhā̃ciyo — The branch broke under the weight of the snow."
    ],
    [
     "यो वाक्य पढेर मलाई पिउन मन लाग्यो।",
     "yo vākya paḍhera malāī piuna man lāgyo — Reading this sentence made me want to drink."
    ],
    [
     "धेरै ढिलो भएकोमा माफी चाहन्छु।",
     "dherai ḍhilo bhaekomā māphī cāhanchu — Sorry for being so late."
    ],
    [
     "पिसाउने बरफका साथसाथै चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ।",
     "pisāune baraphkā sāthsāthai caram mausamkā kāraṇ uddhār kāryamā bādhā puryāiraheko cha — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Tom left because of you.",
     [
      "टमले तिम्रो कारणले छोड्यो।"
     ]
    ],
    [
     "Say in Nepali: The branch broke under the weight of the snow.",
     [
      "हिउँको बोझले हाँगा भाँचियो।"
     ]
    ],
    [
     "Say in Nepali: Reading this sentence made me want to drink.",
     [
      "यो वाक्य पढेर मलाई पिउन मन लाग्यो।"
     ]
    ],
    [
     "Say in Nepali: Sorry for being so late.",
     [
      "धेरै ढिलो भएकोमा माफी चाहन्छु।"
     ]
    ],
    [
     "Say in Nepali: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "पिसाउने बरफका साथसाथै चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "किन ढिलो?",
   "lines": [
    [
     "A",
     "धेरै ढिलो भएकोमा माफी चाहन्छु।",
     "dherai ḍhilo bhaekomā māphī cāhanchu — Sorry for being so late."
    ],
    [
     "B",
     "टमले तिम्रो कारणले छोड्यो।",
     "ṭamle timro kāraṇle choḍyo — Tom left because of you."
    ],
    [
     "A",
     "मेरो कारणले?",
     "mero kāraṇle? — Because of me?"
    ],
    [
     "B",
     "हो। हामी बाहिर पर्ख्यौं।",
     "ho. hāmī bāhira parkhyauṃ — Yes. We waited outside."
    ],
    [
     "A",
     "हिउँको बोझले हाँगा भाँचियो।",
     "hiũko bojhle hā̃gā bhā̃ciyo — The branch broke under the weight of the snow."
    ],
    [
     "B",
     "ठिक छ।",
     "ṭhik cha — OK."
    ]
   ],
   "qs": [
    {
     "q": "Why did Tom leave, according to B?",
     "a": [
      "because of A",
      "because A was late"
     ]
    },
    {
     "q": "What reason does A give?",
     "a": [
      "a branch broke under the snow",
      "the branch broke under the weight of the snow"
     ]
    }
   ]
  },
  "text": {
   "title": "मौसम र यात्रा",
   "kind": "Article",
   "paras": [
    [
     "हिम आँधीको बेलामा, तपाईंलाई धेरै कम समयमा पनि धेरै हिउँले अड्काउन सक्दछ। बर्फीलो र हिउँ भएका रोडहरुमा, घर्षण कम हुन्छ र तपाईँ खाली अलकत्रामा चलाएको जसरी गाडी चलाउन सक्नुहुन्न।",
     "him ā̃dhīko belāmā, tapāīṃlāī dherai kam samaymā pani dherai hiũle aḍkāuna sakdacha. barphīlo ra hiũ bhaekā roḍharumā, gharṣaṇ kam huncha ra tapāī̃ khālī alkatrāmā calāeko jasarī gāḍī calāuna saknuhunna — During blizzards, enough snow to get you stuck can fall in very little time. On icy and snowy roadways, friction is low and you cannot drive as if you were on bare asphalt."
    ],
    [
     "पिसाउने बरफका साथसाथै चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ। एघार किलोमिटर प्रति घन्टाको दरमा टाइफुन चीनतिर बढेको अनुमान गरिएको छ।",
     "pisāune baraphkā sāthsāthai caram mausamkā kāraṇ uddhār kāryamā bādhā puryāiraheko cha. eghār kilomiṭar prati ghanṭāko darmā ṭāiphun cīntira baḍheko anumān garieko cha — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts. The typhoon is estimated to be moving toward China at eleven kph."
    ],
    [
     "धेरै मानिसहरूले आफ्नो ठाँउ पहिला नै बुक गर्दछन् (किनभने डुङ्गा प्रायः चल्तिको मौसममा भरिन्छन्)। यसले अरोरा बोरलिसलाई हेर्नका लागि राम्रो अवसर प्रदान गर्छ, किनकि आकाश प्राय:जसो समयमा अध्यारो हुने छ।",
     "dherai mānisharūle āphno ṭhā̃u pahilā nai buk gardachan (kinabhane ḍuṅgā prāyaḥ caltiko mausammā bharinchan). yasle arorā boralislāī hernakā lāgi rāmro avasar pradān garcha, kinaki ākāś prāyaḥjaso samaymā adhyāro hune cha — Most people book their place well in advance (as the boats are usually full during the high season). This offers a good opportunity to see the Aurora borealis, as the sky will be dark more or less around the clock."
    ]
   ],
   "qs": [
    {
     "q": "Why can't you drive on icy roads as you would on bare asphalt?",
     "a": [
      "friction is low",
      "because friction is low"
     ]
    },
    {
     "q": "What has been hampering rescue efforts?",
     "a": [
      "extreme weather and crushing ice",
      "extreme weather"
     ]
    },
    {
     "q": "Why do most people book their boat place in advance?",
     "a": [
      "the boats are full in the high season",
      "boats are usually full"
     ]
    }
   ]
  }
 }
]);
