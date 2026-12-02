import { advBlock } from './_adv.js';

// Hindi B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HI = advBlock('hi', 30, [
 {
  "level": "B1",
  "title": "पहले, फिर, उसके बाद: telling what happened",
  "goal": "Narrate a sequence of past events in order, linking steps with पहले, फिर, उसके बाद, के बाद and the -कर participle.",
  "can": [
   "Order events with पहले … फिर … उसके बाद",
   "Say “after X” with the oblique infinitive + के बाद (खाना खाने के बाद)",
   "Join two actions of one subject with -कर (उठकर चली गई)"
  ],
  "words": [
   [
    "पहले",
    "first; before",
    "adv",
    "pahle"
   ],
   [
    "फिर",
    "then; again",
    "adv",
    "phir"
   ],
   [
    "उसके बाद",
    "after that, afterwards",
    "phrase",
    "uske bād"
   ],
   [
    "के बाद",
    "after",
    "prep",
    "ke bād"
   ],
   [
    "फिर से",
    "again, once more",
    "adv",
    "phir se"
   ],
   [
    "तुरन्त",
    "immediately",
    "adv",
    "turant"
   ],
   [
    "उठकर",
    "having got up",
    "v",
    "uṭhkar"
   ],
   [
    "लेकर",
    "taking, having taken",
    "v",
    "lekar"
   ],
   [
    "सुनकर",
    "on hearing",
    "v",
    "sunkar"
   ],
   [
    "देखकर",
    "on seeing",
    "v",
    "dekhkar"
   ],
   [
    "जाकर",
    "going and, having gone",
    "v",
    "jākar"
   ],
   [
    "आकर",
    "coming and, having come",
    "v",
    "ākar"
   ],
   [
    "निकल पड़े",
    "set off, left",
    "v",
    "nikal paṛe"
   ]
  ],
  "grammar": {
   "title": "Sequencing a story: पहले, फिर, उसके बाद and -कर",
   "summary": "Hindi strings past events together with time words and a participle: हमने जल्दी से खाना खाया और फिर तुरन्त निकल पड़े — we ate a hasty meal and then left immediately.",
   "body": [
    "To put events in order, open with **पहले** (first) and continue with **फिर** (then) or **उसके बाद** (after that). The attested pair “उन्होंने पहले कचरे की तरफ, और फिर एक दुसरे की तरफ देखा” (they looked first at the rubbish, and then at each other) shows पहले and फिर framing two steps of one action; “उसके बाद, मैंने उनसे बात नहीं की” (afterwards, I did not speak with them) shows उसके बाद opening a sentence, usually set off with a comma.",
    "**फिर** is also the plain “again”, as in “फिर क्या हुआ?” (what happened then?) and “मुझसे कल फिर आकर मिलना” (come see me again tomorrow). Context tells you which: at the start of a narrative clause it means “then”; after a verb that is being repeated it means “again”. **फिर से** is unambiguously “again”: “फिर से शुरुआत करते हैं” (let’s begin again).",
    "“After X” is built with the postposition **के बाद**, which follows a noun or an oblique infinitive (the infinitive’s -ना becomes -ने): “एक हफ़्ते के बाद मैंने छोड़ दिया” (I quit after a week), “हम खाना खाने के बाद जायेंगे” (we’ll go after we eat). Hindi uses postpositions, so के बाद always comes after the thing it refers to, never before it.",
    "When one subject does two things in a row, Hindi often replaces the first verb with its stem plus **-कर**: “वह खाना खाने के बाद मेज़ से उठकर चली गई” (she got up from the table and left). The -कर form never changes for gender or number; the tense sits only on the final verb. More examples: “वह खबर सुनकर हैरान रह गई” (on hearing the news she was astonished), “मैं पैरिस जाकर आर्ट पढ़ना चाहती हूँ” (I want to go to Paris and study art).",
    "The -कर participle also tells how something was done: “हम चाय चीनी डालकर पीते हैं” (we drink tea with sugar in it, literally “having put sugar”), “मैं मेट्रो लेकर स्कूल जाती हूँ” (I take the metro to school). A whole little narrative therefore reads: पहले + event, फिर + event, उसके बाद + event, with -कर tucking in the small steps between the big ones."
   ],
   "ex": [
    [
     "उसके बाद, मैंने उनसे बात नहीं की।",
     "uske bād, maĩne unse bāt nahī̃ kī. — Afterwards, I did not speak with them."
    ],
    [
     "हमने जल्दी से खाना खाया और फिर तुरन्त निकल पड़े।",
     "hamne jaldī se khānā khāyā aur phir turant nikal paṛe. — We ate a hasty meal and then left immediately."
    ],
    [
     "वह खाना खाने के बाद मेज़ से उठकर चली गई।",
     "vah khānā khāne ke bād mez se uṭhkar calī gaī. — She left the table after dinner."
    ],
    [
     "एक हफ़्ते के बाद मैंने छोड़ दिया।",
     "ek hafte ke bād maĩne choṛ diyā. — I quit after a week."
    ],
    [
     "पहले मुझे टॉम से बात करने दो।",
     "pahle mujhe ṭom se bāt karne do. — Let me talk to Tom first."
    ],
    [
     "वह खबर सुनकर हैरान रह गई।",
     "vah khabar sunkar hairān rah gaī. — She was very surprised at the news."
    ]
   ],
   "drills": [
    [
     "Say in Hindi: Afterwards, I did not speak with them.",
     [
      "उसके बाद, मैंने उनसे बात नहीं की।"
     ]
    ],
    [
     "Say in Hindi: I quit after a week.",
     [
      "एक हफ़्ते के बाद मैंने छोड़ दिया।"
     ]
    ],
    [
     "Say in Hindi: Let me talk to Tom first. (to a friend)",
     [
      "पहले मुझे टॉम से बात करने दो।"
     ]
    ],
    [
     "Say in Hindi, using a -कर form: She left the table after dinner.",
     [
      "वह खाना खाने के बाद मेज़ से उठकर चली गई।"
     ]
    ],
    [
     "Ask in Hindi: What happened then?",
     [
      "फिर क्या हुआ?"
     ]
    ],
    [
     "Say in Hindi: We’ll go after we eat.",
     [
      "हम खाना खाने के बाद जायेंगे।"
     ]
    ]
   ],
   "mistake": [
    "हम खाना खाने बाद जायेंगे।",
    "हम खाना खाने के बाद जायेंगे।",
    "बाद is a postposition that needs के before it; the infinitive in front of it also takes the oblique ending -ने (खाने, not खाना)."
   ]
  },
  "dialogue": {
   "title": "कल रात क्या हुआ?",
   "lines": [
    [
     "A",
     "कल रात तुम कहाँ थे? मैंने तुम्हें फ़ोन किया था।",
     "kal rāt tum kahā̃ the? maĩne tumhẽ fon kiyā thā. — Where were you last night? I phoned you."
    ],
    [
     "B",
     "पहले मैं काम के बाद सीधे घर गया।",
     "pahle maĩ kām ke bād sīdhe ghar gayā. — First I went straight home after work."
    ],
    [
     "A",
     "उसके बाद क्या किया?",
     "uske bād kyā kiyā? — What did you do after that?"
    ],
    [
     "B",
     "हमने जल्दी से खाना खाया और फिर तुरन्त निकल पड़े।",
     "hamne jaldī se khānā khāyā aur phir turant nikal paṛe. — We ate a hasty meal and then left immediately."
    ],
    [
     "A",
     "कहाँ गए?",
     "kahā̃ gae? — Where did you go?"
    ],
    [
     "B",
     "हम टॉम से मिलने गए। फिर हमने एक फ़िल्म देखी।",
     "ham ṭom se milne gae. phir hamne ek film dekhī. — We went to meet Tom. Then we watched a film."
    ],
    [
     "A",
     "और फ़िल्म के बाद?",
     "aur film ke bād? — And after the film?"
    ],
    [
     "B",
     "फ़िल्म के बाद मैं घर आकर सो गया। इसलिए मैंने तुम्हारा फ़ोन नहीं देखा।",
     "film ke bād maĩ ghar ākar so gayā. islie maĩne tumhārā fon nahī̃ dekhā. — After the film I came home and fell asleep. That’s why I didn’t see your call."
    ]
   ],
   "qs": [
    {
     "q": "Where did B go first after work?",
     "a": [
      "straight home",
      "home"
     ]
    },
    {
     "q": "What did they do right after eating?",
     "a": [
      "left immediately",
      "they set off at once"
     ]
    },
    {
     "q": "Why did B not see the phone call?",
     "a": [
      "he came home and fell asleep",
      "he fell asleep after the film"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about a day you remember well, from morning to night. Put the events in order and link them with sequencing words and at least one -कर form.",
   "sub": "Four to six sentences in the past tense; पहले, फिर and उसके बाद each used at least once; one -कर participle (e.g. आकर, जाकर); के बाद after a noun or oblique infinitive.",
   "use": [
    "पहले",
    "फिर",
    "उसके बाद"
   ],
   "model": [
    "कल सुबह मैं जल्दी उठा। पहले मैंने नाश्ता किया और फिर मैं काम पर गया। काम के बाद मैं दोस्तों से मिलने गया। हमने जल्दी से खाना खाया और फिर तुरन्त निकल पड़े। हम एक फ़िल्म देखने गए। उसके बाद मैं घर आकर सो गया।",
    "Each sentence adds one step; पहले, फिर, के बाद and उसके बाद mark the order, and आकर folds “coming home” into the last sentence without a second finite verb."
   ]
  }
 },
 {
  "level": "B1",
  "title": "क्या तुमने कभी…? experiences and results",
  "goal": "Ask and answer about life experiences and say what has already happened, has not happened yet, or is finished.",
  "can": [
   "Ask “have you ever…?” with कभी + perfect (क्या आपने कभी … देखा है?)",
   "Use पहले से ही (already) and अभी तक नहीं (not yet) with the present perfect",
   "Say an action is complete with stem + चुका / चुकी / चुके + है"
  ],
  "words": [
   [
    "कभी",
    "ever; at some time",
    "adv",
    "kabhī"
   ],
   [
    "पहले से ही",
    "already",
    "adv",
    "pahle se hī"
   ],
   [
    "अभी तक",
    "yet, so far, still",
    "adv",
    "abhī tak"
   ],
   [
    "कर चुका हूँ",
    "I have already done, I have finished doing",
    "phrase",
    "kar cukā hū̃"
   ],
   [
    "दो बार",
    "twice",
    "phrase",
    "do bār"
   ],
   [
    "तीन बार",
    "three times",
    "phrase",
    "tīn bār"
   ],
   [
    "कई बार",
    "many times",
    "phrase",
    "kaī bār"
   ],
   [
    "भूत",
    "ghost",
    "n",
    "bhūt"
   ],
   [
    "उपन्यास",
    "novel",
    "n",
    "upanyās"
   ],
   [
    "झंडा",
    "flag",
    "n",
    "jhaṇḍā"
   ],
   [
    "अखबार",
    "newspaper",
    "n",
    "akhbār"
   ],
   [
    "दस्तावेज",
    "document",
    "n",
    "dastāvez"
   ],
   [
    "परीक्षा",
    "exam, test",
    "n",
    "parīkṣā"
   ],
   [
    "असफल",
    "unsuccessful, failed",
    "adj",
    "asaphal"
   ]
  ],
  "grammar": {
   "title": "Experiences so far: कभी … है, पहले से ही, अभी तक नहीं and चुका",
   "summary": "The perfect with है reports experience up to now: क्या आपने कभी कोई भूत देखा है? — have you ever seen a ghost?",
   "body": [
    "To ask about experience, Hindi uses the perfect (perfective participle + है) with the adverb **कभी** “ever”: “क्या आपने कभी कोई भूत देखा है?” (have you ever seen a ghost?), “क्या तुम कभी लंदन गयी हो?” (have you ever been to London?). As in the perfective you already know, transitive verbs take **ने** on the subject (आपने … देखा है) and the participle agrees with the object (भूत, masculine); intransitive verbs agree with the subject (तुम … गयी हो, to a woman). Adding पहले makes it “ever before”: “क्या तुमने पहले कभी शादी की है?” (have you ever been married before?).",
    "“Already” is **पहले से ही** (literally “from before, indeed”): “मैंने वह उपन्यास पहले से ही पढ़ा है” (I’ve already read that novel), “मेरे पास पहले से ही यह किताब है” (I already have this book). It can sit before the verb or before the noun phrase it emphasises.",
    "“Not yet” is **अभी तक नहीं** with the same perfect: “मैंने अभी तक नहीं खाया है” (I haven’t eaten yet), “खाना अभी तक तैयार नहीं हुआ है” (the food isn’t ready yet), “अभी तक कोई नहीं मरा” (no one has died yet). The negative particle नहीं stands directly before the verb, following Hindi’s NegV order; है may be dropped after a negative, as in the last example.",
    "To stress that an action is complete, put the verb stem before **चुका / चुकी / चुके** (agreeing with the subject) and add है / हैं / हूँ: “मैं फ़ैसला कर चुका हूँ” (I have made my decision), “रेलगाड़ी आ चुकी है” (the train has arrived), “हम वहाँ तीन बार खा चुके हैं” (we have eaten there three times). Note that with चुका the subject never takes ने, even for transitive verbs like करना and खाना.",
    "Counting experiences uses **बार** “times”: “टॉम और मैरी ऑस्ट्रेलिया दो बार जा चुके हैं” (Tom and Mary have been to Australia twice), “मैं उससे पहले कई बार मिल चुका था” (I had met her many times before then). With था instead of है the same construction becomes a past perfect: an experience completed before some earlier moment."
   ],
   "ex": [
    [
     "क्या आपने कभी कोई भूत देखा है?",
     "kyā āpne kabhī koī bhūt dekhā hai? — Have you ever seen a ghost?"
    ],
    [
     "क्या तुम कभी लंदन गयी हो?",
     "kyā tum kabhī landan gayī ho? — Have you ever been to London?"
    ],
    [
     "मैंने वह उपन्यास पहले से ही पढ़ा है।",
     "maĩne vah upanyās pahle se hī paṛhā hai. — I’ve already read that novel."
    ],
    [
     "मैंने अभी तक नहीं खाया है।",
     "maĩne abhī tak nahī̃ khāyā hai. — I haven’t eaten yet."
    ],
    [
     "हम वहाँ तीन बार खा चुके हैं।",
     "ham vahā̃ tīn bār khā cuke haĩ. — We have eaten there three times."
    ],
    [
     "टॉम और मैरी ऑस्ट्रेलिया दो बार जा चुके हैं।",
     "ṭom aur mairī ɔsṭreliyā do bār jā cuke haĩ. — Tom and Mary have been to Australia twice."
    ]
   ],
   "drills": [
    [
     "Ask politely (आप) in Hindi: Have you ever seen a ghost?",
     [
      "क्या आपने कभी कोई भूत देखा है?"
     ]
    ],
    [
     "Say in Hindi: I haven’t eaten yet.",
     [
      "मैंने अभी तक नहीं खाया है।"
     ]
    ],
    [
     "Say in Hindi: I’ve already read that novel.",
     [
      "मैंने वह उपन्यास पहले से ही पढ़ा है।"
     ]
    ],
    [
     "Say in Hindi, with चुके: We have eaten there three times.",
     [
      "हम वहाँ तीन बार खा चुके हैं।"
     ]
    ],
    [
     "Say in Hindi, with चुका / चुकी: I have decided.",
     [
      "मैं फ़ैसला कर चुका हूँ।",
      "मैं फ़ैसला कर चुकी हूँ।"
     ]
    ],
    [
     "Say in Hindi: No one has died yet.",
     [
      "अभी तक कोई नहीं मरा।"
     ]
    ]
   ],
   "mistake": [
    "मैं अभी तक नहीं खाया है।",
    "मैंने अभी तक नहीं खाया है।",
    "खाना is transitive, so in the perfect the subject takes ने: मैंने. Only with चुका (मैं खा चुका हूँ) does the subject stay plain."
   ]
  },
  "dialogue": {
   "title": "क्या तुम कभी लंदन गयी हो?",
   "lines": [
    [
     "A",
     "क्या तुम कभी लंदन गयी हो?",
     "kyā tum kabhī landan gayī ho? — Have you ever been to London?"
    ],
    [
     "B",
     "हाँ, मैं वहाँ दो बार जा चुकी हूँ। और तुम?",
     "hā̃, maĩ vahā̃ do bār jā cukī hū̃. aur tum? — Yes, I’ve been there twice. And you?"
    ],
    [
     "A",
     "नहीं, मैं अभी तक नहीं गया। लेकिन मैं अगले साल जाने वाला हूँ।",
     "nahī̃, maĩ abhī tak nahī̃ gayā. lekin maĩ agle sāl jāne vālā hū̃. — No, I haven’t been yet. But I’m going next year."
    ],
    [
     "B",
     "क्या तुमने यह किताब कभी पढ़ी है?",
     "kyā tumne yah kitāb kabhī paṛhī hai? — Have you ever read this book?"
    ],
    [
     "A",
     "हाँ, मैंने वह उपन्यास पहले से ही पढ़ा है। तीन बार!",
     "hā̃, maĩne vah upanyās pahle se hī paṛhā hai. tīn bār! — Yes, I’ve already read that novel. Three times!"
    ],
    [
     "B",
     "क्या तुमने आज का अखबार पढ़ा है?",
     "kyā tumne āj kā akhbār paṛhā hai? — Have you read today’s paper?"
    ],
    [
     "A",
     "नहीं, मैंने अभी तक आज का अखबार नहीं पढ़ा है।",
     "nahī̃, maĩne abhī tak āj kā akhbār nahī̃ paṛhā hai. — No, I haven’t read today’s paper yet."
    ],
    [
     "B",
     "तो पढ़ो। उसमें लंदन के बारे में कुछ है।",
     "to paṛho. usmẽ landan ke bāre mẽ kuch hai. — Then read it. There’s something about London in it."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to London?",
     "a": [
      "twice",
      "two times"
     ]
    },
    {
     "q": "Has A been to London?",
     "a": [
      "no, not yet",
      "no, but he is going next year"
     ]
    },
    {
     "q": "How many times has A read the novel?",
     "a": [
      "three times",
      "three"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "पहले … था, अब … है: habits then and now",
  "goal": "Describe what people used to do, how often they do things now, and how a place or a habit has changed.",
  "can": [
   "Describe past habits with the habitual past -ता था / -ती थी / -ते थे and हुआ करता था",
   "Say how often with हर सुबह, हर रोज़, अक्सर, हमेशा, कभी-कभी",
   "Contrast then and now: पहले … था, अब … है"
  ],
  "words": [
   [
    "हर सुबह",
    "every morning",
    "phrase",
    "har subah"
   ],
   [
    "हर रोज़",
    "every day",
    "phrase",
    "har roz"
   ],
   [
    "अक्सर",
    "often",
    "adv",
    "aksar"
   ],
   [
    "हमेशा",
    "always",
    "adv",
    "hameśā"
   ],
   [
    "कभी-कभी",
    "sometimes",
    "adv",
    "kabhī-kabhī"
   ],
   [
    "कभी-कभार",
    "occasionally, once in a while",
    "adv",
    "kabhī-kabhār"
   ],
   [
    "उन दिनों में",
    "in those days",
    "phrase",
    "un dinõ mẽ"
   ],
   [
    "पुराने ज़माने में",
    "in the old days",
    "phrase",
    "purāne zamāne mẽ"
   ],
   [
    "हुआ करता था",
    "there used to be",
    "phrase",
    "huā kartā thā"
   ],
   [
    "अब",
    "now",
    "adv",
    "ab"
   ],
   [
    "इकट्ठा करना",
    "to collect",
    "v",
    "ikaṭṭhā karnā"
   ],
   [
    "सिक्के",
    "coins",
    "n",
    "sikke"
   ],
   [
    "मैदान",
    "field, open ground",
    "n",
    "maidān"
   ],
   [
    "सुपरमार्केट",
    "supermarket",
    "n",
    "suparmārkeṭ"
   ]
  ],
  "grammar": {
   "title": "Habits then and now: -ता था, हुआ करता था, हर सुबह, अब",
   "summary": "The imperfective participle with था describes a past habit: टॉम मेरे लिए काम करता था — Tom used to work for me.",
   "body": [
    "A repeated or habitual action in the past uses the imperfective participle (**-ता / -ती / -ते**) followed by the past of होना (**था / थी / थे / थीं**). Both parts agree with the subject: “टॉम मेरे लिए काम करता था” (Tom used to work for me), “मैरी गुड़ियों के साथ खेलती थी” (Mary used to play with dolls), “पुराने ज़माने में लोग परिश्रम से सफ़र करते थे” (in the past, people used to travel by diligence). No ने appears, because this is not a perfective.",
    "A stronger “used to” adds **करता था** after the perfective participle: “यहां एक पुल हुआ करता था” (there used to be a bridge here), “मेरे पापा बीटल चलाया करते थे” (my dad used to drive a Beetle), “वे हर रविवार टेनिस खेला करती थीं” (she used to play tennis every Sunday). Notice that the first participle stays in its masculine singular form (हुआ, चलाया, खेला) while करता था carries the agreement.",
    "Frequency words usually come before the verb phrase: **हर सुबह** “every morning” in “वह हर सुबह अखबार पढ़ता है” (he reads the paper every morning), **अक्सर** “often” in “हम वहाँ अक्सर जाते हैं” (we go there frequently), **हमेशा** “always” in “टॉम हमेशा काले कपड़े पहनता है” (Tom always wears black), **कभी-कभी** “sometimes” in “मैं कभी-कभी उसको समझ नहीं पाती” (at times I can’t understand him). The same words work in the past habitual: “वह कभी-कभार मुझसे मिलने आता था” (he occasionally visited me).",
    "To set the scene in the past, use **उन दिनों में** or **पुराने ज़माने में**: “उन दिनों में सफ़र करना बहुत मुश्किल हुआ करता था” (travelling was much more difficult in those days). To mark the change, the present sentence starts with **अब** “now”: “यहां एक हरा मैदान था; अब एक सुपरमार्केट है” (here stood a green field; now it is a supermarket), “तुम्हारी बेटी अब बच्ची नहीं है” (your daughter is not a child anymore).",
    "A completed change is often expressed with the compound verb **बदल गया / गई है**: “दुनिया बदल गई है” (the world has changed). So a “then and now” paragraph typically moves from -ता था sentences, through उन दिनों में, to अब + present tense."
   ],
   "ex": [
    [
     "टॉम मेरे लिए काम करता था।",
     "ṭom mere lie kām kartā thā. — Tom used to work for me."
    ],
    [
     "यहां एक पुल हुआ करता था।",
     "yahā̃ ek pul huā kartā thā. — There used to be a bridge here."
    ],
    [
     "वे हर रविवार टेनिस खेला करती थीं।",
     "ve har ravivār ṭenis khelā kartī thī̃. — She used to play tennis every Sunday."
    ],
    [
     "वह हर सुबह अखबार पढ़ता है।",
     "vah har subah akhbār paṛhtā hai. — He reads the paper every morning."
    ],
    [
     "यहां एक हरा मैदान था; अब एक सुपरमार्केट है।",
     "yahā̃ ek harā maidān thā; ab ek suparmārkeṭ hai. — Here stood a green field; now it is a supermarket."
    ],
    [
     "उन दिनों में सफ़र करना बहुत मुश्किल हुआ करता था।",
     "un dinõ mẽ safar karnā bahut muśkil huā kartā thā. — Travelling was much more difficult in those days."
    ]
   ],
   "drills": [
    [
     "Say in Hindi: Tom used to work for me.",
     [
      "टॉम मेरे लिए काम करता था।"
     ]
    ],
    [
     "Say in Hindi, with हुआ करता था: There used to be a bridge here.",
     [
      "यहां एक पुल हुआ करता था।"
     ]
    ],
    [
     "Say in Hindi: He reads the paper every morning.",
     [
      "वह हर सुबह अखबार पढ़ता है।"
     ]
    ],
    [
     "Say in Hindi: Tom collected old coins. (habitual past)",
     [
      "टॉम पुराने सिक्के इकट्ठा करता था।"
     ]
    ],
    [
     "Say in Hindi: We go there frequently.",
     [
      "हम वहाँ अक्सर जाते हैं।"
     ]
    ],
    [
     "Say in Hindi: Your daughter is not a child anymore. (to a friend)",
     [
      "तुम्हारी बेटी अब बच्ची नहीं है।"
     ]
    ]
   ],
   "mistake": [
    "टॉम ने मेरे लिए काम करता था।",
    "टॉम मेरे लिए काम करता था।",
    "ने belongs only to the perfective (किया). The habitual past -ता था is imperfective, so the subject stays plain: टॉम … करता था."
   ]
  },
  "dialogue": {
   "title": "सब कुछ बदल गया है",
   "lines": [
    [
     "A",
     "क्या तुम पहले यहाँ रहते थे?",
     "kyā tum pahle yahā̃ rahte the? — Did you use to live here?"
    ],
    [
     "B",
     "हाँ, जब मैं छोटा था। उन दिनों में यहां एक पुल हुआ करता था।",
     "hā̃, jab maĩ choṭā thā. un dinõ mẽ yahā̃ ek pul huā kartā thā. — Yes, when I was small. In those days there used to be a bridge here."
    ],
    [
     "A",
     "और वह सुपरमार्केट?",
     "aur vah suparmārkeṭ? — And that supermarket?"
    ],
    [
     "B",
     "यहां एक हरा मैदान था; अब एक सुपरमार्केट है। हम हर शाम वहाँ खेलते थे।",
     "yahā̃ ek harā maidān thā; ab ek suparmārkeṭ hai. ham har śām vahā̃ khelte the. — There was a green field here; now there’s a supermarket. We used to play there every evening."
    ],
    [
     "A",
     "तुम्हारे पापा क्या करते थे?",
     "tumhāre pāpā kyā karte the? — What did your dad use to do?"
    ],
    [
     "B",
     "मेरे पापा बीटल चलाया करते थे। वे हर सुबह अखबार पढ़ते थे।",
     "mere pāpā bīṭal calāyā karte the. ve har subah akhbār paṛhte the. — My dad used to drive a Beetle. He read the paper every morning."
    ],
    [
     "A",
     "और अब?",
     "aur ab? — And now?"
    ],
    [
     "B",
     "अब वे अक्सर टीवी देखते हैं। सब कुछ बदल गया है।",
     "ab ve aksar ṭīvī dekhte haĩ. sab kuch badal gayā hai. — Now he often watches TV. Everything has changed."
    ]
   ],
   "qs": [
    {
     "q": "What used to stand where the supermarket is now?",
     "a": [
      "a green field",
      "a field"
     ]
    },
    {
     "q": "What did B’s father use to drive?",
     "a": [
      "a Beetle",
      "a Volkswagen Beetle"
     ]
    },
    {
     "q": "What does B’s father often do now?",
     "a": [
      "watches TV",
      "he watches television"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "मैं … जाने वाला हूँ: plans and intentions",
  "goal": "Talk about what you are going to do, what you feel like doing, and your plans and intentions for the coming weeks and years.",
  "can": [
   "Say “I am going to …” with the oblique infinitive + वाला / वाली / वाले + होना",
   "Say what you feel like doing with … करने का मन है",
   "Name plans and intentions with योजना and इरादा, and time frames with अगले साल / महीने / हफ़्ते"
  ],
  "words": [
   [
    "जाने वाला हूँ",
    "I am going to go, I am about to go",
    "phrase",
    "jāne vālā hū̃"
   ],
   [
    "योजना",
    "plan",
    "n",
    "yojnā"
   ],
   [
    "इरादा",
    "intention",
    "n",
    "irādā"
   ],
   [
    "का मन है",
    "feel like (doing)",
    "phrase",
    "kā man hai"
   ],
   [
    "अगले साल",
    "next year",
    "phrase",
    "agle sāl"
   ],
   [
    "अगले महीने",
    "next month",
    "phrase",
    "agle mahīne"
   ],
   [
    "अगले हफ़्ते",
    "next week",
    "phrase",
    "agle hafte"
   ],
   [
    "किसी दिन",
    "someday, one day",
    "phrase",
    "kisī din"
   ],
   [
    "विदेश",
    "abroad, a foreign country",
    "n",
    "videś"
   ],
   [
    "ख़रीदना",
    "to buy",
    "v",
    "kharīdnā"
   ],
   [
    "निकलना",
    "to set off, to leave",
    "v",
    "nikalnā"
   ],
   [
    "सबक",
    "lesson",
    "n",
    "sabak"
   ],
   [
    "तैयार",
    "ready",
    "adj",
    "taiyār"
   ],
   [
    "मिलने जाना",
    "to go to meet",
    "v",
    "milne jānā"
   ]
  ],
  "grammar": {
   "title": "Plans and intentions: -ने वाला हूँ, का मन है, योजना, इरादा",
   "summary": "The oblique infinitive plus वाला announces a plan: अगले साल मैं अमरीका जाने वाला हूँ — I am going to go to America next year.",
   "body": [
    "The most common way to say “I am going to …” or “I am about to …” is the infinitive in its oblique form (**-ने**) followed by **वाला**, agreeing with the subject (वाला / वाली / वाले), and the present of होना: “अगले साल मैं अमरीका जाने वाला हूँ” (I am going to go to America next year), “मैं रहने वाली हूँ” (I’m going to stay, said by a woman), “हम बात करने वाले हैं” (we’re going to talk). Compare the inflectional future you already know (जाऊँगा): the वाला form stresses a settled plan or something imminent.",
    "Questions keep the same shape, with the question word before the verb group, as Hindi does not move it to the front: “हम वहाँ क्या करने वाले हैं?” (what are we going to do there?), “आप क्या पहनने वाले हैं?” (what are you going to wear?). The imminence sense is clear in “छः बजने वाले हैं” (it’s almost six o’clock) and “लगता है बारिश होनेवाली है” (it looks like it’s going to rain).",
    "A wish or inclination is expressed with the oblique infinitive + **का मन है** and a dative subject: “मुझे थोड़ा आराम करने का मन है” (I feel like taking a rest), “मुझे अगले साल विदेश जाकर पढ़ाई करने का मन है” (I want to study abroad next year). The negative is का मन नहीं है: “मुझे अभी खाना खाने का मन नहीं है” (I don’t feel like eating now).",
    "Plans as nouns: **योजना** “plan” and **इरादा** “intention”. “मुझे तुम्हारी योजना बताओ” (tell me your plan), “हमारी योजना काम कर रही है” (our plan is working), “मेरा वह इरादा नहीं था” (that wasn’t my intention). The progressive **जा रहा हूँ** with a purpose infinitive also states an arrangement: “मैं कल उससे मिलने जा रहा हूँ” (I’m going to meet him tomorrow), “मैं तुम्हें कुछ बताने जा रहा हूँ” (I’m going to tell you something).",
    "Time frames are built with **अगले** (next) plus an oblique noun: अगले साल, अगले महीने, अगले हफ़्ते, as in “उनकी शादी अगले महीने होगी” (they will get married next month) and “मुझे अगले हफ़्ते देखने आओगे ना?” (won’t you come and see me next week?). For a vaguer future use **किसी दिन**: “हम सब किसी दिन मरने वाले हैं” (we’re all going to die someday)."
   ],
   "ex": [
    [
     "अगले साल मैं अमरीका जाने वाला हूँ।",
     "agle sāl maĩ amrīkā jāne vālā hū̃. — I am going to go to America next year."
    ],
    [
     "मैं एक नई कार ख़रीदने वाला हूँ।",
     "maĩ ek naī kār kharīdne vālā hū̃. — I’m going to buy a new car."
    ],
    [
     "हम वहाँ क्या करने वाले हैं?",
     "ham vahā̃ kyā karne vāle haĩ? — What are we going to do there?"
    ],
    [
     "मुझे अगले साल विदेश जाकर पढ़ाई करने का मन है।",
     "mujhe agle sāl videś jākar paṛhāī karne kā man hai. — I want to study abroad next year."
    ],
    [
     "मुझे तुम्हारी योजना बताओ।",
     "mujhe tumhārī yojnā batāo. — Tell me your plan."
    ],
    [
     "मैं कल उससे मिलने जा रहा हूँ।",
     "maĩ kal usse milne jā rahā hū̃. — I’m going to meet him tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Hindi, with वाला / वाली: I am going to go to America next year.",
     [
      "अगले साल मैं अमरीका जाने वाला हूँ।",
      "अगले साल मैं अमरीका जाने वाली हूँ।"
     ]
    ],
    [
     "Ask in Hindi: What are we going to do there?",
     [
      "हम वहाँ क्या करने वाले हैं?"
     ]
    ],
    [
     "Say in Hindi: Tell me your plan. (to a friend)",
     [
      "मुझे तुम्हारी योजना बताओ।"
     ]
    ],
    [
     "Say in Hindi (male speaker): I’m going to buy a new car.",
     [
      "मैं एक नई कार ख़रीदने वाला हूँ।"
     ]
    ],
    [
     "Say in Hindi: I feel like taking a rest.",
     [
      "मुझे थोड़ा आराम करने का मन है।"
     ]
    ],
    [
     "Say in Hindi: It’s almost six o’clock.",
     [
      "छः बजने वाले हैं।"
     ]
    ]
   ],
   "mistake": [
    "अगले साल मैं अमरीका जाना वाला हूँ।",
    "अगले साल मैं अमरीका जाने वाला हूँ।",
    "Before वाला the infinitive must be oblique: जाने, not जाना. The same -ने form appears before का मन है and के बाद."
   ]
  },
  "dialogue": {
   "title": "अगले साल की योजना",
   "lines": [
    [
     "A",
     "अगले साल तुम क्या करने वाले हो?",
     "agle sāl tum kyā karne vāle ho? — What are you going to do next year?"
    ],
    [
     "B",
     "अगले साल मैं अमरीका जाने वाला हूँ। मुझे वहाँ जाकर पढ़ाई करने का मन है।",
     "agle sāl maĩ amrīkā jāne vālā hū̃. mujhe vahā̃ jākar paṛhāī karne kā man hai. — Next year I’m going to go to America. I feel like going there to study."
    ],
    [
     "A",
     "बहुत अच्छा! तुम्हारी योजना क्या है?",
     "bahut acchā! tumhārī yojnā kyā hai? — Very good! What’s your plan?"
    ],
    [
     "B",
     "पहले मैं अंग्रेज़ी सीखने वाला हूँ। फिर मैं कॉलेज जाऊँगा।",
     "pahle maĩ aṅgrezī sīkhne vālā hū̃. phir maĩ kɔlej jāū̃gā. — First I’m going to learn English. Then I’ll go to college."
    ],
    [
     "A",
     "और तुम्हारे पैसे?",
     "aur tumhāre paise? — And your money?"
    ],
    [
     "B",
     "मैं टॉम के साथ काम करने वाला हूँ। मैं एक नई कार भी ख़रीदने वाला हूँ।",
     "maĩ ṭom ke sāth kām karne vālā hū̃. maĩ ek naī kār bhī kharīdne vālā hū̃. — I’m going to work with Tom. I’m also going to buy a new car."
    ],
    [
     "A",
     "और इस हफ़्ते?",
     "aur is hafte? — And this week?"
    ],
    [
     "B",
     "मैं कल उससे मिलने जा रहा हूँ। हम बस बात करने वाले हैं।",
     "maĩ kal usse milne jā rahā hū̃. ham bas bāt karne vāle haĩ. — I’m going to meet him tomorrow. We’re just going to talk."
    ]
   ],
   "qs": [
    {
     "q": "Where is B going next year, and why?",
     "a": [
      "to America, to study",
      "America, for studies"
     ]
    },
    {
     "q": "What is B going to do first?",
     "a": [
      "learn English",
      "study English"
     ]
    },
    {
     "q": "Who is B going to work with?",
     "a": [
      "Tom",
      "with Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "की वजह से, इसलिए, जिससे: cause and effect",
  "goal": "Explain causes and consequences across sentences, choosing between की वजह से, के कारण, इसलिए and जिससे.",
  "can": [
   "Give a cause with noun + की वजह से or के कारण",
   "Introduce a consequence with इसलिए, and a reason with इसलिए … क्योंकि",
   "Attach a result to a sentence with जिससे"
  ],
  "words": [
   [
    "की वजह से",
    "because of, due to",
    "prep",
    "kī vajah se"
   ],
   [
    "के कारण",
    "owing to, on account of (formal)",
    "prep",
    "ke kāraṇ"
   ],
   [
    "इसलिए",
    "therefore, so, that is why",
    "conj",
    "islie"
   ],
   [
    "जिससे",
    "as a result of which; so that",
    "conj",
    "jisse"
   ],
   [
    "नतीजा",
    "result, outcome",
    "n",
    "natījā"
   ],
   [
    "परिणाम",
    "result, consequence (formal)",
    "n",
    "pariṇām"
   ],
   [
    "लापरवाही",
    "carelessness",
    "n",
    "lāparvāhī"
   ],
   [
    "बीमारी",
    "illness",
    "n",
    "bīmārī"
   ],
   [
    "कमी",
    "lack, shortage",
    "n",
    "kamī"
   ],
   [
    "रद्द करना",
    "to cancel",
    "v",
    "radd karnā"
   ],
   [
    "मेहनत",
    "hard work, effort",
    "n",
    "mehnat"
   ],
   [
    "नाकामयाब",
    "unsuccessful",
    "adj",
    "nākāmyāb"
   ],
   [
    "असर",
    "effect, impact",
    "n",
    "asar"
   ],
   [
    "ख़राब मौसम",
    "bad weather",
    "phrase",
    "kharāb mausam"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: की वजह से, के कारण, इसलिए, जिससे",
   "summary": "A noun plus की वजह से names the cause: बारिश की वजह से उन्हें खेल रद्द करना पड़ा — because of the rain they had to cancel the game.",
   "body": [
    "The everyday way to name a cause is a noun (or oblique infinitive) followed by the compound postposition **की वजह से** “because of”: “वह बीमारी की वजह से बाहर नहीं जा सका” (sickness prevented him from going out), “तुम्हारी खाँसी तुम्हारे सिगरेट पीने की वजह से है” (your cough is the consequence of smoking). वजह is a feminine noun, so the linking postposition is always **की**, never के. The cause phrase normally stands before the verb, as Hindi postpositional phrases do.",
    "**के कारण** does the same job in a more formal, written register: “जल्दबाज़ी में करने के कारण मैंने एक ग़लती की” (I made a mistake through doing it in a hurry), “बुरे मौसम के कारण टॉम नाटक देखने के लिए नहीं जा सका” (the bad weather prevented Tom from attending the play). News style stacks it with other links: “रिपोर्टों के अनुसार, मैकबेथ गली में एक अपार्टमेंट में गैस रिसाव के कारण विस्फोट हो गया” (according to reports, an apartment on Macbeth Street exploded due to a gas leak).",
    "To state cause first and consequence second, join two clauses with **इसलिए** “therefore”: “वह ईमानदार इनसान था, इसलिए मैंने उसे नौकरी पर रख लिया” (as he was an honest man, I employed him), “वह बहुत ध्यानपूर्वक है, इसलिए बहुत कम ग़लतियाँ करती है” (she is very careful, so she seldom makes mistakes). Reversed, इसलिए points forward to a reason given with क्योंकि: “ये इसलिए है क्योंकि तुम अकेले नहीं रहना चाहते” (it’s because you don’t want to be alone), “तुम नाकामयाब इसलिए रहे क्योंकि तुमने पूरी तरह मेहनत नहीं लगाई” (you failed because you did not try hard enough).",
    "A result can be hung onto a finished sentence with the relative **जिससे** “by which, as a result of which”: “कुत्ते ने ज़ोर लगाकर भौंका, जिससे मेरे भाई की नींद खुल गई” (the dog barked furiously, which awakened my brother). With a subjunctive verb the same word states a purpose: “मैंने उसका नाम लिख लिया जिससे कि मैं उसे भूल न जाऊँ” (I wrote down his name so I wouldn’t forget it).",
    "The cause can also be the grammatical subject with a verb of happening: “वह ऐक्सीडेंट उसकी लापरवाही की वजह से हुआ” (the accident was due to his carelessness), “असलियत में उसकी नाकामयाबी उसकी लापरवाही की वजह से थी” (his failure was in reality due to his lack of care). Across a paragraph, writers vary these devices: a की वजह से phrase, then इसलिए, then a जिससे clause, so that each sentence inherits a cause from the one before."
   ],
   "ex": [
    [
     "वह बीमारी की वजह से बाहर नहीं जा सका।",
     "vah bīmārī kī vajah se bāhar nahī̃ jā sakā. — Sickness prevented him from going out."
    ],
    [
     "बारिश की वजह से उन्हें खेल रद्द करना पड़ा।",
     "bāriś kī vajah se unhẽ khel radd karnā paṛā. — Because of the rain they had to cancel the game."
    ],
    [
     "जल्दबाज़ी में करने के कारण मैंने एक ग़लती की।",
     "jaldbāzī mẽ karne ke kāraṇ maĩne ek galtī kī. — I made a mistake through doing it in a hurry."
    ],
    [
     "वह ईमानदार इनसान था, इसलिए मैंने उसे नौकरी पर रख लिया।",
     "vah īmāndār insān thā, islie maĩne use naukrī par rakh liyā. — As he was an honest man, I employed him."
    ],
    [
     "कुत्ते ने ज़ोर लगाकर भौंका, जिससे मेरे भाई की नींद खुल गई।",
     "kutte ne zor lagākar bhaũkā, jisse mere bhāī kī nīnd khul gaī. — The dog barked furiously, which awakened my brother."
    ],
    [
     "तुम नाकामयाब इसलिए रहे क्योंकि तुमने पूरी तरह मेहनत नहीं लगाई।",
     "tum nākāmyāb islie rahe kyõki tumne pūrī tarah mehnat nahī̃ lagāī. — The reason why you failed is you did not try hard enough."
    ]
   ],
   "drills": [
    [
     "Say in Hindi, with की वजह से: Because of the rain they had to cancel the game.",
     [
      "बारिश की वजह से उन्हें खेल रद्द करना पड़ा।"
     ]
    ],
    [
     "Say in Hindi: He couldn’t go out because of illness.",
     [
      "वह बीमारी की वजह से बाहर नहीं जा सका।"
     ]
    ],
    [
     "Say in Hindi: Worry kept me from sleeping last night.",
     [
      "मुझे चिंता की वजह से कल रात नींद नहीं आई।"
     ]
    ],
    [
     "Say in Hindi: The accident was due to his carelessness.",
     [
      "वह ऐक्सीडेंट उसकी लापरवाही की वजह से हुआ।"
     ]
    ],
    [
     "Say in Hindi, with इसलिए: She is very careful, so she seldom makes mistakes.",
     [
      "वह बहुत ध्यानपूर्वक है, इसलिए बहुत कम ग़लतियाँ करती है।"
     ]
    ],
    [
     "Say in Hindi, with इसलिए … क्योंकि: It’s because you don’t want to be alone.",
     [
      "ये इसलिए है क्योंकि तुम अकेले नहीं रहना चाहते।"
     ]
    ]
   ],
   "mistake": [
    "बारिश के वजह से उन्हें खेल रद्द करना पड़ा।",
    "बारिश की वजह से उन्हें खेल रद्द करना पड़ा।",
    "वजह is feminine, so the possessive link inside the compound postposition is की. (के कारण, by contrast, has masculine कारण.)"
   ]
  },
  "dialogue": {
   "title": "तुम कल क्यों नहीं आए?",
   "lines": [
    [
     "A",
     "तुम कल क्यों नहीं आए?",
     "tum kal kyõ nahī̃ āe? — Why didn’t you come yesterday?"
    ],
    [
     "B",
     "मैं बीमारी की वजह से नहीं आ सका।",
     "maĩ bīmārī kī vajah se nahī̃ ā sakā. — I couldn’t come because of illness."
    ],
    [
     "A",
     "और टॉम? वह भी नहीं आया।",
     "aur ṭom? vah bhī nahī̃ āyā. — And Tom? He didn’t come either."
    ],
    [
     "B",
     "बारिश की वजह से उन्हें खेल रद्द करना पड़ा, इसलिए वह घर पर ही रहा।",
     "bāriś kī vajah se unhẽ khel radd karnā paṛā, islie vah ghar par hī rahā. — Because of the rain they had to cancel the game, so he just stayed at home."
    ],
    [
     "A",
     "मुझे चिंता की वजह से कल रात नींद नहीं आई।",
     "mujhe cintā kī vajah se kal rāt nīnd nahī̃ āī. — I couldn’t sleep last night because of worry."
    ],
    [
     "B",
     "क्यों? क्या हुआ?",
     "kyõ? kyā huā? — Why? What happened?"
    ],
    [
     "A",
     "परीक्षा के कारण। मैंने पूरी तरह मेहनत नहीं लगाई।",
     "parīkṣā ke kāraṇ. maĩne pūrī tarah mehnat nahī̃ lagāī. — Because of the exam. I didn’t put in enough effort."
    ],
    [
     "B",
     "चिंता मत करो। अभी भी समय है।",
     "cintā mat karo. abhī bhī samay hai. — Don’t worry. There’s still time."
    ]
   ],
   "qs": [
    {
     "q": "Why did B not come yesterday?",
     "a": [
      "illness",
      "because he was ill"
     ]
    },
    {
     "q": "Why did Tom stay at home?",
     "a": [
      "the game was cancelled because of rain",
      "rain cancelled the game"
     ]
    },
    {
     "q": "What kept A awake?",
     "a": [
      "worry about the exam",
      "worry"
     ]
    }
   ]
  },
  "text": {
   "title": "ख़राब मौसम का असर",
   "kind": "Article",
   "paras": [
    [
     "काफी महीनों के बाद यहां पे मूसलाधार बारिश हुई है। ख़राब मौसम के कारण स्कूल बंद हो गए, और बारिश की वजह से खेल रद्द करना पड़ा।",
     "kāfī mahīnõ ke bād yahā̃ pe mūslādhār bāriś huī hai. kharāb mausam ke kāraṇ skūl band ho gae, aur bāriś kī vajah se khel radd karnā paṛā. — After many months it has rained heavily here. Schools closed because of the bad weather, and the game had to be cancelled because of the rain."
    ],
    [
     "तेज़ बर्फबारी के अलावा, मौसम की ख़राब स्थिति बचाव के प्रयासों में बाधा बन रही है। खोज में उस ख़राब मौसम के कारण रुकावट पैदा हुई थी जिसकी वजह से लैंडिंग नहीं हो पाई थी.",
     "tez barfbārī ke alāvā, mausam kī kharāb sthiti bacāv ke prayāsõ mẽ bādhā ban rahī hai. khoj mẽ us kharāb mausam ke kāraṇ rukāvaṭ paidā huī thī jiskī vajah se laiṇḍiṅg nahī̃ ho pāī thī. — In addition to the heavy snowfall, the poor weather conditions are hampering rescue efforts. The search was held up by the same bad weather that had caused the aborted landing."
    ],
    [
     "पिटमैन ने सुझाव दिया कि अगले सप्ताह कुछ समय तक स्थिति में सुधार नहीं होगा. बारिश हो रही है, इसलिए अभी घर में रहना ही अच्छा रहेगा।",
     "piṭmain ne sujhāv diyā ki agle saptāh kuch samay tak sthiti mẽ sudhār nahī̃ hogā. bāriś ho rahī hai, islie abhī ghar mẽ rahnā hī acchā rahegā. — Pittman suggested that conditions would not improve until sometime next week. It is raining, so staying at home for now would be the better option."
    ]
   ],
   "qs": [
    {
     "q": "Why was the game cancelled?",
     "a": [
      "because of the rain",
      "rain"
     ]
    },
    {
     "q": "What is hampering the rescue efforts?",
     "a": [
      "bad weather and heavy snowfall",
      "the poor weather conditions"
     ]
    },
    {
     "q": "When, according to Pittman, will conditions improve?",
     "a": [
      "not until sometime next week",
      "next week at the earliest"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe a problem you had recently (at work, in your studies or at home) and explain its causes and consequences. Link the sentences so that each cause leads to its effect.",
   "sub": "Five or six sentences; at least one noun + की वजह से or के कारण, one इसलिए clause and one इसलिए … क्योंकि; a closing sentence about the result or what you do now.",
   "use": [
    "की वजह से",
    "इसलिए",
    "के कारण"
   ],
   "model": [
    "मुझे चिंता की वजह से कल रात नींद नहीं आई। ये इसलिए है क्योंकि मेरी परीक्षा है। मैंने पूरी तरह मेहनत नहीं लगाई, इसलिए मैं नाकामयाब रहा। जल्दबाज़ी में करने के कारण मैंने एक ग़लती की। अब मैं हर सुबह पढ़ता हूँ, जिससे मेरी अंग्रेज़ी अच्छी हो रही है।",
    "The paragraph moves from a की वजह से cause to an इसलिए consequence, uses के कारण for the more formal explanation, and ends with a जिससे clause that attaches the present result."
   ]
  }
 },
 {
  "level": "C2",
  "title": "रिपोर्टों के अनुसार: journalistic Hindi",
  "goal": "Read and write news Hindi: attribute statements, report confirmations and announcements, and sequence a report the way newspapers do.",
  "can": [
   "Attribute information with के अनुसार and the colloquial के मुताबिक",
   "Report official statements with X ने कहा / बताया कि and X ने पुष्टि की कि",
   "Use the nominal verbs of the newsroom: घोषणा करना, पुष्टि करना, इस्तीफ़ा देना"
  ],
  "words": [
   [
    "के अनुसार",
    "according to",
    "prep",
    "ke anusār"
   ],
   [
    "के मुताबिक",
    "according to (colloquial, Perso-Arabic)",
    "prep",
    "ke mutābik"
   ],
   [
    "घोषणा",
    "announcement, declaration",
    "n",
    "ghoṣṇā"
   ],
   [
    "पुष्टि",
    "confirmation",
    "n",
    "puṣṭi"
   ],
   [
    "बयान",
    "statement",
    "n",
    "bayān"
   ],
   [
    "रिपोर्ट",
    "report",
    "n",
    "riporṭ"
   ],
   [
    "अधिकारी",
    "official, officer",
    "n",
    "adhikārī"
   ],
   [
    "स्थानीय",
    "local",
    "adj",
    "sthānīya"
   ],
   [
    "मीडिया",
    "the media",
    "n",
    "mīḍiyā"
   ],
   [
    "प्रधानमंत्री",
    "prime minister",
    "n",
    "pradhānmantrī"
   ],
   [
    "इस्तीफ़ा",
    "resignation",
    "n",
    "istīfā"
   ],
   [
    "गिरफ़्तारी",
    "arrest",
    "n",
    "giraftārī"
   ],
   [
    "सूचना",
    "information, notice",
    "n",
    "sūcnā"
   ],
   [
    "कथित",
    "alleged",
    "adj",
    "kathit"
   ]
  ],
  "grammar": {
   "title": "Journalistic style: के अनुसार, ने कहा कि, पुष्टि की, घोषणा की",
   "summary": "News Hindi opens with its source: रिपोर्टों के अनुसार, मैकबेथ गली में एक अपार्टमेंट में गैस रिसाव के कारण विस्फोट हो गया — according to reports, an apartment on Macbeth Street exploded due to a gas leak.",
   "body": [
    "A news sentence usually names its source before the fact. The written form is **के अनुसार** “according to”, placed after the source noun: “रिपोर्टों के अनुसार, … विस्फोट हो गया” (according to reports, … exploded), “आज सुबह स्थानीय समय के अनुसार लगभग 10 बजे … एक छात्रावास ढह गया” (a hostel collapsed at about 10 o’clock this morning local time). The Perso-Arabic equivalent **के मुताबिक** is common in broadcast and conversation: “टीवी समाचार के मुताबिक, भारत में विमान दुर्घटना हुई है” (according to TV news, there was a plane crash in India). Both are compound postpositions complete in themselves; nothing is added after them.",
    "Direct attribution uses the reporting frame **X ने कहा कि** or **X ने बताया कि**, with the source often an institution rather than a person: “पुलिस ने कहा कि शव लगभग एक दिन पुराना है” (police said that the body appeared to have been there for about a day), “राज्यपाल के कार्यालय ने बताया कि घायलों में से उन्नीस पुलिस अधिकारी थे” (the governor’s office said nineteen of the injured were police officers), “स्थानीय मीडिया ने बताया है कि …” (local media reports that …). The reported clause keeps the tense of the original statement, as Hindi reported speech does.",
    "Newsrooms favour noun + करना verbs for official acts: **पुष्टि करना** “to confirm”, **घोषणा करना** “to announce”, **इस्तीफ़ा देना** “to resign”. “हैमिल्टन ने पुष्टि की कि हॉवर्ड यूनिवर्सिटी अस्पताल ने मरीज को स्थिर हालत में भर्ती किया” (Hamilton confirmed Howard University Hospital admitted the patient in stable condition); “अल्बर्ट मुचांगा ने बेनिन के शामिल होने की घोषणा की” (Albert Muchanga announced Benin was to join); “प्रधानमंत्री ने कल इस्तीफ़ा दिया” (the Prime Minister resigned yesterday). Because पुष्टि and घोषणा are feminine, the perfective is की; इस्तीफ़ा is masculine, so दिया.",
    "The passive and impersonal forms you know are the backbone of the inside of a report, where the agent is unknown or unimportant: “अभी तक कई बंधकों को बचा लिया गया है और कम से कम छह के मारे जाने की पुष्टि हुई है” (several hostages have been rescued and at least six have been confirmed dead so far). Note **अभी तक** “so far” and **कम से कम** “at least”, two staples of running coverage.",
    "A quotation is closed by the attribution, exactly as in English wire copy: “… एरियस ने एक बयान में कहा” (… Arias said in a statement). Caution words protect the writer: **कथित** “alleged” in “कथित डाएश लड़ाकों पर संदेह है” (they suspect alleged Daesh militants). Officials, finally, are often reported as saying little: “अधिकारियों ने आज की गिरफ्तारी की पुष्टि करने से परे थोडा आधिकारिक तौर पर कहा” (authorities said little officially beyond confirming today’s arrest)."
   ],
   "ex": [
    [
     "रिपोर्टों के अनुसार, मैकबेथ गली में एक अपार्टमेंट में गैस रिसाव के कारण विस्फोट हो गया।",
     "riporṭõ ke anusār, maikbeth galī mẽ ek apārṭmeṇṭ mẽ gais risāv ke kāraṇ visphoṭ ho gayā. — According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "टीवी समाचार के मुताबिक, भारत में विमान दुर्घटना हुई है।",
     "ṭīvī samācār ke mutābik, bhārat mẽ vimān durghaṭnā huī hai. — According to TV news, there was a plane crash in India."
    ],
    [
     "पुलिस ने कहा कि शव लगभग एक दिन पुराना है.",
     "pulis ne kahā ki śav lagbhag ek din purānā hai. — Police said that the body appeared to have been there for about a day."
    ],
    [
     "हैमिल्टन ने पुष्टि की कि हॉवर्ड यूनिवर्सिटी अस्पताल ने मरीज को स्थिर हालत में भर्ती किया।",
     "haimilṭan ne puṣṭi kī ki hɔvarḍ yūnivarsiṭī aspatāl ne marīz ko sthir hālat mẽ bhartī kiyā. — Hamilton confirmed Howard University Hospital admitted the patient in stable condition."
    ],
    [
     "प्रधानमंत्री ने कल इस्तीफ़ा दिया।",
     "pradhānmantrī ne kal istīfā diyā. — The Prime Minister resigned yesterday."
    ],
    [
     "स्थानीय मीडिया ने बताया है कि कार्रवाई करने के दौरान एयरपोर्ट का अग्निशामक वाहन लुढ़क गया था.",
     "sthānīya mīḍiyā ne batāyā hai ki kārravāī karne ke daurān eyarporṭ kā agniśāmak vāhan luṛhak gayā thā. — Local media reports an airport fire vehicle rolled over while responding."
    ]
   ],
   "drills": [
    [
     "Write the headline sentence in Hindi: The Prime Minister resigned yesterday.",
     [
      "प्रधानमंत्री ने कल इस्तीफ़ा दिया।"
     ]
    ],
    [
     "Say in Hindi: The prime minister will make an announcement tomorrow.",
     [
      "प्रधान मंत्री कल एक घोषणा करेंगे।"
     ]
    ],
    [
     "Say in Hindi, with के मुताबिक: According to TV news, there was a plane crash in India.",
     [
      "टीवी समाचार के मुताबिक, भारत में विमान दुर्घटना हुई है।"
     ]
    ],
    [
     "Report in Hindi: Police said that the body was about a day old.",
     [
      "पुलिस ने कहा कि शव लगभग एक दिन पुराना है.",
      "पुलिस ने कहा कि शव लगभग एक दिन पुराना है।"
     ]
    ],
    [
     "Say in Hindi: U.S. President George W. Bush welcomed the announcement.",
     [
      "अमेरिकी राष्ट्रपति जॉर्ज डब्ल्यू बुश ने घोषणा का स्वागत किया.",
      "अमेरिकी राष्ट्रपति जॉर्ज डब्ल्यू बुश ने घोषणा का स्वागत किया।"
     ]
    ],
    [
     "Say in Hindi: The authorities have been hiding the facts from the public.",
     [
      "अधिकारियों ने सच्चाई को आम जनता से छिपा कर रखा हुआ है।"
     ]
    ]
   ],
   "mistake": [
    "टीवी समाचार के मुताबिक से, भारत में विमान दुर्घटना हुई है।",
    "टीवी समाचार के मुताबिक, भारत में विमान दुर्घटना हुई है।",
    "के मुताबिक and के अनुसार are complete compound postpositions; adding से after them is a common learner error. The same holds for के कारण and की वजह से."
   ]
  },
  "dialogue": {
   "title": "न्यूज़रूम में",
   "lines": [
    [
     "A",
     "आज की ख़बर क्या है?",
     "āj kī khabar kyā hai? — What’s today’s story?"
    ],
    [
     "B",
     "रिपोर्टों के अनुसार, मैकबेथ गली में एक अपार्टमेंट में गैस रिसाव के कारण विस्फोट हो गया।",
     "riporṭõ ke anusār, maikbeth galī mẽ ek apārṭmeṇṭ mẽ gais risāv ke kāraṇ visphoṭ ho gayā. — According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ],
    [
     "A",
     "क्या पुलिस ने कुछ कहा?",
     "kyā pulis ne kuch kahā? — Did the police say anything?"
    ],
    [
     "B",
     "पुलिस ने कहा कि शव लगभग एक दिन पुराना है. अधिकारियों ने आज की गिरफ्तारी की पुष्टि करने से परे थोडा आधिकारिक तौर पर कहा.",
     "pulis ne kahā ki śav lagbhag ek din purānā hai. adhikāriyõ ne āj kī giraftārī kī puṣṭi karne se pare thoṛā ādhikārik taur par kahā. — Police said the body was about a day old. Officials said little officially beyond confirming today’s arrest."
    ],
    [
     "A",
     "और सरकार?",
     "aur sarkār? — And the government?"
    ],
    [
     "B",
     "प्रधान मंत्री कल एक घोषणा करेंगे। टीवी समाचार के मुताबिक, भारत में विमान दुर्घटना हुई है।",
     "pradhān mantrī kal ek ghoṣṇā kareṅge. ṭīvī samācār ke mutābik, bhārat mẽ vimān durghaṭnā huī hai. — The prime minister will make an announcement tomorrow. And according to TV news, there has been a plane crash in India."
    ],
    [
     "A",
     "ठीक है। पहले पुष्टि करो, फिर लिखो।",
     "ṭhīk hai. pahle puṣṭi karo, phir likho. — Fine. Confirm first, then write."
    ],
    [
     "B",
     "जी, मैं अधिकारियों से बात करने जा रहा हूँ।",
     "jī, maĩ adhikāriyõ se bāt karne jā rahā hū̃. — Yes, I’m going to talk to the officials."
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion, according to reports?",
     "a": [
      "a gas leak",
      "gas leak in an apartment"
     ]
    },
    {
     "q": "What did officials confirm?",
     "a": [
      "today’s arrest",
      "an arrest"
     ]
    },
    {
     "q": "What does the editor tell the reporter to do first?",
     "a": [
      "confirm the facts",
      "confirm, then write"
     ]
    }
   ]
  },
  "text": {
   "title": "मक्का में छात्रावास ढह गया",
   "kind": "Article",
   "paras": [
    [
     "आज सुबह स्थानीय समय के अनुसार लगभग 10 बजे इस्लाम के पवित्र शहर मक्का में एक छात्रावास ढह गया. राज्यपाल के कार्यालय ने बताया कि घायलों में से उन्नीस पुलिस अधिकारी थे।",
     "āj subah sthānīya samay ke anusār lagbhag 10 baje islām ke pavitra śahar makkā mẽ ek chātrāvās ḍhah gayā. rājyapāl ke kāryālay ne batāyā ki ghāyalõ mẽ se unnīs pulis adhikārī the. — A hostel collapsed in Mecca, the holy city of Islam, at about 10 o’clock this morning local time. The governor’s office said nineteen of the injured were police officers."
    ],
    [
     "खराब मौसम और कठोर इलाके में दुर्घटना स्थल की तलाश के प्रयास किए जा रहे हैं। अधिकारियों ने कहा कि औपचारिक वर्षगांठ कार्यक्रम को कुछ समय बाद आयोजित करने का फैसला लिया गया था।",
     "kharāb mausam aur kaṭhor ilāke mẽ durghaṭnā sthal kī talāś ke prayās kie jā rahe haĩ. adhikāriyõ ne kahā ki aupcārik varṣgāṇṭh kāryakram ko kuch samay bād āyojit karne kā faislā liyā gayā thā. — Efforts to search the accident site are being made in bad weather and harsh terrain. Officials said that the formal anniversary event had been rescheduled for a later date."
    ],
    [
     "पिटमैन ने सुझाव दिया कि अगले सप्ताह कुछ समय तक स्थिति में सुधार नहीं होगा. प्रधान मंत्री कल एक घोषणा करेंगे।",
     "piṭmain ne sujhāv diyā ki agle saptāh kuch samay tak sthiti mẽ sudhār nahī̃ hogā. pradhān mantrī kal ek ghoṣṇā kareṅge. — Pittman suggested that conditions would not improve until sometime next week. The prime minister will make an announcement tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What happened in Mecca, and when?",
     "a": [
      "a hostel collapsed at about 10 this morning",
      "a hostel collapsed"
     ]
    },
    {
     "q": "Who provided the figure of nineteen injured police officers?",
     "a": [
      "the governor’s office",
      "the governor's office"
     ]
    },
    {
     "q": "What has been postponed, according to officials?",
     "a": [
      "the formal anniversary event",
      "an anniversary event"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short news report (five or six sentences) about an incident in your town: what happened, what the police or officials said, and what the government will do next.",
   "sub": "Opens with a source (के अनुसार / के मुताबिक); at least two attributed statements (X ने कहा / बताया कि); one nominal verb such as पुष्टि की or घोषणा करेंगे; neutral, impersonal tone with अभी तक or कम से कम for running figures.",
   "use": [
    "के अनुसार",
    "पुष्टि",
    "घोषणा"
   ],
   "model": [
    "रिपोर्टों के अनुसार, कल रात शहर में एक बड़ा विस्फोट हुआ। पुलिस ने कहा कि शव लगभग एक दिन पुराना है. अधिकारियों ने कहा कि अभी तक कोई नहीं मरा। स्थानीय मीडिया ने बताया है कि कई लोग घायल हुए हैं। हैमिल्टन ने पुष्टि की कि हॉवर्ड यूनिवर्सिटी अस्पताल ने मरीज को स्थिर हालत में भर्ती किया। प्रधान मंत्री कल एक घोषणा करेंगे।",
    "Source first, then attributed statements in descending order of authority, a confirmation with पुष्टि की, and a forward-looking close with घोषणा करेंगे: the standard inverted-pyramid shape."
   ]
  }
 },
 {
  "level": "C2",
  "title": "के माध्यम से, के आधार पर: technical and official Hindi",
  "goal": "Read and produce the Hindi of science, law and administration, using its compound postpositions and noun-based verbs.",
  "can": [
   "Use the technical compound postpositions के रूप में, के माध्यम से, के आधार पर",
   "Use noun + करना / होना verbs of officialese: का उपयोग करना, निर्णय लेना, का पालन करना",
   "Express permission, requirement and rule in administrative style: की अनुमति, की आवश्यकता, नियम, क़ानून"
  ],
  "words": [
   [
    "के रूप में",
    "as, in the form of, in the role of",
    "prep",
    "ke rūp mẽ"
   ],
   [
    "के माध्यम से",
    "through, by means of",
    "prep",
    "ke mādhyam se"
   ],
   [
    "के आधार पर",
    "on the basis of, depending on",
    "prep",
    "ke ādhār par"
   ],
   [
    "उपयोग",
    "use, utilisation",
    "n",
    "upyog"
   ],
   [
    "प्रयोग",
    "use; experiment",
    "n",
    "prayog"
   ],
   [
    "अनुमति",
    "permission",
    "n",
    "anumati"
   ],
   [
    "निर्णय",
    "decision",
    "n",
    "nirṇay"
   ],
   [
    "आवश्यकता",
    "need, requirement",
    "n",
    "āvaśyaktā"
   ],
   [
    "क़ानून",
    "law",
    "n",
    "qānūn"
   ],
   [
    "अधिकार",
    "right, authority",
    "n",
    "adhikār"
   ],
   [
    "प्रक्रिया",
    "process, procedure",
    "n",
    "prakriyā"
   ],
   [
    "नियम",
    "rule, regulation",
    "n",
    "niyam"
   ],
   [
    "तापमान",
    "temperature",
    "n",
    "tāpmān"
   ],
   [
    "पालन करना",
    "to observe, to comply with",
    "v",
    "pālan karnā"
   ]
  ],
  "grammar": {
   "title": "Technical Hindi: के रूप में, के माध्यम से, के आधार पर and का उपयोग",
   "summary": "Scientific and official prose prefers nouns and compound postpositions: नमक का उपयोग बर्फ पिघलाने में किया जाता है — salt is used to melt snow.",
   "body": [
    "Specialist registers lean on a set of three-word postpositions built on Sanskrit nouns. **के रूप में** “as, in the form of” classifies: “पायलट की पहचान स्क्वाड्रन लीडर दिलोकृत पटावी के रूप में की गई” (the pilot was identified as Squadron Leader Dilokrit Pattavee), “वह सिपाही के रूप में चीन गया” (he went to China as a soldier). **के माध्यम से** “through, by means of” names a channel: “यह बीमारी सूअरों के कारण होती है, जो बाद में मच्छरों के माध्यम से मनुष्यों में आती है” (the disease is carried by pigs, which then migrates to humans through mosquitoes). **के आधार पर** “on the basis of” names a criterion: “तरलता के आधार पर एक करी “सूखी” या “गीली” हो सकती है” (a curry can be either dry or wet depending on the amount of liquid). All three are postpositions, so the noun they govern comes first.",
    "Where everyday Hindi has a simple verb, official Hindi has a noun plus a light verb. “Use” is **का उपयोग करना** or **का प्रयोग करना**: “नमक का उपयोग बर्फ पिघलाने में किया जाता है” (salt is used to melt snow), “हम सार्वजनिक यातायात का प्रयोग करते है” (we use public transport). “Decide” is **निर्णय लेना**: “जापानी सरकार ने एक महत्त्वपूर्ण निर्णय लिया” (the Japanese government made an important decision), “उसने विदेश जाने का निर्णय लिया” (he decided to go abroad). Because the object of the light verb is the noun (उपयोग, निर्णय), agreement follows that noun, not the thing used or decided.",
    "Permission and requirement are nouns too. **की अनुमति** “permission to” takes an oblique infinitive: “गर्भवती महिलाओं को शराब पीने की अनुमति नहीं है” (pregnant women aren’t allowed to drink wine), “मुझे नहीं लगता कि आपको यहाँ ऐसा करने की अनुमति है” (I don’t think you’re allowed to do that here). **की आवश्यकता** “need of” replaces ज़रूरत: “मुझे निम्नलिखित वस्तुओं की आवश्यकता है” (I need the following items), “टॉम को आने की आवश्यकता नहीं थी” (Tom didn’t need to come). The person who needs or is permitted appears in the dative (को).",
    "Rules and law: **नियम** “rule”, **क़ानून** “law” (also spelt कानून), **का पालन करना** “to comply with”. “तुम्हें क्लब के नियमों का पालन करना होगा” (you must observe the rules of the club), “क़ानूनों का पालन करना बहुत ज़रूरी है” (it is very important to keep the law), “यह कानून जापन में लागू नहीं होता” (this law does not apply in Japan). Rights are **अधिकार**: “हर किसी को अपनी स्वतंत्रता का उपयोग करने का अधिकार होता है” (everyone has a right to enjoy his liberty).",
    "Scientific measurement uses the Sanskrit noun and a plain copula: “आज का न्यूनतम तापमान तीन डिग्री सेल्सियस था” (today’s minimum temperature was 3 °C), “कल का अधिकतम तापमान सैंतीस डिग्री सेल्सियस था” (yesterday’s maximum temperature was 37 °C). Processes are described with the passive you already know plus these postpositions: “आजकल तस्वीरों और वीडियो में हेराफेरी करने के लिए कंप्यूटर का उपयोग किया जाता है” (computers today are used to manipulate pictures and videos)."
   ],
   "ex": [
    [
     "नमक का उपयोग बर्फ पिघलाने में किया जाता है।",
     "namak kā upyog barf pighlāne mẽ kiyā jātā hai. — Salt is used to melt snow."
    ],
    [
     "पायलट की पहचान स्क्वाड्रन लीडर दिलोकृत पटावी के रूप में की गई.",
     "pāylaṭ kī pahcān skvāḍran līḍar dilokrit paṭāvī ke rūp mẽ kī gaī. — The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "तरलता के आधार पर एक करी “सूखी” या “गीली” हो सकती है.",
     "taraltā ke ādhār par ek karī “sūkhī” yā “gīlī” ho saktī hai. — A curry can be either dry or wet depending on the amount of liquid."
    ],
    [
     "गर्भवती महिलाओं को शराब पीने की अनुमति नहीं है।",
     "garbhvatī mahilāõ ko śarāb pīne kī anumati nahī̃ hai. — Pregnant women aren’t allowed to drink wine."
    ],
    [
     "जापानी सरकार ने एक महत्त्वपूर्ण निर्णय लिया।",
     "jāpānī sarkār ne ek mahattvapūrṇ nirṇay liyā. — The Japanese government made an important decision."
    ],
    [
     "तुम्हें क्लब के नियमों का पालन करना होगा।",
     "tumhẽ klab ke niyamõ kā pālan karnā hogā. — You must observe the rules of the club."
    ]
   ],
   "drills": [
    [
     "Say in Hindi, with का उपयोग: Salt is used to melt snow.",
     [
      "नमक का उपयोग बर्फ पिघलाने में किया जाता है।"
     ]
    ],
    [
     "Say in Hindi, with निर्णय: The Japanese government made an important decision.",
     [
      "जापानी सरकार ने एक महत्त्वपूर्ण निर्णय लिया।"
     ]
    ],
    [
     "Say in Hindi, with की अनुमति: Pregnant women aren’t allowed to drink wine.",
     [
      "गर्भवती महिलाओं को शराब पीने की अनुमति नहीं है।"
     ]
    ],
    [
     "Say in Hindi, with का पालन: You must observe the rules of the club.",
     [
      "तुम्हें क्लब के नियमों का पालन करना होगा।"
     ]
    ],
    [
     "Say in Hindi: Today’s minimum temperature was three degrees Celsius.",
     [
      "आज का न्यूनतम तापमान तीन डिग्री सेल्सियस था।"
     ]
    ],
    [
     "Say in Hindi, with का प्रयोग: We use public transport.",
     [
      "हम सार्वजनिक यातायात का प्रयोग करते है।",
      "हम सार्वजनिक यातायात का प्रयोग करते हैं।"
     ]
    ]
   ],
   "mistake": [
    "वह सिपाही के रूप चीन गया, और कभी लौटकर नहीं आया।",
    "वह सिपाही के रूप में चीन गया, और कभी लौटकर नहीं आया।",
    "के रूप में is a three-part postposition; the final में cannot be dropped. Likewise के माध्यम से keeps its से and के आधार पर its पर."
   ]
  },
  "dialogue": {
   "title": "दफ़्तर में अनुमति के लिए",
   "lines": [
    [
     "A",
     "मुझे यहाँ काम करने की अनुमति चाहिए।",
     "mujhe yahā̃ kām karne kī anumati cāhie. — I need permission to work here."
    ],
    [
     "B",
     "आपको निम्नलिखित वस्तुओं की आवश्यकता है: पासपोर्ट और एक फ़ोटो।",
     "āpko nimnlikhit vastuõ kī āvaśyaktā hai: pāsporṭ aur ek foṭo. — You will require the following items: a passport and a photo."
    ],
    [
     "A",
     "इस प्रक्रिया में कितना समय लगेगा?",
     "is prakriyā mẽ kitnā samay lagegā? — How long will this process take?"
    ],
    [
     "B",
     "निर्णय होने पर आपको बता दूँगा।",
     "nirṇay hone par āpko batā dū̃gā. — I’ll let you know when it has been decided."
    ],
    [
     "A",
     "क्या मैं इंटरनेट के माध्यम से आवेदन कर सकता हूँ?",
     "kyā maĩ iṇṭarneṭ ke mādhyam se āvedan kar saktā hū̃? — Can I apply through the internet?"
    ],
    [
     "B",
     "हाँ। लेकिन आपको नियमों का पालन करना होगा।",
     "hā̃. lekin āpko niyamõ kā pālan karnā hogā. — Yes. But you will have to comply with the rules."
    ],
    [
     "A",
     "और अगर मुझे अनुमति नहीं मिली?",
     "aur agar mujhe anumati nahī̃ milī? — And if I don’t get permission?"
    ],
    [
     "B",
     "निर्णय के आधार पर आप फिर से कोशिश कर सकते हैं।",
     "nirṇay ke ādhār par āp phir se kośiś kar sakte haĩ. — Depending on the decision, you may try again."
    ]
   ],
   "qs": [
    {
     "q": "What two items does the applicant need?",
     "a": [
      "a passport and a photo",
      "passport and photo"
     ]
    },
    {
     "q": "When will the official inform the applicant?",
     "a": [
      "when the decision has been made",
      "once it is decided"
     ]
    },
    {
     "q": "What must the applicant do when applying online?",
     "a": [
      "comply with the rules",
      "follow the rules"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "वक़्त, समय, टाइम: the layers of Hindi vocabulary",
  "goal": "Recognise and choose between Perso-Arabic, Sanskrit-derived and English-derived words for the same idea, and hear the social signal each one sends.",
  "can": [
   "Pair everyday Perso-Arabic words with their Sanskrit counterparts: वक़्त / समय, इंतज़ार / प्रतीक्षा, ज़रूरी / आवश्यक",
   "Match the possessive and verb agreement to the gender of the word you pick (आपका इंतज़ार, आपकी प्रतीक्षा)",
   "Place English loanwords such as टीवी, स्कूल, सुपरमार्केट where spoken Hindi uses them"
  ],
  "words": [
   [
    "वक़्त",
    "time (Perso-Arabic)",
    "n",
    "vaqt"
   ],
   [
    "समय",
    "time (Sanskrit)",
    "n",
    "samay"
   ],
   [
    "दुनिया",
    "world (Perso-Arabic)",
    "n",
    "duniyā"
   ],
   [
    "विश्व",
    "world (Sanskrit)",
    "n",
    "viśva"
   ],
   [
    "ज़रूरी",
    "necessary (Perso-Arabic)",
    "adj",
    "zarūrī"
   ],
   [
    "आवश्यक",
    "necessary (Sanskrit)",
    "adj",
    "āvaśyak"
   ],
   [
    "इंतज़ार",
    "waiting (Perso-Arabic, masculine)",
    "n",
    "intazār"
   ],
   [
    "प्रतीक्षा",
    "waiting (Sanskrit, feminine)",
    "n",
    "pratīkṣā"
   ],
   [
    "मित्र",
    "friend (Sanskrit)",
    "n",
    "mitra"
   ],
   [
    "पुस्तक",
    "book (Sanskrit)",
    "n",
    "pustak"
   ],
   [
    "शुक्रिया",
    "thanks (Perso-Arabic)",
    "n",
    "śukriyā"
   ],
   [
    "ज़िंदगी",
    "life (Perso-Arabic)",
    "n",
    "zindagī"
   ],
   [
    "जीवन",
    "life (Sanskrit)",
    "n",
    "jīvan"
   ],
   [
    "समाचार",
    "news (Sanskrit)",
    "n",
    "samācār"
   ]
  ],
  "grammar": {
   "title": "Three layers of vocabulary: वक़्त / समय, इंतज़ार / प्रतीक्षा, टीवी",
   "summary": "Hindi often has two or three words for one thing, each from a different history: वक़्त उड़ता है and समय हो गया है both talk about time.",
   "body": [
    "Modern Hindi draws its vocabulary from three historical layers. Words inherited or borrowed from Sanskrit (**समय**, **विश्व**, **आवश्यक**, **प्रतीक्षा**, **मित्र**, **पुस्तक**, **जीवन**, **समाचार**) sit beside words that entered through Persian and Arabic (**वक़्त**, **दुनिया**, **ज़रूरी**, **इंतज़ार**, **शुक्रिया**, **ज़िंदगी**) and, more recently, English (टीवी, स्कूल, कॉलेज, सुपरमार्केट, टिकट). The attested corpus has both “वक़्त उड़ता है” (time flies) and “समय हो गया है” (it’s time): the same idea, two layers.",
    "Perso-Arabic words are typically marked in writing by the dot (nuqta) under a letter: क़ in वक़्त, ज़ in ज़रूरी and इंतज़ार, फ़ in फ़ैसला. In practice the dot is often omitted (वक्त, जरूरी), and both spellings occur in the corpus: “मेरे पास काफी वक़्त नहीं है” and “मेरे पास सोने के लिये वक्त नहीं है”. Sanskrit words, by contrast, show conjunct consonants such as क्ष (प्रतीक्षा), श्व (विश्व) and the sibilant श (आवश्यक).",
    "The two layers are not always interchangeable in grammar, because gender follows the word, not the meaning. **इंतज़ार** is masculine: “मैं आपका इंतज़ार कर रहा था” (I was waiting for you), “सभी ने इंतज़ार किया” (everyone waited). **प्रतीक्षा** is feminine: “मैं टैक्सी की प्रतीक्षा कर रहा था” (I was waiting for a taxi), “टॉम बाहर प्रतीक्षा कर रहा है” (Tom is waiting outside). So “waiting for you” must be आपका इंतज़ार but आपकी प्रतीक्षा.",
    "Register signals follow the layers. Sanskrit words sound formal, written or official: “अंतर्राष्ट्रीय व्यापार मज़बूत अर्थव्यवस्था के लिए आवश्यक है” (international trade is vital for healthy economies), “यह मेरा मित्र है” (this is my friend), “मैंने उनको एक व्याकरण की पुस्तक दी” (I gave him a grammar book). Perso-Arabic words sound conversational and warm: “क़ानूनों का पालन करना बहुत ज़रूरी है” (it is very important to keep the law), “कल रात के लिये शुक्रिया” (thanks for last night), “बड़ी दुनिया है” (it’s a big world). Many speakers mix freely within a sentence, as that last example mixes Sanskrit पालन with Perso-Arabic क़ानून and ज़रूरी.",
    "English loans fill the modern, urban slot and take Hindi grammar unchanged: “अब वे अक्सर टीवी देखते हैं” (now they often watch TV), “स्कूल जाने का समय हो गया है” (it’s time to go to school), “यहां एक हरा मैदान था; अब एक सुपरमार्केट है”. A fluent speaker chooses the layer to fit the listener: समाचार on a news bulletin, ख़बर on the phone to a friend; धन्यवाद in a speech, शुक्रिया across a dinner table."
   ],
   "ex": [
    [
     "वक़्त उड़ता है।",
     "vaqt uṛtā hai. — Time flies."
    ],
    [
     "समय हो गया है।",
     "samay ho gayā hai. — It’s time."
    ],
    [
     "मैं आपका इंतज़ार कर रहा था।",
     "maĩ āpkā intazār kar rahā thā. — I was waiting for you."
    ],
    [
     "टॉम बाहर प्रतीक्षा कर रहा है।",
     "ṭom bāhar pratīkṣā kar rahā hai. — Tom is waiting outside."
    ],
    [
     "क़ानूनों का पालन करना बहुत ज़रूरी है।",
     "qānūnõ kā pālan karnā bahut zarūrī hai. — It is very important to keep the law."
    ],
    [
     "अंतर्राष्ट्रीय व्यापार मज़बूत अर्थव्यवस्था के लिए आवश्यक है।",
     "antarrāṣṭrīya vyāpār mazbūt arthvyavasthā ke lie āvaśyak hai. — International trade is vital for healthy economies."
    ]
   ],
   "drills": [
    [
     "Say “Time flies” in Hindi using the Perso-Arabic word for time.",
     [
      "वक़्त उड़ता है।"
     ]
    ],
    [
     "Say “It’s time” in Hindi using the Sanskrit word for time.",
     [
      "समय हो गया है।"
     ]
    ],
    [
     "Say in Hindi (male speaker, to आप), with the Perso-Arabic word for waiting: I was waiting for you.",
     [
      "मैं आपका इंतज़ार कर रहा था।"
     ]
    ],
    [
     "Say in Hindi with the Sanskrit word for waiting: Tom is waiting outside.",
     [
      "टॉम बाहर प्रतीक्षा कर रहा है।"
     ]
    ],
    [
     "Say “Thanks for last night” in Hindi using the Perso-Arabic word for thanks.",
     [
      "कल रात के लिये शुक्रिया।"
     ]
    ],
    [
     "Say “This is my friend” in Hindi using the Sanskrit word for friend.",
     [
      "यह मेरा मित्र है।"
     ]
    ]
   ],
   "mistake": [
    "मैं आपका प्रतीक्षा कर रहा था।",
    "मैं आपकी प्रतीक्षा कर रहा था।",
    "Gender belongs to the word, not the idea: इंतज़ार is masculine (आपका इंतज़ार) but its Sanskrit twin प्रतीक्षा is feminine, so the possessive must be आपकी."
   ]
  },
  "dialogue": {
   "title": "क्या समय हुआ है?",
   "lines": [
    [
     "A",
     "माफ़ कीजिए, क्या समय हुआ है?",
     "māf kījie, kyā samay huā hai? — Excuse me, what time is it?"
    ],
    [
     "B",
     "साढ़े दस। मैं आपका इंतज़ार कर रहा था।",
     "sāṛhe das. maĩ āpkā intazār kar rahā thā. — Half past ten. I was waiting for you."
    ],
    [
     "A",
     "बहुत धन्यवाद। वक़्त उड़ता है!",
     "bahut dhanyavād. vaqt uṛtā hai! — Thank you very much. Time flies!"
    ],
    [
     "B",
     "हाँ, दुनिया बदल गई है। पहले लोग किताब पढ़ते थे, अब सब टीवी देखते हैं।",
     "hā̃, duniyā badal gaī hai. pahle log kitāb paṛhte the, ab sab ṭīvī dekhte haĩ. — Yes, the world has changed. People used to read books; now everyone watches TV."
    ],
    [
     "A",
     "यह मेरा मित्र टॉम है। वह बाहर प्रतीक्षा कर रहा है।",
     "yah merā mitra ṭom hai. vah bāhar pratīkṣā kar rahā hai. — This is my friend Tom. He is waiting outside."
    ],
    [
     "B",
     "अच्छा! तो चलिए, स्कूल जाने का समय हो गया है।",
     "acchā! to calie, skūl jāne kā samay ho gayā hai. — I see! Then let’s go, it’s time to go to school."
    ],
    [
     "A",
     "कल रात के लिये शुक्रिया।",
     "kal rāt ke liye śukriyā. — Thanks for last night."
    ],
    [
     "B",
     "कोई बात नहीं।",
     "koī bāt nahī̃. — Not at all."
    ]
   ],
   "qs": [
    {
     "q": "Which two words for “time” occur in the dialogue?",
     "a": [
      "समय and वक़्त",
      "samay and vaqt"
     ]
    },
    {
     "q": "Where is Tom, and which word describes his waiting?",
     "a": [
      "outside; प्रतीक्षा",
      "waiting outside, pratīkṣā"
     ]
    },
    {
     "q": "Which two ways of saying thanks are used?",
     "a": [
      "धन्यवाद and शुक्रिया",
      "dhanyavād and śukriyā"
     ]
    }
   ]
  }
 }
]);
