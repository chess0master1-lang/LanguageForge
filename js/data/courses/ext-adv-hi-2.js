import { advBlock } from './_adv.js';

// Hindi B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HI_2 = advBlock('hi', 38, [
 {
  "level": "A1",
  "title": "नहीं: saying no",
  "goal": "Say that something is not so with नहीं before है, before a verb and in short phrases.",
  "can": [
   "I can say वह जापानी नहीं है and मैं सैनिक नहीं हूँ.",
   "I can say मैं यहाँ काम नहीं करता and मैं मदद नहीं कर सकता.",
   "I can say हमें मालूम नहीं and कोई बात नहीं."
  ],
  "words": [
   [
    "जापानी",
    "Japanese",
    "adj",
    "jāpānī"
   ],
   [
    "सैनिक",
    "soldier",
    "n",
    "sainik"
   ],
   [
    "मालूम",
    "known",
    "adj",
    "mālūm"
   ],
   [
    "शक",
    "doubt",
    "n",
    "śak"
   ],
   [
    "जल्दी",
    "early, quickly",
    "adv",
    "jaldī"
   ],
   [
    "उठना",
    "to get up",
    "v",
    "uṭhnā"
   ],
   [
    "कुछ",
    "anything, something",
    "pron",
    "kuch"
   ],
   [
    "बात",
    "matter, word",
    "n",
    "bāt"
   ],
   [
    "मदद",
    "help",
    "n",
    "madad"
   ],
   [
    "जानना",
    "to know",
    "v",
    "jānnā"
   ]
  ],
  "grammar": {
   "title": "Negation with नहीं",
   "summary": "नहीं goes before the verb or है: वह जापानी नहीं है means “He is not Japanese”.",
   "body": [
    "To say that something is not so, put **नहीं** before the form of **होना**: **वह जापानी नहीं है** (“He is not Japanese”) and **मैं सैनिक नहीं हूँ** (“I’m not a soldier”). Only the form of होना changes (**है**, **हूँ**), never नहीं.",
    "With a verb, **नहीं** comes before the verb or its helper: **मैं यहाँ काम नहीं करता** (“I don’t work here”), **मैं वहाँ नहीं जा सकता** (“I can’t go there”) and **वह जल्दी नहीं उठा** (“He did not get up early”).",
    "It also denies a thing said: **उसने कुछ नहीं कहा** (“She did not say anything”) and **उसे कुछ नहीं होगा** (“Nothing will happen to him”). The same word makes set phrases: **कोई बात नहीं** (“No problem”) and **इसमें कोई शक नहीं है** (“There is no doubt”).",
    "In speech नहीं can end the sentence with no होना at all: **हमें मालूम नहीं** (“We don’t know it”) and **हम नहीं जानते** (“We don’t know it”) are two ways to say the same thing."
   ],
   "ex": [
    [
     "वह जापानी नहीं है।",
     "vah jāpānī nahī̃ hai — He is not Japanese."
    ],
    [
     "मैं सैनिक नहीं हूँ।",
     "ma͠i sainik nahī̃ hū̃ — I'm not a soldier."
    ],
    [
     "मैं यहाँ काम नहीं करता।",
     "ma͠i yahā̃ kām nahī̃ kartā — I don't work here."
    ],
    [
     "उसने कुछ नहीं कहा।",
     "usne kuchh nahī̃ kahā — She did not say anything."
    ],
    [
     "कोई बात नहीं।",
     "koī bāt nahī̃ — No problem."
    ],
    [
     "हमें मालूम नहीं।",
     "hamẽ mālūm nahī̃ — We don't know it."
    ]
   ],
   "drills": [
    [
     "Say in Hindi: He is not Japanese.",
     [
      "वह जापानी नहीं है।"
     ]
    ],
    [
     "Say in Hindi: I'm not a soldier.",
     [
      "मैं सैनिक नहीं हूँ।"
     ]
    ],
    [
     "Say in Hindi: I don't work here.",
     [
      "मैं यहाँ काम नहीं करता।"
     ]
    ],
    [
     "Say in Hindi: I can't go there.",
     [
      "मैं वहाँ नहीं जा सकता।"
     ]
    ],
    [
     "Say in Hindi: There is no doubt.",
     [
      "इसमें कोई शक नहीं है।"
     ]
    ],
    [
     "Say in Hindi: He did not get up early.",
     [
      "वह जल्दी नहीं उठा।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "नहीं, नहीं",
   "lines": [
    [
     "A",
     "वह जापानी नहीं है।",
     "vah jāpānī nahī̃ hai — He is not Japanese."
    ],
    [
     "B",
     "मैं सैनिक नहीं हूँ।",
     "ma͠i sainik nahī̃ hū̃ — I'm not a soldier."
    ],
    [
     "A",
     "मैं यहाँ काम नहीं करता।",
     "ma͠i yahā̃ kām nahī̃ kartā — I don't work here."
    ],
    [
     "B",
     "हमें मालूम नहीं।",
     "hamẽ mālūm nahī̃ — We don't know it."
    ],
    [
     "A",
     "उसने कुछ नहीं कहा।",
     "usne kuchh nahī̃ kahā — She did not say anything."
    ],
    [
     "B",
     "कोई बात नहीं।",
     "koī bāt nahī̃ — No problem."
    ]
   ],
   "qs": [
    {
     "q": "What does the third speaker not do here?",
     "a": [
      "work here",
      "work"
     ]
    },
    {
     "q": "What is the last reply?",
     "a": [
      "no problem"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Hindi using नहीं: say what you are not, what you do not do and what you do not know.",
   "sub": "Uses नहीं before है or before the verb in every sentence.",
   "use": [
    "मालूम"
   ],
   "model": [
    "मैं सैनिक नहीं हूँ। मैं यहाँ काम नहीं करता। हमें मालूम नहीं। मैं वहाँ नहीं जा सकता। कोई बात नहीं।",
    "Each sentence puts नहीं before the verb or ends with it."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite register: आप, तुम and तू",
  "goal": "Choose between आप, तुम and तू and make the verb agree with the one you choose.",
  "can": [
   "I can ask a respected person आप कैसे हैं? and a friend तुम कैसे हो?",
   "I can ask कल आप कहाँ थे? politely and कल तुम कहाँ थे? familiarly.",
   "I can recognise the closest form तू कैसी है?"
  ],
  "words": [
   [
    "आप",
    "you (respectful)",
    "pron",
    "āp"
   ],
   [
    "तुम",
    "you (familiar)",
    "pron",
    "tum"
   ],
   [
    "तू",
    "you (closest)",
    "pron",
    "tū"
   ],
   [
    "तुझे",
    "to you (closest)",
    "pron",
    "tujhe"
   ],
   [
    "तेरा",
    "your (closest)",
    "pron",
    "terā"
   ],
   [
    "दुश्मन",
    "enemy",
    "n",
    "duśman"
   ],
   [
    "रहता",
    "lives",
    "v",
    "rahtā"
   ],
   [
    "मिला",
    "met",
    "v",
    "milā"
   ],
   [
    "थे",
    "were",
    "v",
    "the"
   ]
  ],
  "grammar": {
   "title": "Register: three words for “you”",
   "summary": "आप takes the plural verb and तुम takes the familiar one: आप कैसे हैं? against तुम कैसे हो?.",
   "body": [
    "Hindi has three words for “you”. The respectful **आप** takes the plural verb: **आप कैसे हैं?** (“How are you?”). The familiar **तुम** takes **हो**: **तुम कैसे हो?** (“How are you?”). The English is the same, but the verb shows which word the speaker chose.",
    "The same split shows in the past: **कल आप कहाँ थे?** and **कल तुम कहाँ थे?** both mean “Where were you yesterday?”: the past verb **थे** is the same after both, so in the past only the pronoun shows the register. In the present, **तुम कब जाना चाहते हो?** (“When do you want to go?”) ends in **हो**, as **तुम कैसे हो?** does.",
    "The closest form is **तू**, which takes the singular verb: **तू कैसी है?** (“How are you?”), **तू कहाँ रहता है?** (“Where do you live?”) and **तू कब मिला?** (“When did you meet?”). Compare **आप कब मिले?** (“When did you meet?”). Its possessive is **तेरा**: **तेरा दुश्मन कौन है?** (“Who is your enemy?”).",
    "Use **आप** with strangers, elders and in formal situations; use **तुम** with friends and equals; recognise **तू** when you hear it, but do not use it until you know the person very well."
   ],
   "ex": [
    [
     "आप कैसे हैं?",
     "āp kaise ha͠i? — How are you?"
    ],
    [
     "तुम कैसे हो?",
     "tum kaise ho? — How are you?"
    ],
    [
     "तू कैसी है?",
     "tū kaisī hai? — How are you?"
    ],
    [
     "कल आप कहाँ थे?",
     "kal āp kahā̃ the? — Where were you yesterday?"
    ],
    [
     "कल तुम कहाँ थे?",
     "kal tum kahā̃ the? — Where were you yesterday?"
    ],
    [
     "तू कब मिला?",
     "tū kab milā? — When did you meet?"
    ]
   ],
   "drills": [
    [
     "Ask a respected older man in Hindi: How are you?",
     [
      "आप कैसे हैं?"
     ]
    ],
    [
     "Ask a friend of your own age in Hindi: How are you?",
     [
      "तुम कैसे हो?"
     ]
    ],
    [
     "Ask your closest friend (a girl) in Hindi: How are you?",
     [
      "तू कैसी है?"
     ]
    ],
    [
     "Ask a teacher in Hindi: Where were you yesterday?",
     [
      "कल आप कहाँ थे?"
     ]
    ],
    [
     "Ask a classmate in Hindi: Where were you yesterday?",
     [
      "कल तुम कहाँ थे?"
     ]
    ],
    [
     "Ask a respected person in Hindi: When did you meet?",
     [
      "आप कब मिले?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "आप या तुम?",
   "lines": [
    [
     "A",
     "आप कैसे हैं?",
     "āp kaise ha͠i? — How are you?"
    ],
    [
     "B",
     "तुम कैसे हो?",
     "tum kaise ho? — How are you?"
    ],
    [
     "A",
     "कल आप कहाँ थे?",
     "kal āp kahā̃ the? — Where were you yesterday?"
    ],
    [
     "B",
     "कल तुम कहाँ थे?",
     "kal tum kahā̃ the? — Where were you yesterday?"
    ],
    [
     "A",
     "आप कब मिले?",
     "āp kab mile? — When did you meet?"
    ],
    [
     "B",
     "तू कब मिला?",
     "tū kab milā? — When did you meet?"
    ]
   ],
   "qs": [
    {
     "q": "Which line is the most informal?",
     "a": [
      "the last one",
      "the one with तू"
     ]
    },
    {
     "q": "What time-word appears in the third line?",
     "a": [
      "yesterday"
     ]
    }
   ]
  },
  "text": {
   "title": "तीन तरह से पूछना",
   "kind": "Story",
   "paras": [
    [
     "आप कैसे हैं? कल आप कहाँ थे?",
     "āp kaise ha͠i? kal āp kahā̃ the? — How are you? Where were you yesterday?"
    ],
    [
     "तुम कैसे हो? कल तुम कहाँ थे?",
     "tum kaise ho? kal tum kahā̃ the? — How are you? Where were you yesterday?"
    ],
    [
     "तू कैसी है? तू कब मिला?",
     "tū kaisī hai? tū kab milā? — How are you? When did you meet?"
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph uses आप?",
     "a": [
      "the first one"
     ]
    },
    {
     "q": "Which pronoun is used in the last paragraph?",
     "a": [
      "तू",
      "tu"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five questions in Hindi: ask a respected person how he is and where he was yesterday, then ask a friend the same.",
   "sub": "Uses आप with हैं and थे, and तुम with हो and थे.",
   "use": [
    "आप",
    "तुम"
   ],
   "model": [
    "आप कैसे हैं? कल आप कहाँ थे? आप कब मिले? आपका नाम क्या है? तुम कैसे हो? कल तुम कहाँ थे? तुम कब जाना चाहते हो?",
    "The model uses आप for the respected person and तुम for the friend."
   ]
  },
  "situations": [
   {
    "prompt": "You meet an older man for the first time and ask how he is.",
    "criteria": [
     "Uses the pronoun आप",
     "Uses the verb हैं"
    ],
    "model": [
     "आप कैसे हैं?",
     "āp kaise ha͠i? — How are you?"
    ],
    "evidence": [
     "आप कैसे हैं?",
     "āp kaise ha͠i? — How are you?"
    ]
   },
   {
    "prompt": "You ask a friend of your own age how he is.",
    "criteria": [
     "Uses the pronoun तुम",
     "Uses the verb हो"
    ],
    "model": [
     "तुम कैसे हो?",
     "tum kaise ho? — How are you?"
    ],
    "evidence": [
     "तुम कैसे हो?",
     "tum kaise ho? — How are you?"
    ]
   },
   {
    "prompt": "You ask your teacher where she was yesterday.",
    "criteria": [
     "Uses the pronoun आप",
     "Uses the word थे"
    ],
    "model": [
     "कल आप कहाँ थे?",
     "kal āp kahā̃ the? — Where were you yesterday?"
    ],
    "evidence": [
     "कल आप कहाँ थे?",
     "kal āp kahā̃ the? — Where were you yesterday?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: सुनिए, सुनो and सुन",
  "goal": "Give a command in the respectful, familiar or closest form: सुनिए, सुनो or सुन.",
  "can": [
   "I can say यहाँ, बैठिए। to a guest and यहाँ, बैठो। to a friend.",
   "I can invite someone in with अंदर आइए।",
   "I can recognise the bare forms सुन।, बैठ! and आ जा!"
  ],
  "words": [
   [
    "सुनिए",
    "listen (respectful)",
    "v",
    "suniye"
   ],
   [
    "सुनो",
    "listen (familiar)",
    "v",
    "suno"
   ],
   [
    "सुन",
    "listen (closest)",
    "v",
    "sun"
   ],
   [
    "बैठो",
    "sit (familiar)",
    "v",
    "baiṭho"
   ],
   [
    "बैठ",
    "sit (closest)",
    "v",
    "baiṭh"
   ],
   [
    "आइए",
    "come (respectful)",
    "v",
    "āiye"
   ],
   [
    "आओ",
    "come (familiar)",
    "v",
    "āo"
   ],
   [
    "देखिए",
    "look (respectful)",
    "v",
    "dekhiye"
   ],
   [
    "देखो",
    "look (familiar)",
    "v",
    "dekho"
   ],
   [
    "अंदर",
    "inside",
    "adv",
    "andar"
   ],
   [
    "यहाँ",
    "here",
    "adv",
    "yahā̃"
   ]
  ],
  "grammar": {
   "title": "Register in commands",
   "summary": "The command changes with the register: सुनिए (respectful), सुनो (familiar) and सुन (closest).",
   "body": [
    "The command form depends on the “you” you would use. For आप the ending is **-िए**: **सुनिए** (“Listen”), **यहाँ, बैठिए** (“Here, sit down”), **अंदर आइए** (“Come inside”) and **यह देखिए** (“Watch this”).",
    "For तुम the ending is **-ो**: **सुनो** (“Listen”), **यहाँ, बैठो** (“Here, sit down”), **अंदर आ जाओ** (“Come in”) and **यह देखो** (“Watch this”). These pair with the familiar **तुम**.",
    "For तू the command is the bare stem: **सुन** (“Listen”), **बैठ!** (“Sit!”) and **आ जा!** (“Come on!”). These are the closest, shortest forms.",
    "To say sorry politely, **माफ़ करें!** (“Sorry!”) uses the respectful plural command. Choose the form that matches the person: **-िए** for guests and elders, **-ो** for friends."
   ],
   "ex": [
    [
     "सुनिए।",
     "suniye — Listen."
    ],
    [
     "सुनो।",
     "suno — Listen."
    ],
    [
     "सुन।",
     "sun — Listen."
    ],
    [
     "यहाँ, बैठिए।",
     "yahā̃, baiṭhiye — Here, sit down."
    ],
    [
     "यहाँ, बैठो।",
     "yahā̃, baiṭho — Here, sit down."
    ],
    [
     "बैठ!",
     "baiṭh! — Sit!"
    ]
   ],
   "drills": [
    [
     "Tell a guest (respectfully) in Hindi: Listen.",
     [
      "सुनिए।"
     ]
    ],
    [
     "Tell a friend in Hindi: Listen.",
     [
      "सुनो।"
     ]
    ],
    [
     "Tell your closest friend in Hindi: Listen.",
     [
      "सुन।"
     ]
    ],
    [
     "Invite a guest respectfully in Hindi: Here, sit down.",
     [
      "यहाँ, बैठिए।"
     ]
    ],
    [
     "Tell a friend in Hindi: Here, sit down.",
     [
      "यहाँ, बैठो।"
     ]
    ],
    [
     "Invite an older visitor respectfully in Hindi: Come inside.",
     [
      "अंदर आइए।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "मेहमान और दोस्त",
   "lines": [
    [
     "A",
     "अंदर आइए।",
     "andar āiye — Come inside."
    ],
    [
     "B",
     "यहाँ, बैठिए।",
     "yahā̃, baiṭhiye — Here, sit down."
    ],
    [
     "A",
     "सुनिए।",
     "suniye — Listen."
    ],
    [
     "B",
     "अंदर आ जाओ।",
     "andar ā jāo — Come in."
    ],
    [
     "A",
     "यहाँ, बैठो।",
     "yahā̃, baiṭho — Here, sit down."
    ],
    [
     "B",
     "सुनो।",
     "suno — Listen."
    ],
    [
     "A",
     "आ जा!",
     "ā jā! — Come on!"
    ],
    [
     "B",
     "बैठ!",
     "baiṭh! — Sit!"
    ]
   ],
   "qs": [
    {
     "q": "Which line invites an elder or guest inside?",
     "a": [
      "the first one"
     ]
    },
    {
     "q": "Which two lines are the closest and shortest forms?",
     "a": [
      "the last two",
      "आ जा and बैठ"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You welcome an older guest at your door and invite him inside.",
    "criteria": [
     "Uses the respectful ending -िए",
     "Uses आइए"
    ],
    "model": [
     "अंदर आइए।",
     "andar āiye — Come inside."
    ],
    "evidence": [
     "अंदर आइए।",
     "andar āiye — Come inside."
    ]
   },
   {
    "prompt": "You offer a seat to a friend of your own age.",
    "criteria": [
     "Uses the familiar ending -ो",
     "Uses बैठो"
    ],
    "model": [
     "यहाँ, बैठो।",
     "yahā̃, baiṭho — Here, sit down."
    ],
    "evidence": [
     "यहाँ, बैठो।",
     "yahā̃, baiṭho — Here, sit down."
    ]
   },
   {
    "prompt": "You ask a respected visitor to sit down.",
    "criteria": [
     "Uses the respectful ending -िए",
     "Uses बैठिए"
    ],
    "model": [
     "यहाँ, बैठिए।",
     "yahā̃, baiṭhiye — Here, sit down."
    ],
    "evidence": [
     "यहाँ, बैठिए।",
     "yahā̃, baiṭhiye — Here, sit down."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: कृपया, साहब and आप",
  "goal": "Make formal requests with कृपया and आप and use titles like साहब.",
  "can": [
   "I can ask formally: कृपया आपका पासपोर्ट दिखाएं।",
   "I can tell this from the familiar कृपया तुम्हारा पासपोर्ट दिखाओ।",
   "I can address a man as साहब or सर."
  ],
  "words": [
   [
    "कृपया",
    "please (formal)",
    "adv",
    "kŕpyā"
   ],
   [
    "पासपोर्ट",
    "passport",
    "n",
    "pāsporṭ"
   ],
   [
    "दिखाएं",
    "show (respectful)",
    "v",
    "dikhāẽ"
   ],
   [
    "दिखाओ",
    "show (familiar)",
    "v",
    "dikhāo"
   ],
   [
    "इंतेज़ार",
    "waiting",
    "n",
    "intezār"
   ],
   [
    "साहब",
    "sir",
    "n",
    "sāhab"
   ],
   [
    "आवाज़",
    "voice, sound",
    "n",
    "āvāz"
   ],
   [
    "ध्यान",
    "attention",
    "n",
    "dhyān"
   ]
  ],
  "grammar": {
   "title": "Formal register: कृपया, titles and आप",
   "summary": "Formal requests use कृपया with आप: कृपया आपका पासपोर्ट दिखाएं।",
   "body": [
    "A formal request opens with **कृपया** and takes the respectful verb. Compare **कृपया आपका पासपोर्ट दिखाएं** (“Please show me your passport”) with **कृपया तुम्हारा पासपोर्ट दिखाओ** (“Please show me your passport”): the first uses **आपका** and **-एं**, the second **तुम्हारा** and **-ओ**.",
    "Notices and service language use the same pattern: **कृपया पाँच मिनट इंतेज़ार करें** (“Please wait for five minutes”), **कृपया हल्की आवाज़ में बात कीजिए** (“Please speak in a low voice”), **कृपया ध्यान दीजिए** (“Give me your attention, please”) and **कृपया बताएं अब मुझे क्या करना चाहिए** (“Please tell me what to do now”).",
    "The familiar command can also follow कृपया: **कृपया यह कागज़ रास्ते से हटाओ** (“Please get these papers out of the way”) uses **-ओ**, so it is a request to someone you address as तुम.",
    "Titles show respect: **साहब, मैं नौकरी ढूँढ रहा हूँ** (“Sir, I’m looking for a job”) and **सर, मैं नौकरी ढूँढ रहा हूँ**. With आप, **भाईसाहब, आप क्या बना रहे हो?** (“What are you making, sir?”) is a respectful address, and thanks use **धन्यवाद** or **शुक्रिया**: **मैं शुक्रिया अदा करना चाहता हूं** (“I want to say thank you”)."
   ],
   "ex": [
    [
     "कृपया आपका पासपोर्ट दिखाएं।",
     "kripayā āpkā pāsporṭ dikhāẽ — Please show me your passport."
    ],
    [
     "कृपया तुम्हारा पासपोर्ट दिखाओ।",
     "kripayā tumhārā pāsporṭ dikhāo — Please show me your passport."
    ],
    [
     "कृपया पाँच मिनट इंतेज़ार करें।",
     "kripayā pā̃ch minaṭ intezār karẽ — Please wait for five minutes."
    ],
    [
     "कृपया हल्की आवाज़ में बात कीजिए।",
     "kripayā halkī āvāz mẽ bāt kījiye — Please speak in a low voice."
    ],
    [
     "साहब, मैं नौकरी ढूँढ रहा हूँ।",
     "sāhab, ma͠i naukrī ḍhū̃ḍh rahā hū̃ — Sir, I'm looking for a job."
    ],
    [
     "भाईसाहब, आप क्या बना रहे हो?",
     "bhāīsāhab, āp kyā banā rahe ho? — What are you making, sir?"
    ]
   ],
   "drills": [
    [
     "Say in Hindi: Please show me your passport.",
     [
      "कृपया आपका पासपोर्ट दिखाएं।"
     ]
    ],
    [
     "Say in Hindi: Please show me your passport.",
     [
      "कृपया तुम्हारा पासपोर्ट दिखाओ।"
     ]
    ],
    [
     "Say in Hindi: Please wait for five minutes.",
     [
      "कृपया पाँच मिनट इंतेज़ार करें।"
     ]
    ],
    [
     "Say in Hindi: Please speak in a low voice.",
     [
      "कृपया हल्की आवाज़ में बात कीजिए।"
     ]
    ],
    [
     "Say in Hindi: Sir, I'm looking for a job.",
     [
      "साहब, मैं नौकरी ढूँढ रहा हूँ।"
     ]
    ],
    [
     "Say in Hindi: I want to say thank you.",
     [
      "मैं शुक्रिया अदा करना चाहता हूं।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "दफ़्तर में",
   "lines": [
    [
     "A",
     "साहब, मैं नौकरी ढूँढ रहा हूँ।",
     "sāhab, ma͠i naukrī ḍhū̃ḍh rahā hū̃ — Sir, I'm looking for a job."
    ],
    [
     "B",
     "कृपया पाँच मिनट इंतेज़ार करें।",
     "kripayā pā̃ch minaṭ intezār karẽ — Please wait for five minutes."
    ],
    [
     "A",
     "कृपया आपका पासपोर्ट दिखाएं।",
     "kripayā āpkā pāsporṭ dikhāẽ — Please show me your passport."
    ],
    [
     "B",
     "कृपया हल्की आवाज़ में बात कीजिए।",
     "kripayā halkī āvāz mẽ bāt kījiye — Please speak in a low voice."
    ],
    [
     "A",
     "भाईसाहब, आप क्या बना रहे हो?",
     "bhāīsāhab, āp kyā banā rahe ho? — What are you making, sir?"
    ],
    [
     "B",
     "मैं शुक्रिया अदा करना चाहता हूं।",
     "ma͠i shukriyā adā karnā chāhtā hū̃ — I want to say thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is the first speaker looking for?",
     "a": [
      "a job"
     ]
    },
    {
     "q": "What does the second speaker ask them to do for five minutes?",
     "a": [
      "wait"
     ]
    }
   ]
  },
  "text": {
   "title": "शिष्ट अनुरोध",
   "kind": "Article",
   "paras": [
    [
     "कृपया पाँच मिनट इंतेज़ार करें। कृपया ध्यान दीजिए।",
     "kripayā pā̃ch minaṭ intezār karẽ kripayā dhyān dījiye — Please wait for five minutes. Give me your attention, please."
    ],
    [
     "कृपया आपका पासपोर्ट दिखाएं। कृपया बताएं अब मुझे क्या करना चाहिए.",
     "kripayā āpkā pāsporṭ dikhāẽ kripayā batāẽ ab mujhe kyā karnā chāhiye. — Please show me your passport. Please tell me what I should do."
    ],
    [
     "साहब, मैं नौकरी ढूँढ रहा हूँ। मैं शुक्रिया अदा करना चाहता हूं।",
     "sāhab, ma͠i naukrī ḍhū̃ḍh rahā hū̃ ma͠i shukriyā adā karnā chāhtā hū̃ — Sir, I'm looking for a job. I want to say thank you."
    ]
   ],
   "qs": [
    {
     "q": "What must be shown in the second paragraph?",
     "a": [
      "a passport",
      "the passport"
     ]
    },
    {
     "q": "How does the speaker address the listener in the last paragraph?",
     "a": [
      "as sir",
      "साहब"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "At the airport you ask an official, formally, to show you his passport.",
    "criteria": [
     "Opens with कृपया",
     "Uses आपका and the ending -एं"
    ],
    "model": [
     "कृपया आपका पासपोर्ट दिखाएं।",
     "kripayā āpkā pāsporṭ dikhāẽ — Please show me your passport."
    ],
    "evidence": [
     "कृपया आपका पासपोर्ट दिखाएं।",
     "kripayā āpkā pāsporṭ dikhāẽ — Please show me your passport."
    ]
   },
   {
    "prompt": "You are a clerk and ask the people in the room to wait five minutes.",
    "criteria": [
     "Opens with कृपया",
     "Uses the respectful ending -ें"
    ],
    "model": [
     "कृपया पाँच मिनट इंतेज़ार करें।",
     "kripayā pā̃ch minaṭ intezār karẽ — Please wait for five minutes."
    ],
    "evidence": [
     "कृपया पाँच मिनट इंतेज़ार करें।",
     "kripayā pā̃ch minaṭ intezār karẽ — Please wait for five minutes."
    ]
   },
   {
    "prompt": "You ask your manager for a job, addressing him as sir.",
    "criteria": [
     "Starts with the title साहब",
     "Uses मैं"
    ],
    "model": [
     "साहब, मैं नौकरी ढूँढ रहा हूँ।",
     "sāhab, ma͠i naukrī ḍhū̃ḍh rahā hū̃ — Sir, I'm looking for a job."
    ],
    "evidence": [
     "साहब, मैं नौकरी ढूँढ रहा हूँ।",
     "sāhab, ma͠i naukrī ḍhū̃ḍh rahā hū̃ — Sir, I'm looking for a job."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "के अलावा and के साथ-साथ: except and in addition",
  "goal": "Say “except” and “in addition to” with के अलावा and के साथ-साथ.",
  "can": [
   "I can exclude with के अलावा: मैं रविवार के अलावा हर रोज काम करता हूं।",
   "I can add with के अलावा and के साथ-साथ.",
   "I can say nothing but with के अलावा और कुछ नहीं."
  ],
  "words": [
   [
    "के अलावा",
    "except, in addition to",
    "prep",
    "ke alāvā"
   ],
   [
    "के साथ-साथ",
    "along with",
    "prep",
    "ke sāth-sāth"
   ],
   [
    "रविवार",
    "Sunday",
    "n",
    "ravivār"
   ],
   [
    "हर रोज",
    "every day",
    "adv",
    "har roj"
   ],
   [
    "भूखा",
    "hungry",
    "adj",
    "bhūkhā"
   ],
   [
    "संगीत",
    "music",
    "n",
    "saṅgīt"
   ],
   [
    "खेल",
    "sport, game",
    "n",
    "khel"
   ],
   [
    "रोने",
    "crying (oblique)",
    "v",
    "rone"
   ],
   [
    "उपन्यासकार",
    "novelist",
    "n",
    "upanyāskār"
   ],
   [
    "भौतिक विज्ञानी",
    "physicist",
    "n",
    "bhautik vijñānī"
   ],
   [
    "बाकी",
    "rest",
    "adj",
    "bāqī"
   ],
   [
    "शांति",
    "peace",
    "n",
    "śānti"
   ]
  ],
  "grammar": {
   "title": "के अलावा: except and in addition",
   "summary": "के अलावा follows a noun and means “except” or “in addition to”: मैं रविवार के अलावा हर रोज काम करता हूं।",
   "body": [
    "**के अलावा** follows a noun and can exclude it: **मैं रविवार के अलावा हर रोज काम करता हूं** (“I work every day except Sunday”), **मैरी के अलावा और कोई नहीं आया** (“No one came except Mary”) and **आपके अलावा कोई भी भूखा नहीं था** (“Nobody was hungry except you”).",
    "With **और कुछ नहीं** it means “nothing but”: **उस लड़की ने रोने के अलावा और कुछ नहीं किया** (“The girl did nothing but cry”). Note the oblique infinitive **रोने** before के अलावा.",
    "The same phrase also adds: **संगीत के अलावा उसे खेल भी पसंद है** (“He likes not only music but sports as well”). In this use **भी** appears in the main clause.",
    "In formal prose **के साथ-साथ** adds one fact to another: **प्रसिद्ध भौतिक विज्ञानी होने के साथ-साथ वे एक बढ़िया उपन्यासकार भी हैं** (“In addition to being a famous physicist, he is a great novelist”). Another sentence combines **के अलावा** with a description: **इक्का-दुक्का गोलीबारी की आवाज सुनने के अलावा दिन भर काफी शांति बनी रही** (“Apart from hearing sporadic gunfire, the day was pretty quiet”)."
   ],
   "ex": [
    [
     "मैं रविवार के अलावा हर रोज काम करता हूं।",
     "ma͠i ravivār ke alāvā har roj kām kartā hū̃ — I work every day except Sunday."
    ],
    [
     "मैरी के अलावा और कोई नहीं आया।",
     "mairī ke alāvā aur koī nahī̃ āyā — No one came except Mary."
    ],
    [
     "आपके अलावा कोई भी भूखा नहीं था।",
     "āpke alāvā koī bhī bhūkhā nahī̃ thā — Nobody was hungry except you."
    ],
    [
     "उस लड़की ने रोने के अलावा और कुछ नहीं किया।",
     "us laṛkī ne rone ke alāvā aur kuchh nahī̃ kiyā — The girl did nothing but cry."
    ],
    [
     "संगीत के अलावा उसे खेल भी पसंद है।",
     "saṅgīt ke alāvā use khel bhī pasand hai — He likes not only music but sports as well."
    ],
    [
     "प्रसिद्ध भौतिक विज्ञानी होने के साथ-साथ वे एक बढ़िया उपन्यासकार भी हैं।",
     "prasiddh bhautik vijñānī hone ke sāth-sāth ve ek baṛhiyā upanyāskār bhī ha͠i — In addition to being a famous physicist, he is a great novelist."
    ]
   ],
   "drills": [
    [
     "Say in Hindi: I work every day except Sunday.",
     [
      "मैं रविवार के अलावा हर रोज काम करता हूं।"
     ]
    ],
    [
     "Say in Hindi: No one came except Mary.",
     [
      "मैरी के अलावा और कोई नहीं आया।"
     ]
    ],
    [
     "Say in Hindi: Nobody was hungry except you.",
     [
      "आपके अलावा कोई भी भूखा नहीं था।"
     ]
    ],
    [
     "Say in Hindi: The girl did nothing but cry.",
     [
      "उस लड़की ने रोने के अलावा और कुछ नहीं किया।"
     ]
    ],
    [
     "Say in Hindi: He likes not only music but sports as well.",
     [
      "संगीत के अलावा उसे खेल भी पसंद है।"
     ]
    ],
    [
     "Say in Hindi: In addition to being a famous physicist, he is a great novelist.",
     [
      "प्रसिद्ध भौतिक विज्ञानी होने के साथ-साथ वे एक बढ़िया उपन्यासकार भी हैं।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "कौन आया?",
   "lines": [
    [
     "A",
     "मैरी के अलावा और कोई नहीं आया।",
     "mairī ke alāvā aur koī nahī̃ āyā — No one came except Mary."
    ],
    [
     "B",
     "आपके अलावा कोई भी भूखा नहीं था।",
     "āpke alāvā koī bhī bhūkhā nahī̃ thā — Nobody was hungry except you."
    ],
    [
     "A",
     "मैं रविवार के अलावा हर रोज काम करता हूं।",
     "ma͠i ravivār ke alāvā har roj kām kartā hū̃ — I work every day except Sunday."
    ],
    [
     "B",
     "संगीत के अलावा उसे खेल भी पसंद है।",
     "saṅgīt ke alāvā use khel bhī pasand hai — He likes not only music but sports as well."
    ],
    [
     "A",
     "उस लड़की ने रोने के अलावा और कुछ नहीं किया।",
     "us laṛkī ne rone ke alāvā aur kuchh nahī̃ kiyā — The girl did nothing but cry."
    ],
    [
     "B",
     "उसके अलावा बाकी सब इस प्रश्न का उत्तर दे सकते हैं।",
     "uske alāvā bākī sab is prashn kā uttar de sakte ha͠i — Everyone but him can answer this question."
    ]
   ],
   "qs": [
    {
     "q": "Who was the only one hungry?",
     "a": [
      "you",
      "the listener"
     ]
    },
    {
     "q": "On which day does the speaker not work?",
     "a": [
      "Sunday"
     ]
    }
   ]
  },
  "text": {
   "title": "अपवाद और जोड़",
   "kind": "Article",
   "paras": [
    [
     "मैरी के अलावा और कोई नहीं आया। आपके अलावा कोई भी भूखा नहीं था।",
     "mairī ke alāvā aur koī nahī̃ āyā āpke alāvā koī bhī bhūkhā nahī̃ thā — No one came except Mary. Nobody was hungry except you."
    ],
    [
     "संगीत के अलावा उसे खेल भी पसंद है। प्रसिद्ध भौतिक विज्ञानी होने के साथ-साथ वे एक बढ़िया उपन्यासकार भी हैं।",
     "saṅgīt ke alāvā use khel bhī pasand hai prasiddh bhautik vijñānī hone ke sāth-sāth ve ek baṛhiyā upanyāskār bhī ha͠i — He likes not only music but sports as well. In addition to being a famous physicist, he is a great novelist."
    ],
    [
     "मैं रविवार के अलावा हर रोज काम करता हूं। उस लड़की ने रोने के अलावा और कुछ नहीं किया।",
     "ma͠i ravivār ke alāvā har roj kām kartā hū̃ us laṛkī ne rone ke alāvā aur kuchh nahī̃ kiyā — I work every day except Sunday. The girl did nothing but cry."
    ]
   ],
   "qs": [
    {
     "q": "Who came, according to the first paragraph?",
     "a": [
      "only Mary",
      "Mary came"
     ]
    },
    {
     "q": "What did the girl do?",
     "a": [
      "only cry",
      "nothing but cry"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Hindi that use के अलावा: say who did not come, which day you do not work, what a person likes in addition to music, and what a girl did nothing but do.",
   "sub": "Uses के अलावा after a noun or an oblique infinitive in each sentence.",
   "use": [
    "के अलावा",
    "रविवार"
   ],
   "model": [
    "मैरी के अलावा और कोई नहीं आया। मैं रविवार के अलावा हर रोज काम करता हूं। संगीत के अलावा उसे खेल भी पसंद है। उस लड़की ने रोने के अलावा और कुछ नहीं किया।",
    "Each sentence puts के अलावा after the noun or the oblique infinitive that it excludes or adds."
   ]
  }
 }
]);
