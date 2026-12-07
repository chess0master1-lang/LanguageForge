import { advBlock } from './_adv.js';

// Nepali B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NE_2 = advBlock('ne', 34, [
 {
  "level": "A1",
  "title": "Saying no: छैन and होइन",
  "goal": "Deny a state, a possession or an identity in Nepali by choosing छैन or होइन.",
  "can": [
   "Say म साहसी छैन। (I'm not brave.) and टम बिरामी छैन। (Tom's not sick.)",
   "Say यो मेरो होइन। (It's not mine.) and टम सदस्य होइन। (Tom is not a member.)",
   "Choose between छैन and होइन when you correct someone"
  ],
  "words": [
   [
    "पक्का",
    "sure",
    "adj",
    "pakkā"
   ],
   [
    "साहसी",
    "brave",
    "adj",
    "sāhasī"
   ],
   [
    "बिरामी",
    "sick",
    "adj",
    "birāmī"
   ],
   [
    "पागल",
    "crazy",
    "adj",
    "pāgal"
   ],
   [
    "मिलनसार",
    "sociable",
    "adj",
    "milansār"
   ],
   [
    "सदस्य",
    "member",
    "n",
    "sadasya"
   ],
   [
    "निश्चित",
    "certain",
    "adj",
    "niścit"
   ],
   [
    "चासो",
    "interest, concern",
    "n",
    "cāso"
   ],
   [
    "पछुतो",
    "regret",
    "n",
    "pachuto"
   ],
   [
    "गुनासो",
    "complaint",
    "n",
    "gunāso"
   ],
   [
    "गम्भीर",
    "serious",
    "adj",
    "gambhīr"
   ],
   [
    "केटी",
    "girl",
    "n",
    "keṭī"
   ],
   [
    "महिला",
    "woman",
    "n",
    "mahilā"
   ],
   [
    "नयाँ",
    "new",
    "adj",
    "nayā̃"
   ]
  ],
  "grammar": {
   "title": "Negation: छैन for states and having, होइन for identity",
   "summary": "Nepali negates छ with छैन (म साहसी छैन।, “I'm not brave.”) and negates हो with होइन (यो मेरो होइन।, “It's not mine.”).",
   "body": [
    "The negative of **छ** (a state, a place, having) is **छैन**. You can see it in म **साहसी छैन।** (I'm not brave.), टम **बिरामी छैन।** (Tom's not sick.) and with having, मसँग तिम्रो नम्बर **छैन।** (I don't have your number.). The negative is a suffix on the verb, not a separate word before it.",
    "The negative of **हो** (saying who or what someone or something is) is **होइन**: यो मेरो **होइन।** (It's not mine.), टम सदस्य **होइन।** (Tom is not a member.). The pair म महिला हुँ, केटी **होइन।** (I'm a woman, not a girl.) shows होइन denying an identity directly after the thing denied.",
    "The verb agrees with the person, and the negative follows it. For a respected person the attested forms are उहाँ पक्का **हुनुहुन्न।** (He's not sure.), and for others उनी पक्का **छैनन्।** (He's not sure.). Notice that छैनन् and हुनुहुन्न both carry the negative inside the verb.",
    "Some adjectives are attested with both: म पागल छैन। and म पागल होइन। both mean “I'm not crazy.” When in doubt, deny a state with छैन and an identity or class with होइन. As a short answer “No” is also होइन: होइन, म बाहिर गएँ। (No, I went out.)"
   ],
   "ex": [
    [
     "म साहसी छैन।",
     "ma sāhasī chaina. — I'm not brave."
    ],
    [
     "टम बिरामी छैन।",
     "ṭam birāmī chaina. — Tom's not sick."
    ],
    [
     "मसँग तिम्रो नम्बर छैन।",
     "masãga timro nambar chaina. — I don't have your number."
    ],
    [
     "यो मेरो होइन।",
     "yo mero hoina. — It's not mine."
    ],
    [
     "टम सदस्य होइन।",
     "ṭam sadasya hoina. — Tom is not a member."
    ],
    [
     "म महिला हुँ, केटी होइन।",
     "ma mahilā hũ, keṭī hoina. — I'm a woman, not a girl."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: I'm not brave.",
     [
      "म साहसी छैन।"
     ]
    ],
    [
     "Say in Nepali: Tom is not a member.",
     [
      "टम सदस्य होइन।"
     ]
    ],
    [
     "Say in Nepali: It's not mine.",
     [
      "यो मेरो होइन।"
     ]
    ],
    [
     "Say in Nepali: Tom's not sick.",
     [
      "टम बिरामी छैन।"
     ]
    ],
    [
     "Say in Nepali: I don't have your number.",
     [
      "मसँग तिम्रो नम्बर छैन।"
     ]
    ],
    [
     "Say in Nepali: I'm a woman, not a girl.",
     [
      "म महिला हुँ, केटी होइन।"
     ]
    ]
   ],
   "mistake": [
    "म महिला हुँ, केटी छैन।",
    "म महिला हुँ, केटी होइन।",
    "छैन denies a state, a place or having (टम बिरामी छैन।). To deny what someone is, as in woman not girl, use होइन, the negative of हो."
   ]
  },
  "dialogue": {
   "title": "टम को बारेमा",
   "lines": [
    [
     "A",
     "के टम सदस्य हो?",
     "ke ṭam sadasya ho? — Is Tom a member?"
    ],
    [
     "B",
     "होइन, टम सदस्य होइन।",
     "hoina, ṭam sadasya hoina. — No, Tom is not a member."
    ],
    [
     "A",
     "के टम बिरामी छ?",
     "ke ṭam birāmī cha? — Is Tom sick?"
    ],
    [
     "B",
     "टम बिरामी छैन।",
     "ṭam birāmī chaina. — Tom's not sick."
    ],
    [
     "A",
     "के उनी पक्का छन्?",
     "ke unī pakkā chan? — Is he sure?"
    ],
    [
     "B",
     "उनी पक्का छैनन्।",
     "unī pakkā chainan. — He's not sure."
    ],
    [
     "A",
     "म अझै पक्का छैन।",
     "ma ajhai pakkā chaina. — I'm not sure yet."
    ]
   ],
   "qs": [
    {
     "q": "Is Tom a member?",
     "a": [
      "No",
      "No, he is not a member"
     ]
    },
    {
     "q": "Is Tom sick?",
     "a": [
      "No",
      "No, he is not sick"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to six short sentences about yourself saying what you are not and what you do not have. Use छैन for states and having, and होइन for who or what you are. For example, say you are not brave, not sure, or do not have something.",
   "sub": "A good answer uses होइन at least once for identity and छैन at least twice for a state or having, with the verb at the end of each sentence.",
   "use": [
    "साहसी",
    "पक्का",
    "महिला"
   ],
   "model": [
    "म महिला हुँ, केटी होइन। म साहसी छैन। म पागल छैन। मसँग तिम्रो नम्बर छैन। म अझै पक्का छैन।",
    "The model uses होइन to deny an identity and छैन for states and having."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: plain, polite and respectful “he/she” (ऊ, उनी, उहाँ)",
  "goal": "Choose the right pronoun and verb ending when you speak about a person, according to the respect they deserve.",
  "can": [
   "Say ऊ समयनिष्ठ छ। of an ordinary person and उहाँ समयनिष्ठ हुनुहुन्छ। of a person you respect",
   "Use उनी with छन् or छिन् as the middle level",
   "Match the verb ending to the pronoun"
  ],
  "words": [
   [
    "समयनिष्ठ",
    "punctual",
    "adj",
    "samayaniṣṭha"
   ],
   [
    "सही",
    "right, correct",
    "adj",
    "sahī"
   ],
   [
    "एक्लै",
    "alone",
    "adv",
    "eklai"
   ],
   [
    "वृद्ध",
    "old (of a person)",
    "adj",
    "vṛddha"
   ],
   [
    "दयालु",
    "kind",
    "adj",
    "dayālu"
   ],
   [
    "रमाईलो",
    "delightful, pleasant",
    "adj",
    "ramāīlo"
   ],
   [
    "अविवाहित",
    "unmarried",
    "adj",
    "avivāhit"
   ],
   [
    "सक्रिय",
    "active",
    "adj",
    "sakriya"
   ],
   [
    "नम्र",
    "gentle",
    "adj",
    "namra"
   ],
   [
    "आक्रामक",
    "aggressive",
    "adj",
    "ākrāmak"
   ],
   [
    "ब्लगर",
    "blogger",
    "n",
    "blagar"
   ],
   [
    "अल्छी",
    "lazy",
    "adj",
    "alchī"
   ],
   [
    "उनी",
    "he, she (middle level)",
    "pron",
    "unī"
   ],
   [
    "उहाँ",
    "he, she (respectful)",
    "pron",
    "uhā̃"
   ]
  ],
  "grammar": {
   "title": "Three levels of “he/she”: ऊ…छ, उनी…छन्, उहाँ…हुनुहुन्छ",
   "summary": "Nepali has several politeness levels in its pronouns, and the verb ending changes with them: ऊ समयनिष्ठ छ।, उनी समयनिष्ठ छन्।, उहाँ समयनिष्ठ हुनुहुन्छ। all mean “He is punctual.”",
   "body": [
    "Nepali marks respect in the pronoun and in the verb together. The same fact, “He is punctual”, appears in three forms: ऊ समयनिष्ठ **छ।**, उनी समयनिष्ठ **छन्।** and उहाँ समयनिष्ठ **हुनुहुन्छ।** Only the pronoun and the verb ending change; the adjective stays the same.",
    "The plain pair is ऊ … **छ** (ऊ बिरामी छ।, He is sick.). The respectful pair is उहाँ … **हुनुहुन्छ** (उहाँ बिरामी हुनुहुन्छ।, He is sick.). The attested sentences also show उहाँ with ordinary verbs ending in -नुहुन्छ, such as उहाँ दयालु **देखिनुहुन्छ।** (He seems kind.), and in the negative उहाँ पक्का **हुनुहुन्न।**",
    "उनी sits between them. With a man the verb is **छन्** (उनी अस्पतालमा छन्।, He is in hospital.) and with a woman it is **छिन्** (उनी खुसी छिन्।, She is happy.). The verb always matches the pronoun you chose, so उहाँ with the plain छ is a mismatch.",
    "The pronoun is chosen by the person you are talking about, not by the topic: use the respectful forms for someone you want to honour, and the plain forms where that is not called for. If you are unsure, the respectful उहाँ … हुनुहुन्छ is the safer choice."
   ],
   "ex": [
    [
     "ऊ समयनिष्ठ छ।",
     "ū samayaniṣṭha cha. — He is punctual."
    ],
    [
     "उनी समयनिष्ठ छन्।",
     "unī samayaniṣṭha chan. — He is punctual."
    ],
    [
     "उहाँ समयनिष्ठ हुनुहुन्छ।",
     "uhā̃ samayaniṣṭha hunuhunchha. — He is punctual."
    ],
    [
     "ऊ बिरामी छ।",
     "ū birāmī cha. — He is sick."
    ],
    [
     "उहाँ बिरामी हुनुहुन्छ।",
     "uhā̃ birāmī hunuhunchha. — He is sick."
    ],
    [
     "उनी खुसी छिन्।",
     "unī khusī chin. — She is happy."
    ]
   ],
   "drills": [
    [
     "Say in Nepali, using the plain pronoun: He is punctual.",
     [
      "ऊ समयनिष्ठ छ।"
     ]
    ],
    [
     "Say in Nepali, using the middle pronoun उनी: He is punctual.",
     [
      "उनी समयनिष्ठ छन्।"
     ]
    ],
    [
     "Say in Nepali, speaking respectfully of an elder: He is punctual.",
     [
      "उहाँ समयनिष्ठ हुनुहुन्छ।"
     ]
    ],
    [
     "Say in Nepali, using the plain pronoun: He is sick.",
     [
      "ऊ बिरामी छ।"
     ]
    ],
    [
     "Say in Nepali, speaking respectfully: He is sick.",
     [
      "उहाँ बिरामी हुनुहुन्छ।"
     ]
    ],
    [
     "Say in Nepali, using उनी: She is happy.",
     [
      "उनी खुसी छिन्।"
     ]
    ]
   ],
   "mistake": [
    "उहाँ समयनिष्ठ छ।",
    "उहाँ समयनिष्ठ हुनुहुन्छ।",
    "The respectful pronoun उहाँ needs the respectful verb ending -हुनुहुन्छ; the plain छ belongs with ऊ."
   ]
  },
  "dialogue": {
   "title": "को हुनुहुन्छ?",
   "lines": [
    [
     "A",
     "उहाँ को हुनुहुन्छ?",
     "uhā̃ ko hunuhunchha? — Who is he? (respectfully)"
    ],
    [
     "B",
     "उहाँ डाक्टर हुनुहुन्छ।",
     "uhā̃ ḍākṭar hunuhunchha. — He is a doctor."
    ],
    [
     "A",
     "उहाँ समयनिष्ठ हुनुहुन्छ?",
     "uhā̃ samayaniṣṭha hunuhunchha? — Is he punctual?"
    ],
    [
     "B",
     "हो, उहाँ समयनिष्ठ हुनुहुन्छ।",
     "ho, uhā̃ samayaniṣṭha hunuhunchha. — Yes, he is punctual."
    ],
    [
     "A",
     "ऊ को हो?",
     "ū ko ho? — Who is he? (plain)"
    ],
    [
     "B",
     "ऊ टोनी हो।",
     "ū ṭonī ho. — He is Tony."
    ],
    [
     "A",
     "ऊ समयनिष्ठ छ?",
     "ū samayaniṣṭha cha? — Is he punctual?"
    ],
    [
     "B",
     "होइन, ऊ अल्छी छ।",
     "hoina, ū alchī cha. — No, he is lazy."
    ]
   ],
   "qs": [
    {
     "q": "What is the first man's job?",
     "a": [
      "A doctor",
      "He is a doctor"
     ]
    },
    {
     "q": "Is Tony punctual?",
     "a": [
      "No",
      "No, he is lazy"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You tell a friend that your elderly teacher is punctual. Speak about the teacher with respect.",
    "criteria": [
     "Uses उहाँ for “he”",
     "Ends the sentence with हुनुहुन्छ, not छ"
    ],
    "model": [
     "उहाँ समयनिष्ठ हुनुहुन्छ।",
     "uhā̃ samayaniṣṭha hunuhunchha. — He is punctual."
    ],
    "evidence": [
     "उहाँ समयनिष्ठ हुनुहुन्छ।",
     "uhā̃ samayaniṣṭha hunuhunchha. — He is punctual."
    ]
   },
   {
    "prompt": "Held back: you tell a classmate your own age that another boy your age is sick. Use the plain pronoun.",
    "criteria": [
     "Uses ऊ for “he”",
     "Ends the sentence with छ, not हुनुहुन्छ"
    ],
    "model": [
     "ऊ बिरामी छ।",
     "ū birāmī cha. — He is sick."
    ],
    "evidence": [
     "ऊ बिरामी छ।",
     "ū birāmī cha. — He is sick."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Polite and plain “you” in questions and statements: सक्छौ and सक्नुहुन्छ",
  "goal": "Choose तिमी with -छौ forms or तपाईं with -नुहुन्छ forms when you speak to one person.",
  "can": [
   "Ask a friend के तिमी अनुमान गर्न सक्छौ?",
   "Ask politely के तपाई अनुमान गर्न सक्नुहुन्छ?",
   "Keep तिमी with -छौ and तपाईं with -नुहुन्छ without mixing them"
  ],
  "words": [
   [
    "अनुमान",
    "guess",
    "n",
    "anumān"
   ],
   [
    "पराजित",
    "defeated",
    "adj",
    "parājit"
   ],
   [
    "हाईस्कूल",
    "high school",
    "n",
    "hāīskūl"
   ],
   [
    "मूल्य",
    "price",
    "n",
    "mūlya"
   ],
   [
    "पठाउन",
    "to send",
    "v",
    "paṭhāuna"
   ],
   [
    "कदर",
    "appreciation",
    "n",
    "kadar"
   ],
   [
    "गर्व",
    "pride",
    "n",
    "garva"
   ],
   [
    "प्रतीक्षा",
    "waiting",
    "n",
    "pratīkṣā"
   ],
   [
    "भविष्यमा",
    "in the future",
    "adv",
    "bhaviṣyamā"
   ],
   [
    "मनाउनुभयो",
    "you (respectful) convinced",
    "v",
    "manāunubhayo"
   ],
   [
    "प्रमाण",
    "proof",
    "n",
    "pramāṇ"
   ],
   [
    "चलाख",
    "clever",
    "adj",
    "calākh"
   ]
  ],
  "grammar": {
   "title": "Two ways to say “you”: तिमी with -छौ, तपाईं with -नुहुन्छ",
   "summary": "The same question changes its pronoun and verb ending with the person: के तिमी अनुमान गर्न सक्छौ? (plain) and के तपाई अनुमान गर्न सक्नुहुन्छ? (polite) both mean “Can you guess?”",
   "body": [
    "For one person Nepali offers **तिमी**, whose verbs end in **-छौ** or **-औ** (तिमी स्कुल जान्छौ, हैन? — You go to school, don't you?), and the polite **तपाईं**, whose verbs end in **-नुहुन्छ** (तपाईं कुन हाईस्कूल जानुहुन्छ? — Where do you attend high school?). The corpus contains the same question in both forms: के तिमी अनुमान गर्न **सक्छौ**… and के तपाई अनुमान गर्न **सक्नुहुन्छ**…",
    "The same switch happens in a statement. मलाई लाग्दैन कि तिमीले त्यो गर्न **सक्छौ।** and मलाई लाग्दैन कि तपाईंले त्यो गर्न **सक्नुहुन्छ।** both mean “I don't think that you can do that.” Only the pronoun and the final verb change.",
    "The past tense follows the same split. With तिमी the verb ends in **-यौ**: तिमीले उनीलाई पराजित **गर्यौ।** (You've defeated her.). With तपाईं it ends in **-नुभयो**: तपाईंले टमलाई कसरी **मनाउनुभयो?** (How did you convince Tom?).",
    "Do not mix the two sets. तपाईं takes the -नुहुन्छ, -नुभयो forms every time they appear in these examples, and तिमी takes -छौ, -यौ. When you speak to a stranger or to someone you respect, तपाईं is the form to use."
   ],
   "ex": [
    [
     "के तिमी अनुमान गर्न सक्छौ यो के हो?",
     "ke timī anumān garna sakchau yo ke ho? — Can you guess what this is?"
    ],
    [
     "के तपाई अनुमान गर्न सक्नुहुन्छ यो के हो?",
     "ke tapāī anumān garna saknuhunchha yo ke ho? — Can you guess what this is?"
    ],
    [
     "तिमी स्कुल जान्छौ, हैन ?",
     "timī skul jānchau, haina? — You go to school, don't you?"
    ],
    [
     "तपाईं कुन हाईस्कूल जानुहुन्छ?",
     "tapāī kun hāīskūl jānuhunchha? — Where do you attend high school?"
    ],
    [
     "मलाई लाग्दैन कि तिमीले त्यो गर्न सक्छौ।",
     "malāī lāgdaina ki timīle tyo garna sakchau. — I don't think that you can do that."
    ],
    [
     "मलाई लाग्दैन कि तपाईंले त्यो गर्न सक्नुहुन्छ।",
     "malāī lāgdaina ki tapāīṅle tyo garna saknuhunchha. — I don't think that you can do that."
    ]
   ],
   "drills": [
    [
     "Ask a friend your age: Can you guess what this is?",
     [
      "के तिमी अनुमान गर्न सक्छौ यो के हो?"
     ]
    ],
    [
     "Ask an older stranger politely: Can you guess what this is?",
     [
      "के तपाई अनुमान गर्न सक्नुहुन्छ यो के हो?",
      "के तपाईं अनुमान गर्न सक्नुहुन्छ यो के हो?"
     ]
    ],
    [
     "Say to a friend: You go to school, don't you?",
     [
      "तिमी स्कुल जान्छौ, हैन?"
     ]
    ],
    [
     "Ask politely: Where do you attend high school?",
     [
      "तपाईं कुन हाईस्कूल जानुहुन्छ?"
     ]
    ],
    [
     "Say to a friend: I don't think that you can do that.",
     [
      "मलाई लाग्दैन कि तिमीले त्यो गर्न सक्छौ।"
     ]
    ],
    [
     "Say politely: I don't think that you can do that.",
     [
      "मलाई लाग्दैन कि तपाईंले त्यो गर्न सक्नुहुन्छ।"
     ]
    ]
   ],
   "mistake": [
    "तपाईं स्कुल जान्छौ, हैन?",
    "तपाईं स्कुल जानुहुन्छ, हैन?",
    "तपाईं is the polite “you” and needs the polite verb ending -नुहुन्छ; -छौ goes with तिमी."
   ]
  },
  "dialogue": {
   "title": "शिक्षक र विद्यार्थी",
   "lines": [
    [
     "A",
     "तिमी स्कुल जान्छौ, हैन?",
     "timī skul jānchau, haina? — You go to school, don't you? (teacher to pupil)"
    ],
    [
     "B",
     "हो, म स्कुल जान्छु।",
     "ho, ma skul jānchu. — Yes, I go to school."
    ],
    [
     "A",
     "के तिमी अनुमान गर्न सक्छौ यो के हो?",
     "ke timī anumān garna sakchau yo ke ho? — Can you guess what this is?"
    ],
    [
     "B",
     "मलाई थाहा छैन। के तपाई अनुमान गर्न सक्नुहुन्छ?",
     "malāī thāhā chaina. ke tapāī anumān garna saknuhunchha? — I don't know. Can you guess? (pupil to teacher)"
    ],
    [
     "A",
     "म अनुमान गर्न सक्छु।",
     "ma anumān garna sakchu. — I can guess."
    ],
    [
     "B",
     "मलाई लाग्दैन कि तपाईंले त्यो गर्न सक्नुहुन्छ।",
     "malāī lāgdaina ki tapāīṅle tyo garna saknuhunchha. — I don't think that you can do that."
    ]
   ],
   "qs": [
    {
     "q": "Which word for “you” does the teacher use to the pupil?",
     "a": [
      "तिमी",
      "timī"
     ]
    },
    {
     "q": "Which word for “you” does the pupil use to the teacher?",
     "a": [
      "तपाई",
      "tapāī",
      "tapāīṅ"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a pupil. Ask your teacher whether he can guess what this is.",
    "criteria": [
     "Uses तपाई or तपाईं for “you”",
     "Uses सक्नुहुन्छ, not सक्छौ"
    ],
    "model": [
     "के तपाई अनुमान गर्न सक्नुहुन्छ यो के हो?",
     "ke tapāī anumān garna saknuhunchha yo ke ho? — Can you guess what this is?"
    ],
    "evidence": [
     "के तपाई अनुमान गर्न सक्नुहुन्छ यो के हो?",
     "ke tapāī anumān garna saknuhunchha yo ke ho? — Can you guess what this is?"
    ]
   },
   {
    "prompt": "Held back: ask a close friend your age whether he can guess what this is.",
    "criteria": [
     "Uses तिमी for “you”",
     "Uses सक्छौ, not सक्नुहुन्छ"
    ],
    "model": [
     "के तिमी अनुमान गर्न सक्छौ यो के हो?",
     "ke timī anumān garna sakchau yo ke ho? — Can you guess what this is?"
    ],
    "evidence": [
     "के तिमी अनुमान गर्न सक्छौ यो के हो?",
     "ke timī anumān garna sakchau yo ke ho? — Can you guess what this is?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite requests: plain commands versus -नुहोस्, कृपया and सक्नुहुन्छ (register)",
  "goal": "Turn a plain command into a polite request with -नुहोस्, कृपया or a question with सक्नुहुन्छ.",
  "can": [
   "Say plain म संग कुरा गर। and polite मसँग कुरा गर्नुहोस्।",
   "Add कृपया to a polite request: कृपया यसलाई दोहोर्याउनुहोस्।",
   "Ask के तपाईं मलाई आज बेलुका फोन गर्न सक्नुहुन्छ?"
  ],
  "words": [
   [
    "ठेगाना",
    "address",
    "n",
    "ṭhegānā"
   ],
   [
    "प्रविष्ट",
    "entered, written in",
    "adj",
    "praviṣṭa"
   ],
   [
    "धुम्रपान",
    "smoking",
    "n",
    "dhumrapān"
   ],
   [
    "दोहोर्याउनुहोस्",
    "please repeat",
    "v",
    "dohoryāunuhos"
   ],
   [
    "गोप्य",
    "secret",
    "adj",
    "gopya"
   ],
   [
    "उदाहरण",
    "example",
    "n",
    "udāharaṇ"
   ],
   [
    "बुझाउन",
    "to explain",
    "v",
    "bujhāuna"
   ],
   [
    "दोष",
    "blame",
    "n",
    "doṣ"
   ],
   [
    "सिकाउन",
    "to teach",
    "v",
    "sikāuna"
   ],
   [
    "सूची",
    "list",
    "n",
    "sūcī"
   ],
   [
    "बेलुका",
    "evening",
    "n",
    "belukā"
   ],
   [
    "ल्यापटप",
    "laptop",
    "n",
    "lyāpaṭap"
   ],
   [
    "सम्हाल्न",
    "to handle",
    "v",
    "samhālna"
   ]
  ],
  "grammar": {
   "title": "Asking politely: the plain stem, -नुहोस्, कृपया and सक्नुहुन्छ",
   "summary": "A plain command is the bare verb (म संग कुरा गर।), the polite form adds -नुहोस् (मसँग कुरा गर्नुहोस्।), and a question with सक्नुहुन्छ is more polite still (के तपाईं मलाई आज बेलुका फोन गर्न सक्नुहुन्छ?).",
   "body": [
    "The plainest command is the bare verb stem: म संग कुरा **गर।** (Speak with me.) and तिमी मलाई **भन।** (You tell me.). The polite command uses **-नुहोस्**: मसँग कुरा **गर्नुहोस्।** The meaning is the same; the ending shows the register.",
    "**कृपया** (please) is attested with the polite forms: कृपया यसलाई **दोहोर्याउनुहोस्।** (Please repeat that.), कृपया मलाई टम **भन्नुहोस्।** (Please call me Tom.). For a negative request the न- prefix goes before the polite ending: कृपया यस कोठामा धुम्रपान **नगर्नुहोस्।** (Please don't smoke in this room.).",
    "Requests are often a question about ability. With plain तिमी the corpus has के मलाई स्टेशनमा लिन आउन **सक्छौ?** (Can you pick me up at the station?); with polite तपाईं it has के तपाईं मलाई आज बेलुका फोन गर्न **सक्नुहुन्छ?** (Will you please call me this evening?). Adding कृपया makes it more courteous still: कृपया मलाई यो कुरा बुझाउन **सक्नुहुन्छ?**",
    "A short apology also opens a polite request: माफ गर्नुहोस्। (Sorry.). In every attested sentence कृपया goes with a polite form, so pair it with -नुहोस् or सक्नुहुन्छ, not with the plain stem."
   ],
   "ex": [
    [
     "म संग कुरा गर।",
     "ma saṅga kurā gara. — Speak with me."
    ],
    [
     "मसँग कुरा गर्नुहोस्।",
     "masãga kurā garnuhos. — Speak with me."
    ],
    [
     "के मलाई स्टेशनमा लिन आउन सक्छौ?",
     "ke malāī sṭeśanmā lina āuna sakchau? — Can you pick me up at the station?"
    ],
    [
     "के तपाईं मलाई आज बेलुका फोन गर्न सक्नुहुन्छ?",
     "ke tapāī malāī āja belukā phon garna saknuhunchha? — Will you please call me this evening?"
    ],
    [
     "कृपया यसलाई दोहोर्याउनुहोस्।",
     "kṛpayā yasalāī dohoryāunuhos. — Please repeat that."
    ],
    [
     "कृपया मलाई यो कुरा बुझाउन सक्नुहुन्छ?",
     "kṛpayā malāī yo kurā bujhāuna saknuhunchha? — Can you please explain this to me?"
    ]
   ],
   "drills": [
    [
     "Say to a friend, as a plain command: Speak with me.",
     [
      "म संग कुरा गर।",
      "मसँग कुरा गर।"
     ]
    ],
    [
     "Say politely: Speak with me.",
     [
      "मसँग कुरा गर्नुहोस्।"
     ]
    ],
    [
     "Say politely with “please”: Please repeat that.",
     [
      "कृपया यसलाई दोहोर्याउनुहोस्।"
     ]
    ],
    [
     "Ask a stranger politely: Will you please call me this evening?",
     [
      "के तपाईं मलाई आज बेलुका फोन गर्न सक्नुहुन्छ?"
     ]
    ],
    [
     "Ask a friend your age: Can you pick me up at the station?",
     [
      "के मलाई स्टेशनमा लिन आउन सक्छौ?"
     ]
    ],
    [
     "Ask politely with “please”: Can you please explain this to me?",
     [
      "कृपया मलाई यो कुरा बुझाउन सक्नुहुन्छ?"
     ]
    ]
   ],
   "mistake": [
    "कृपया मसँग कुरा गर।",
    "कृपया मसँग कुरा गर्नुहोस्।",
    "In the attested sentences कृपया always comes with a polite form such as -नुहोस्; pairing it with the plain stem mixes two registers."
   ]
  },
  "dialogue": {
   "title": "कार्यालयमा",
   "lines": [
    [
     "A",
     "माफ गर्नुहोस्। कृपया मलाई यो कुरा बुझाउन सक्नुहुन्छ?",
     "māph garnuhos. kṛpayā malāī yo kurā bujhāuna saknuhunchha? — Sorry. Can you please explain this to me?"
    ],
    [
     "B",
     "हो। कृपया आफ्नो घरको ठेगाना प्रविष्ट गर्नुहोस्।",
     "ho. kṛpayā āphno gharko ṭhegānā praviṣṭa garnuhos. — Yes. Please write down your home address."
    ],
    [
     "A",
     "कृपया यसलाई दोहोर्याउनुहोस्।",
     "kṛpayā yasalāī dohoryāunuhos. — Please repeat that."
    ],
    [
     "B",
     "कृपया आफ्नो घरको ठेगाना प्रविष्ट गर्नुहोस्।",
     "kṛpayā āphno gharko ṭhegānā praviṣṭa garnuhos. — Please write down your home address."
    ],
    [
     "A",
     "माफ गर्नुहोस्, मैले बिर्सिएँ।",
     "māph garnuhos, maile birsiẽ. — I'm sorry. I forgot."
    ],
    [
     "B",
     "कृपया ध्यान दिनुहोस्।",
     "kṛpayā dhyān dinuhos. — Please pay attention."
    ]
   ],
   "qs": [
    {
     "q": "What does B ask A to write down?",
     "a": [
      "Their home address",
      "The address of their home"
     ]
    },
    {
     "q": "How does A ask for the repeat?",
     "a": [
      "With कृपया and दोहोर्याउनुहोस्",
      "Please repeat that"
     ]
    }
   ]
  },
  "text": {
   "title": "एउटा पत्र",
   "kind": "Letter",
   "paras": [
    [
     "धेरै ढिलो भएकोमा माफी चाहन्छु। कृपया यसलाई गोप्य राख्नुहोस्।",
     "dherai ḍhilo bhaekomā māphī cāhanchhu. kṛpayā yasalāī gopya rākhnuhos. — Sorry for being so late. Please keep this secret."
    ],
    [
     "के तपाईं मलाई आज बेलुका फोन गर्न सक्नुहुन्छ? कृपया आफ्नो घरको ठेगाना प्रविष्ट गर्नुहोस्।",
     "ke tapāī malāī āja belukā phon garna saknuhunchha? kṛpayā āphno gharko ṭhegānā praviṣṭa garnuhos. — Will you please call me this evening? Please write down your home address."
    ],
    [
     "कृपया यस कोठामा धुम्रपान नगर्नुहोस्। हामी तपाईंको सहयोगको साँच्चै कदर गर्छौं।",
     "kṛpayā yas koṭhāmā dhumrapān nagarnuhos. hāmī tapāīṅko sahayogko sā̃ccai kadar garchaũ. — Please don't smoke in this room. We really appreciate your help."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer apologise for?",
     "a": [
      "Being so late",
      "For being late"
     ]
    },
    {
     "q": "What does the writer ask not to do in the room?",
     "a": [
      "Smoke",
      "Smoking"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are putting up a sign in a shared room for people you do not know. Ask them not to smoke in this room.",
    "criteria": [
     "Uses कृपया",
     "Uses the polite negative नगर्नुहोस्, not the plain stem"
    ],
    "model": [
     "कृपया यस कोठामा धुम्रपान नगर्नुहोस्।",
     "kṛpayā yas koṭhāmā dhumrapān nagarnuhos. — Please don't smoke in this room."
    ],
    "evidence": [
     "कृपया यस कोठामा धुम्रपान नगर्नुहोस्।",
     "kṛpayā yas koṭhāmā dhumrapān nagarnuhos. — Please don't smoke in this room."
    ]
   },
   {
    "prompt": "You ask a close friend your age whether he can pick you up at the station.",
    "criteria": [
     "Uses सक्छौ, the plain “you” form",
     "Does not use सक्नुहुन्छ"
    ],
    "model": [
     "के मलाई स्टेशनमा लिन आउन सक्छौ?",
     "ke malāī sṭeśanmā lina āuna sakchau? — Can you pick me up at the station?"
    ],
    "evidence": [
     "के मलाई स्टेशनमा लिन आउन सक्छौ?",
     "ke malāī sṭeśanmā lina āuna sakchau? — Can you pick me up at the station?"
    ]
   },
   {
    "prompt": "Held back: you ask an older stranger, politely, whether they can call you this evening.",
    "criteria": [
     "Uses तपाईं with सक्नुहुन्छ",
     "Does not use the plain सक्छौ"
    ],
    "model": [
     "के तपाईं मलाई आज बेलुका फोन गर्न सक्नुहुन्छ?",
     "ke tapāī malāī āja belukā phon garna saknuhunchha? — Will you please call me this evening?"
    ],
    "evidence": [
     "के तपाईं मलाई आज बेलुका फोन गर्न सक्नुहुन्छ?",
     "ke tapāī malāī āja belukā phon garna saknuhunchha? — Will you please call me this evening?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Adding and concluding in formal prose: यसबाहेक, यसर्थ, त्यसकारण",
  "goal": "Join and conclude formal statements with यसबाहेक (moreover), यसका साथै (in addition), यसर्थ (thus) and त्यसकारण (therefore).",
  "can": [
   "Open a new point with यसबाहेक, or यसका साथै",
   "Draw a conclusion with यसर्थ or त्यसकारण",
   "Write a short formal note that adds and concludes"
  ],
  "words": [
   [
    "यसर्थ",
    "thus",
    "adv",
    "yasartha"
   ],
   [
    "त्यसकारण",
    "therefore",
    "adv",
    "tyasakāraṇ"
   ],
   [
    "साथसाथै",
    "in addition to",
    "postp",
    "sāthasāthai"
   ],
   [
    "असफल",
    "failing, unsuccessful",
    "adj",
    "asaphal"
   ],
   [
    "परिणामहरू",
    "consequences",
    "n",
    "pariṇāmaharū"
   ],
   [
    "कुपोषण",
    "malnutrition",
    "n",
    "kupoṣaṇ"
   ],
   [
    "मृत्यु",
    "death",
    "n",
    "mr̥tyu"
   ],
   [
    "लचिलो",
    "flexible",
    "adj",
    "lacilo"
   ],
   [
    "उद्धार",
    "rescue",
    "n",
    "uddhār"
   ],
   [
    "जासुसी",
    "spying",
    "n",
    "jāsusī"
   ],
   [
    "उपलब्ध",
    "available",
    "adj",
    "upalabdha"
   ]
  ],
  "grammar": {
   "title": "Adding and concluding: यसबाहेक, यसका साथै, यसर्थ, त्यसकारण",
   "summary": "Formal Nepali opens an added point with यसबाहेक, (“Moreover,”) and draws a conclusion with यसर्थ (“thus”) or त्यसकारण, (“therefore,”).",
   "body": [
    "**यसबाहेक** opens a sentence and adds a further point, followed by a comma: यसबाहेक, त्यस्तो गर्न असफल हुँदा गम्भीर परिणामहरू हुन्छन्… (Moreover, failing to do so has serious consequences…). **यसका साथै** does the same job: यसका साथै, त्यहाँको लचिलो काम गर्ने समयको सम्भावनामा थोरै समयका प्रतिबन्धहरू रहेका छन्। (In addition, there are fewer time restrictions with flexible working hours.)",
    "Inside a sentence, **साथसाथै** joins two causes: पिसाउने बरफका **साथसाथै** चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ। (In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.) Here साथसाथै follows the first noun phrase, like a postposition.",
    "To conclude, **यसर्थ** (thus) comes before the conclusion: तिनीहरू गुप्तीकरण गरिएका हुन्छन् र **यसर्थ** जासुसी गर्न कठिन हुन्छ। (They are encrypted and thus harder to spy on.). **त्यसकारण,** opens a sentence that follows from what came before: त्यसकारण, मे महिनामा … उपलब्ध हुन्छ।",
    "Choose by direction: यसबाहेक and यसका साथै add, while यसर्थ and त्यसकारण conclude. In an essay put an adding connector before the next point and a concluding one before the conclusion."
   ],
   "ex": [
    [
     "यसबाहेक, त्यस्तो गर्न असफल हुँदा गम्भीर परिणामहरू हुन्छन्: मानसिक चिन्तामा वृद्धि, कुपोषण र अन्ततः मृत्यु हुन्छ।",
     "yasabāhek, tyasto garna asaphal hũdā gambhīr pariṇāmaharū hunchan: mānasik cintāmā vṛddhi, kupoṣaṇ ra antataḥ mṛtyu hunchha. — Moreover, failing to do so has serious consequences: more mental worry, malnutrition and finally death."
    ],
    [
     "यसका साथै, त्यहाँको लचिलो काम गर्ने समयको सम्भावनामा थोरै समयका प्रतिबन्धहरू रहेका छन्। (ब्रेमर, 1998)",
     "yasakā sāthai, tyahā̃ko lacilo kām garne samayako sambhāvanāmā thorai samayakā pratibandhaharū rahekā chan. (bremar, 1998) — In addition, there are fewer time restrictions with the possibility of flexible working hours. (Bremer, 1998)"
    ],
    [
     "तिनीहरूले साधारणतयाः उच्च ब्यान्डविथ र सेवाको अझ राम्रो गुणस्तर प्रदान गर्छन्। तिनीहरू गुप्तीकरण गरिएका हुन्छन् र यसर्थ जासुसी गर्न कठिन हुन्छ।",
     "tinīharūle sādhāraṇatayāḥ ucca byānḍabithra sevāko ajha rāmro guṇastar pradān garchan. tinīharū guptīkaraṇ gariekā hunchan ra yasartha jāsusī garna kaṭhin hunchha. — They normally offer higher bandwidth and better quality of service. They are encrypted and thus harder to spy on."
    ],
    [
     "पिसाउने बरफका साथसाथै चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ।",
     "pisāune barphakā sāthasāthai caram mausamakā kāraṇ uddhār kāryamā bādhā puryāiraheko cha. — In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts."
    ],
    [
     "त्यसकारण, मे महिनामा कुनै पनि सुरु मितिका लागि एउटा ब्याककन्ट्री अनुमति 1 जनवरीमा उपलब्ध हुन्छ।",
     "tyasakāraṇ, me mahinā kunai pani suru mitikā lāgi eutā byākakanṭrī anumati 1 janavarīmā upalabdha hunchha. — Therefore, a backcountry permit for any start date in May becomes available on 1 January."
    ]
   ],
   "drills": [
    [
     "Write the formal one-word connector meaning “moreover, besides”, which opens a sentence about the consequences of failing to do so.",
     [
      "यसबाहेक"
     ]
    ],
    [
     "Write the formal two-word phrase meaning “in addition” that opens the sentence about flexible working hours.",
     [
      "यसका साथै"
     ]
    ],
    [
     "Write the single word meaning “thus” that comes before the conclusion “harder to spy on”.",
     [
      "यसर्थ"
     ]
    ],
    [
     "Write the sentence-opening word meaning “therefore” used before the backcountry permit becomes available.",
     [
      "त्यसकारण"
     ]
    ],
    [
     "Write in Nepali: In addition to the crushing ice, extreme weather conditions have been hampering rescue efforts.",
     [
      "पिसाउने बरफका साथसाथै चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ।"
     ]
    ],
    [
     "Write in Nepali: Moreover, failing to do so has serious consequences: more mental worry, malnutrition and finally death.",
     [
      "यसबाहेक, त्यस्तो गर्न असफल हुँदा गम्भीर परिणामहरू हुन्छन्: मानसिक चिन्तामा वृद्धि, कुपोषण र अन्ततः मृत्यु हुन्छ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "प्रमाणको बारेमा",
   "lines": [
    [
     "A",
     "टमले त्यो जानाजानी गरेको हो भन्नेमा मलाई धेरै गम्भीर शंका छ।",
     "ṭamale tyo jānājānī gareko ho bhannemā malāī dherai gambhīr śaṅkā cha. — I doubt very seriously that Tom did that on purpose."
    ],
    [
     "B",
     "के तपाईंसँग कुनै प्रमाण छ?",
     "ke tapāīṅsaṅga kunai pramāṇ cha? — Do you have any proof?"
    ],
    [
     "A",
     "मसँग कुनै प्रमाण छैन। यसबाहेक, मलाई थाहा छैन।",
     "masãga kunai pramāṇ chaina. yasabāhek, malāī thāhā chaina. — I have no proof. Besides, I don't know."
    ],
    [
     "B",
     "त्यसकारण, तपाईंले टमलाई किन सोध्नुभएन?",
     "tyasakāraṇ, tapāīṅle ṭamalāī kina sodhnubhaena? — Therefore, why didn't you ask Tom?"
    ],
    [
     "A",
     "मैले निर्णय गरेको छैन।",
     "maile nirṇaya gareko chaina. — I haven't decided."
    ],
    [
     "B",
     "ठीक छ। म तपाईंको सहयोगको साँच्चै कदर गर्छु।",
     "ṭhīk cha. ma tapāīṅko sahayogko sā̃ccai kadar garchu. — OK. I really appreciate your help."
    ]
   ],
   "qs": [
    {
     "q": "What does A doubt?",
     "a": [
      "That Tom did it on purpose",
      "Tom did it deliberately"
     ]
    },
    {
     "q": "Does A have proof?",
     "a": [
      "No",
      "No, A has no proof"
     ]
    }
   ]
  },
  "text": {
   "title": "औपचारिक टिप्पणीहरू",
   "kind": "Article",
   "paras": [
    [
     "पिसाउने बरफका साथसाथै चरम मौसमका कारण उद्धार कार्यमा बाधा पुर्‍याइरहेको छ। यसबाहेक, त्यस्तो गर्न असफल हुँदा गम्भीर परिणामहरू हुन्छन्: मानसिक चिन्तामा वृद्धि, कुपोषण र अन्ततः मृत्यु हुन्छ।",
     "pisāune barphakā sāthasāthai caram mausamakā kāraṇ uddhār kāryamā bādhā puryāiraheko cha. yasabāhek, tyasto garna asaphal hũdā gambhīr pariṇāmaharū hunchan: mānasik cintāmā vṛddhi, kupoṣaṇ ra antataḥ mṛtyu hunchha. — In addition to the crushing ice, extreme weather has been hampering rescue efforts. Moreover, failing to do so has serious consequences: more mental worry, malnutrition and finally death."
    ],
    [
     "तिनीहरूले साधारणतयाः उच्च ब्यान्डविथ र सेवाको अझ राम्रो गुणस्तर प्रदान गर्छन्। तिनीहरू गुप्तीकरण गरिएका हुन्छन् र यसर्थ जासुसी गर्न कठिन हुन्छ।",
     "tinīharūle sādhāraṇatayāḥ ucca byānḍabithra sevāko ajha rāmro guṇastar pradān garchan. tinīharū guptīkaraṇ gariekā hunchan ra yasartha jāsusī garna kaṭhin hunchha. — They normally offer higher bandwidth and better quality of service. They are encrypted and thus harder to spy on."
    ],
    [
     "यसका साथै, त्यहाँको लचिलो काम गर्ने समयको सम्भावनामा थोरै समयका प्रतिबन्धहरू रहेका छन्। (ब्रेमर, 1998) त्यसकारण, मे महिनामा कुनै पनि सुरु मितिका लागि एउटा ब्याककन्ट्री अनुमति 1 जनवरीमा उपलब्ध हुन्छ।",
     "yasakā sāthai, tyahā̃ko lacilo kām garne samayako sambhāvanāmā thorai samayakā pratibandhaharū rahekā chan. (bremar, 1998) tyasakāraṇ, me mahinā kunai pani suru mitikā lāgi eutā byākakanṭrī anumati 1 janavarīmā upalabdha hunchha. — In addition, there are fewer time restrictions with the possibility of flexible working hours. (Bremer, 1998) Therefore, a backcountry permit for any start date in May becomes available on 1 January."
    ]
   ],
   "qs": [
    {
     "q": "Which connector introduces the point about consequences?",
     "a": [
      "यसबाहेक",
      "Moreover"
     ]
    },
    {
     "q": "Which connector marks the conclusion “harder to spy on”?",
     "a": [
      "यसर्थ",
      "Thus"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a formal note (120–150 words) in which you state a problem, add a second point, and draw a conclusion. Use यसबाहेक to add a point and यसर्थ or त्यसकारण to conclude. Keep the sentences in the formal style of the examples and put each connector at the beginning of the sentence it introduces (or after the noun it joins, for यसर्थ).",
   "sub": "A good answer states a problem, adds a point with यसबाहेक, and ends with a conclusion introduced by यसर्थ or त्यसकारण.",
   "use": [
    "यसर्थ",
    "त्यसकारण"
   ],
   "model": [
    "विद्यालयको पुस्तकालय भवनको छाना पुरानो भएकाले वर्षाको समयमा कोठामा पानी आउने गरेको छ। गत महिनाको वर्षाका कारण धेरै पुस्तकहरू भिजेका छन् र दुईवटा कोठा प्रयोग गर्न नसकिने अवस्थामा छन्। फलस्वरूप, विद्यार्थीहरूले पढ्न पर्याप्त ठाउँ पाएका छैनन्। यसबाहेक, भवनको बिजुलीको तार पनि पुरानो भएकाले आगलागीको जोखिम बढेको छ। विद्यालयले यसअघि दुई पटक सानो मर्मत गरेको थियो, तर त्यसले समस्या समाधान गरेन। यस्तो मर्मतमा हरेक वर्ष खर्च हुन्छ र यसर्थ यो उपाय लामो समयका लागि महँगो हुन्छ। नयाँ छानाका लागि सुरुमा बढी रकम आवश्यक हुनेछ, तर त्यसपछि धेरै वर्षसम्म ठूलो मर्मत गर्नुपर्ने छैन। त्यसकारण, अर्को वर्षा सुरु हुनुभन्दा पहिले छाना र बिजुलीको तार दुवै फेर्न विद्यालय व्यवस्थापन समितिलाई अनुरोध गरिन्छ। काम पूरा नभएसम्म पुस्तकहरू मुख्य भवनको सुरक्षित कोठामा राख्नु राम्रो हुनेछ। यसका लागि शिक्षक र अभिभावक दुवैको सहयोग आवश्यक छ।",
    "The note states one problem (a leaking school library), adds a risk with यसबाहेक, weighs the cheap repair with यसर्थ and draws the request as its conclusion with त्यसकारण. The school and the details are invented for the exercise."
   ]
  }
 }
]);
