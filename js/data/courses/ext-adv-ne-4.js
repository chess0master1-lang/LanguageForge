import { advBlock } from './_adv.js';

// Nepali B1–C2 depth block: 10 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_NE_4 = advBlock('ne', 40, [
 {
  "level": "A1",
  "title": "रातो घर, सानो सहर: describing things",
  "goal": "Describe people, places and things by colour, size and quality, with the adjective before a noun or before छ.",
  "can": [
   "Put an adjective before its noun: एउटा सानो सहर, सुन्दर भाषा",
   "Say what something is like with adjective + छ / छन्: घर रातो छ।, यी फूलहरू सुन्दर छन्।",
   "State a general fact with हुन्छ: केरा पहेंलो हुन्छ।"
  ],
  "words": [
   [
    "रातो",
    "red",
    "adj",
    "rāto"
   ],
   [
    "सेतो",
    "white",
    "adj",
    "seto"
   ],
   [
    "कालो",
    "black",
    "adj",
    "kālo"
   ],
   [
    "हरियो",
    "green",
    "adj",
    "hariyo"
   ],
   [
    "पहेंलो",
    "yellow",
    "adj",
    "pahẽlo"
   ],
   [
    "ठूलो",
    "big, large",
    "adj",
    "ṭhūlo"
   ],
   [
    "सानो",
    "small, little",
    "adj",
    "sāno"
   ],
   [
    "सुन्दर",
    "beautiful, pretty",
    "adj",
    "sundar"
   ],
   [
    "भारी",
    "heavy",
    "adj",
    "bhārī"
   ],
   [
    "लामो",
    "long",
    "adj",
    "lāmo"
   ],
   [
    "छोटो",
    "short",
    "adj",
    "choṭo"
   ],
   [
    "पुरानो",
    "old (of things)",
    "adj",
    "purāno"
   ],
   [
    "चिसो",
    "cold",
    "adj",
    "ciso"
   ],
   [
    "सफा",
    "clean",
    "adj",
    "saphā"
   ]
  ],
  "grammar": {
   "title": "Adjectives: before the noun, or before छ",
   "summary": "An adjective comes before its noun or before छ: घर रातो छ। (ghar rāto cha — The house is red.)",
   "body": [
    "Nepali puts the describing word (the adjective) before the noun, as English does: **सानो सहर** (a small town) in **म एउटा सानो सहरमा बस्थे।** (I lived in a small town.) and **ठूलो नयाँ भवन** in **त्यो ठूलो नयाँ भवन के हो?** (What is that big new building?)",
    "To say what something is like, put the adjective before **छ**, which always ends the sentence: **घर रातो छ।** (The house is red.), **यो टिभी भारी छ।** (This TV is heavy.). With a plural subject the verb is **छन्**: **यी फूलहरू सुन्दर छन्।** (These flowers are pretty.)",
    "For something that is true in general rather than just now, the attested sentences use **हुन्छ**: **केरा पहेंलो हुन्छ।** (Bananas are yellow.) and **ब्वाँसाको पुच्छर लामो हुन्छ।** (Wolves have long tails.) A sentence about today keeps **छ**: **विशेषगरी आज बिहान चिसो छ।** (It is especially cold this morning.)",
    "Make an adjective stronger with **धेरै**, **एकदमै** or **साँच्चै** in front of it: **यो कक्षा कोठा धेरै ठूलो छ।** (This classroom is very large.), **त्यो घर साँच्चै सानो छ।** (That house is really small.)"
   ],
   "ex": [
    [
     "घर रातो छ।",
     "ghar rāto cha — The house is red."
    ],
    [
     "यो टिभी भारी छ।",
     "yo ṭibhī bhārī cha — This TV is heavy."
    ],
    [
     "यी फूलहरू सुन्दर छन्।",
     "yī phūlharū sundar chan — These flowers are pretty."
    ],
    [
     "म एउटा सानो सहरमा बस्थे।",
     "ma euṭā sāno saharmā basthe — I lived in a small town."
    ],
    [
     "केरा पहेंलो हुन्छ।",
     "kerā pahẽlo huncha — Bananas are yellow."
    ],
    [
     "यो कक्षा कोठा धेरै ठूलो छ।",
     "yo kakṣā koṭhā dherai ṭhūlo cha — This classroom is very large."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: The house is red.",
     [
      "घर रातो छ।"
     ]
    ],
    [
     "Say in Nepali: This TV is heavy.",
     [
      "यो टिभी भारी छ।"
     ]
    ],
    [
     "Say in Nepali, as a general fact: Bananas are yellow.",
     [
      "केरा पहेंलो हुन्छ।"
     ]
    ],
    [
     "Say in Nepali: These flowers are pretty.",
     [
      "यी फूलहरू सुन्दर छन्।"
     ]
    ],
    [
     "Say in Nepali: Life is short.",
     [
      "जिवन छोटो छ।"
     ]
    ],
    [
     "Say in Nepali: That house is really small.",
     [
      "त्यो घर साँच्चै सानो छ।"
     ]
    ]
   ],
   "mistake": [
    "घर छ रातो।",
    "घर रातो छ।",
    "The adjective comes before छ; the verb ends the sentence (Nepali is SOV)."
   ]
  },
  "dialogue": {
   "title": "नयाँ सहरमा — In a new town",
   "lines": [
    [
     "A",
     "त्यो ठूलो नयाँ भवन के हो?",
     "tyo ṭhūlo nayā̃ bhavan ke ho? — What is that big new building?"
    ],
    [
     "B",
     "त्यो विद्यालय हो।",
     "tyo vidyālay ho — That is a school."
    ],
    [
     "A",
     "यी फूलहरू सुन्दर छन्।",
     "yī phūlharū sundar chan — These flowers are pretty."
    ],
    [
     "B",
     "हो, त्यो गुलाब एकदमै सुन्दर छ।",
     "ho, tyo gulāb ekdamai sundar cha — Yes, that rose is very beautiful."
    ],
    [
     "A",
     "तपाईंको घर कहाँ छ?",
     "tapāīṃko ghar kahā̃ cha? — Where is your house?"
    ],
    [
     "B",
     "हरियो छानो भएको घर मेरो हो।",
     "hariyo chāno bhaeko ghar mero ho — The house with the green roof is mine."
    ],
    [
     "A",
     "घर सुन्दर छ!",
     "ghar sundar cha! — The house is beautiful!"
    ],
    [
     "B",
     "धन्यवाद! आज बिहान चिसो छ। चिया पिउनुहोस्।",
     "dhanyavād! āj bihān ciso cha. ciyā piunuhos — Thank you! It's cold this morning. Have some tea."
    ]
   ],
   "qs": [
    {
     "q": "What is the big new building?",
     "a": [
      "A school",
      "It is a school"
     ]
    },
    {
     "q": "What colour is the roof of B's house?",
     "a": [
      "Green",
      "It is green"
     ]
    }
   ]
  },
  "text": {
   "title": "मेरो सानो घर — My little house",
   "kind": "Story",
   "paras": [
    [
     "हरियो छानो भएको घर मेरो हो। त्यो घर साँच्चै सानो छ। मेरो कोठा सफा छ।",
     "hariyo chāno bhaeko ghar mero ho. tyo ghar sā̃ccai sāno cha. mero koṭhā saphā cha — The house with the green roof is mine. That house is really small. My room is clean."
    ],
    [
     "मेरी आमा सुन्दर हुनुहुन्छ। मसँग एउटा सानो कुकुर छ। कुकुर कालो छ।",
     "merī āmā sundar hunuhuncha. masãga euṭā sāno kukur cha. kukur kālo cha — My mother is beautiful. I have a small dog. The dog is black."
    ],
    [
     "विशेषगरी आज बिहान चिसो छ। म मेरो कफी कालो पिउछु। जिवन छोटो छ।",
     "viśeṣgarī āj bihān ciso cha. ma mero kaphī kālo piuchu. jivan choṭo cha — It is especially cold this morning. I drink my coffee black. Life is short."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the roof?",
     "a": [
      "Green",
      "It is green"
     ]
    },
    {
     "q": "What is the dog like?",
     "a": [
      "Small and black",
      "It is small and black"
     ]
    },
    {
     "q": "How does the writer drink coffee?",
     "a": [
      "Black",
      "Without milk"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home and one thing you own in 5–6 short sentences: say what colour, size and quality things are.",
   "sub": "Puts adjectives before nouns (सानो कुकुर) and before छ (कोठा सफा छ), and uses धेरै or साँच्चै to make an adjective stronger.",
   "use": [
    "सानो",
    "सफा",
    "कालो"
   ],
   "model": [
    "मेरो घर सानो छ। हरियो छानो भएको घर मेरो हो। मेरो कोठा सफा छ। मसँग एउटा सानो कुकुर छ। कुकुर कालो छ। मेरो कार पुरानो छ, तर धेरै सफा छ।",
    "Every adjective sits before छ or before its noun, and धेरै strengthens सफा in the last sentence."
   ]
  }
 },
 {
  "level": "A2",
  "title": "फोन गर्नु: calls, messages and letters",
  "goal": "Phone someone, leave and pass on messages, and say who is writing what to whom.",
  "can": [
   "Say whom you call with -लाई + फोन गर्नु: म तिमीलाई तुरुन्तै फोन गर्छु।",
   "Leave and pass on messages: उनले सन्देश छोडिन्।, तपाईंलाई एउटा सन्देश छ।",
   "Say what someone is writing with लेख्दैछ: टमले पत्र लेख्दैछ।"
  ],
  "words": [
   [
    "फोन",
    "phone; phone call",
    "n",
    "phon"
   ],
   [
    "फोन गर्नु",
    "to phone, to call",
    "v",
    "phon garnu"
   ],
   [
    "सन्देश",
    "message",
    "n",
    "sandeś"
   ],
   [
    "चिठी",
    "letter (everyday word)",
    "n",
    "ciṭhī"
   ],
   [
    "पत्र",
    "letter (formal word)",
    "n",
    "patra"
   ],
   [
    "जवाफ",
    "answer, reply",
    "n",
    "jawāph"
   ],
   [
    "नम्बर",
    "(phone) number",
    "n",
    "nambar"
   ],
   [
    "तुरुन्तै",
    "right away, immediately",
    "adv",
    "turuntai"
   ],
   [
    "लेख्न",
    "to write (-न form of लेख्नु)",
    "v",
    "lekhna"
   ],
   [
    "लेख्दैछ",
    "is writing",
    "v",
    "lekhdaicha"
   ],
   [
    "उठाउनुहोस्",
    "pick up, answer (polite command)",
    "v",
    "uṭhāunuhos"
   ],
   [
    "छोडिन्",
    "(she) left (a message)",
    "v",
    "choḍin"
   ],
   [
    "अनुवाद",
    "translation",
    "n",
    "anuvād"
   ]
  ],
  "grammar": {
   "title": "Phoning and writing to someone: -लाई with फोन गर्नु and लेख्नु",
   "summary": "The person you call takes -लाई: म तिमीलाई तुरुन्तै फोन गर्छु। (ma timīlāī turuntai phon garchu — I'll call you right back.)",
   "body": [
    "To phone someone, Nepali uses the noun **फोन** with **गर्नु** (to do), and the person called takes **-लाई**: **म तिमीलाई तुरुन्तै फोन गर्छु।** (I'll call you right back.) and **तिमीले मलाई किन फोन गरेको?** (Why did you call me?)",
    "In the past the caller takes **-ले**, as with every transitive verb: **टमले माफी माग्न फोन गरे।** (Tom called to apologize.) Here **माग्न** gives the purpose of the call.",
    "Messages: **उनले सन्देश छोडिन्।** (She left a message.) To say someone has a message, use **-लाई … छ**: **तपाईंलाई एउटा सन्देश छ।** (You have a message.) Not having a number uses **मसँग … छैन**: **मसँग तिम्रो नम्बर छैन।** (I don't have your number.)",
    "Writing: **लेख्दैछ** means 'is writing', with the writer in **-ले**: **टमले पत्र लेख्दैछ।** and **टमले चिठी लेख्दैछ।** both mean 'Tom is writing a letter'; **पत्र** is the more formal word. A polite phone instruction uses **-नुहोस्**: **फोन उठाउनुहोस्।** (Answer the phone.)"
   ],
   "ex": [
    [
     "म तिमीलाई तुरुन्तै फोन गर्छु।",
     "ma timīlāī turuntai phon garchu — I'll call you right back."
    ],
    [
     "तिमीले मलाई किन फोन गरेको?",
     "timīle malāī kina phon gareko? — Why did you call me?"
    ],
    [
     "उनले सन्देश छोडिन्।",
     "unle sandeś choḍin — She left a message."
    ],
    [
     "तपाईंलाई एउटा सन्देश छ।",
     "tapāīṃlāī euṭā sandeś cha — You have a message."
    ],
    [
     "टमले पत्र लेख्दैछ।",
     "ṭamle patra lekhdaicha — Tom is writing a letter."
    ],
    [
     "मसँग तिम्रो नम्बर छैन।",
     "masãga timro nambar chaina — I don't have your number."
    ]
   ],
   "drills": [
    [
     "Tell a friend in Nepali: I'll call you right back.",
     [
      "म तिमीलाई तुरुन्तै फोन गर्छु।"
     ]
    ],
    [
     "Say in Nepali: She left a message.",
     [
      "उनले सन्देश छोडिन्।"
     ]
    ],
    [
     "Tell someone politely in Nepali: You have a message.",
     [
      "तपाईंलाई एउटा सन्देश छ।"
     ]
    ],
    [
     "Tell a friend in Nepali: I don't have your number.",
     [
      "मसँग तिम्रो नम्बर छैन।"
     ]
    ],
    [
     "Say politely in Nepali: Answer the phone.",
     [
      "फोन उठाउनुहोस्।"
     ]
    ],
    [
     "Say in Nepali, using चिठी: Tom is writing a letter.",
     [
      "टमले चिठी लेख्दैछ।"
     ]
    ]
   ],
   "mistake": [
    "म तिमी फोन गर्छु।",
    "म तिमीलाई तुरुन्तै फोन गर्छु।",
    "The person you phone takes -लाई: तिमीलाई, मलाई, तपाईंलाई."
   ]
  },
  "dialogue": {
   "title": "फोनमा — On the phone",
   "lines": [
    [
     "A",
     "तिमीले मलाई किन फोन गरेको?",
     "timīle malāī kina phon gareko? — Why did you call me?"
    ],
    [
     "B",
     "मेरीले सन्देश छोडिन्।",
     "merīle sandeś choḍin — Mary left a message."
    ],
    [
     "A",
     "मसँग उनको नम्बर छैन।",
     "masãga unko nambar chaina — I don't have her number."
    ],
    [
     "B",
     "म तिमीलाई उनको नम्बर पठाउन सक्छु।",
     "ma timīlāī unko nambar paṭhāuna sakchu — I can send you her number."
    ],
    [
     "A",
     "धन्यवाद! टम कहाँ छ?",
     "dhanyavād! ṭam kahā̃ cha? — Thanks! Where is Tom?"
    ],
    [
     "B",
     "टमले चिठी लेख्दैछ।",
     "ṭamle ciṭhī lekhdaicha — Tom is writing a letter."
    ],
    [
     "A",
     "ठिक छ। म तिमीलाई तुरुन्तै फोन गर्छु।",
     "ṭhik cha. ma timīlāī turuntai phon garchu — OK. I'll call you right back."
    ]
   ],
   "qs": [
    {
     "q": "Who left a message?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "What is Tom doing?",
     "a": [
      "Writing a letter",
      "He is writing a letter"
     ]
    }
   ]
  },
  "text": {
   "title": "एउटा पत्र — A letter",
   "kind": "Letter",
   "paras": [
    [
     "प्रिय टम, धेरै धेरै धन्यवाद। मैले तिमीलाई तीनवटा पत्र लेखेको छु ।",
     "priya ṭam, dherai dherai dhanyavād. maile timīlāī tīnvaṭā patra lekheko chu — Dear Tom, thank you so much. I wrote you three letters."
    ],
    [
     "तिमीले जवाफ किन नदिएको ? मसँग तिम्रो नयाँ नम्बर छैन।",
     "timīle javāph kina nadieko? masãga timro nayā̃ nambar chaina — Why didn't you answer? I don't have your new number."
    ],
    [
     "म भोलि बिदामा छु। मलाई फोन गर। तिम्रो साथी, मेरी।",
     "ma bholi bidāmā chu. malāī phon gara. timro sāthī, merī — I'm off tomorrow. Call me. Your friend, Mary."
    ]
   ],
   "qs": [
    {
     "q": "How many letters has Mary written to Tom?",
     "a": [
      "Three",
      "Three letters"
     ]
    },
    {
     "q": "What does Mary not have?",
     "a": [
      "Tom's new number",
      "His new number"
     ]
    },
    {
     "q": "What does Mary ask Tom to do?",
     "a": [
      "Call her",
      "Phone her"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (6–8 sentences) to a friend who has not answered your calls: say that you called, ask why they did not answer, and say when you are free.",
   "sub": "Uses -लाई with फोन गर्नु, asks why with किन, and mentions the number or a time.",
   "use": [
    "फोन",
    "जवाफ",
    "नम्बर"
   ],
   "model": [
    "मैले तिमीलाई हिजो तीन पटक फोन गरें। तिमीले जवाफ किन नदिएको? के तिमी बिरामी छौ? मसँग तिम्रो पुरानो नम्बर मात्र छ। म भोलि बिदामा छु, र दुई बजेपछि घरमा हुन्छु। मलाई फोन गर। हामी सँगै चिया खान सक्छौं। तिम्रो साथी, मेरी।",
    "The caller is marked with -ले and the friend with -लाई; the message gives a time and ends with a clear request and a friendly offer."
   ]
  }
 },
 {
  "level": "B1",
  "title": "राम्रो हुन्छ, हुँदैन: giving advice",
  "goal": "Give and take advice, warn someone what they must not do, and say what is not necessary.",
  "can": [
   "Advise with -नु राम्रो हुन्छ: तपाईं केही दिन ओछ्यानमै बस्नु राम्रो हुन्छ।",
   "Warn with -नु हुँदैन: तिमीले आफ्नो स्कूलका किताबहरू बिर्सनु हुँदैन।",
   "Say something is not necessary with -नु पर्दैन: तपाईंले यी प्रश्नहरूको जवाफ दिनु पर्दैन।"
  ],
  "words": [
   [
    "सल्लाह",
    "advice",
    "n",
    "sallāha"
   ],
   [
    "ओछ्यान",
    "bed",
    "n",
    "ochyān"
   ],
   [
    "चुरोट",
    "cigarette",
    "n",
    "curoṭ"
   ],
   [
    "बिर्सनु",
    "to forget",
    "v",
    "birsanu"
   ],
   [
    "बेस",
    "better, best",
    "adj",
    "bes"
   ],
   [
    "व्यायाम",
    "exercise",
    "n",
    "vyāyām"
   ],
   [
    "आराम",
    "rest",
    "n",
    "ārām"
   ],
   [
    "डाक्टर",
    "doctor",
    "n",
    "ḍākṭar"
   ],
   [
    "रक्सी",
    "alcohol, liquor",
    "n",
    "raksī"
   ],
   [
    "प्रश्न",
    "question",
    "n",
    "praśna"
   ],
   [
    "चुप",
    "quiet, silent",
    "adj",
    "cup"
   ],
   [
    "भर",
    "reliance, dependence",
    "n",
    "bhar"
   ],
   [
    "नजानु",
    "not to go",
    "v",
    "najānu"
   ],
   [
    "नपिउनु",
    "not to drink / smoke",
    "v",
    "napiunu"
   ]
  ],
  "grammar": {
   "title": "Advice and warnings: -नु राम्रो हुन्छ, -नु हुँदैन, -नु पर्दैन",
   "summary": "Add राम्रो हुन्छ to the -नु form to advise: तपाईं चुप लागेर बस्नु राम्रो हुन्छ। (tapāīṃ cup lāgera basnu rāmro huncha — You'd better stay quiet.)",
   "body": [
    "The dictionary form of a verb ends in **-नु** (बस्नु, गर्नु). Followed by **राम्रो हुन्छ** ('is good') it gives advice, like English 'you'd better': **तपाईं केही दिन ओछ्यानमै बस्नु राम्रो हुन्छ।** (You'd better stay in bed for a few days.)",
    "To advise against something, put **न-** on the verb: **नजानु**, **नपिउनु**. **हामी अब नजानु राम्रो हुन्छ।** (We'd better not go now.) and **ड्युटीमा हुँदा चुरोट नपिउनु राम्रो हुन्छ ।** (You had better not smoke while on duty.) **बेस हुन्छ** works the same way: **तिमी आज नजानु नै बेस हुन्छ।** (You'd better not leave today.)",
    "A firm warning, 'must not', is **-नु हुँदैन** ('it will not do'): **तिमीले आफ्नो स्कूलका किताबहरू बिर्सनु हुँदैन।** (You must not forget your schoolbooks.) and **टममा धेरै भर पर्नु हुँदैन।** (Don't depend on Tom too much.)",
    "'No need to' is **-नु पर्दैन**, the negative of the **पर्छ** you already know: **तपाईंले यी प्रश्नहरूको जवाफ दिनु पर्दैन।** (You don't have to answer these questions.) and **टमले अब पर्खनु पर्दैन।** (Tom doesn't need to wait any longer.)"
   ],
   "ex": [
    [
     "तपाईं केही दिन ओछ्यानमै बस्नु राम्रो हुन्छ।",
     "tapāīṃ kehī din ochyānmai basnu rāmro huncha — You'd better stay in bed for a few days."
    ],
    [
     "हामी अब नजानु राम्रो हुन्छ।",
     "hāmī ab najānu rāmro huncha — We'd better not go now."
    ],
    [
     "ड्युटीमा हुँदा चुरोट नपिउनु राम्रो हुन्छ ।",
     "ḍyuṭīmā hũdā curoṭ napiunu rāmro huncha — You had better not smoke while on duty."
    ],
    [
     "तिमीले आफ्नो स्कूलका किताबहरू बिर्सनु हुँदैन।",
     "timīle āphno skūlkā kitābharū birsanu hũdaina — You must not forget your schoolbooks."
    ],
    [
     "तपाईंले यी प्रश्नहरूको जवाफ दिनु पर्दैन।",
     "tapāīṃle yī praśnaharūko javāph dinu pardaina — You don't have to answer these questions."
    ],
    [
     "टममा धेरै भर पर्नु हुँदैन।",
     "ṭammā dherai bhar parnu hũdaina — Don't depend on Tom too much."
    ]
   ],
   "drills": [
    [
     "Advise someone politely in Nepali: You'd better stay quiet.",
     [
      "तपाईं चुप लागेर बस्नु राम्रो हुन्छ।"
     ]
    ],
    [
     "Say in Nepali: We'd better get ready.",
     [
      "हामी तयार हुनु राम्रो हुन्छ।"
     ]
    ],
    [
     "Say in Nepali: We'd better not go now.",
     [
      "हामी अब नजानु राम्रो हुन्छ।"
     ]
    ],
    [
     "Warn a friend in Nepali: You must not forget your schoolbooks.",
     [
      "तिमीले आफ्नो स्कूलका किताबहरू बिर्सनु हुँदैन।"
     ]
    ],
    [
     "Say in Nepali: Tom doesn't need to wait any longer.",
     [
      "टमले अब पर्खनु पर्दैन।"
     ]
    ],
    [
     "Advise someone politely in Nepali: You'd better do that again.",
     [
      "तपाईंले त्यो फेरि गर्नु राम्रो हुन्छ।"
     ]
    ]
   ],
   "mistake": [
    "तपाईंले यी प्रश्नहरूको जवाफ दिनु हुँदैन।",
    "तपाईंले यी प्रश्नहरूको जवाफ दिनु पर्दैन।",
    "-नु हुँदैन forbids ('must not'); for 'don't have to' use -नु पर्दैन."
   ]
  },
  "dialogue": {
   "title": "डाक्टरसँग — At the doctor's",
   "lines": [
    [
     "A",
     "तपाईंलाई कस्तो छ ?",
     "tapāīṃlāī kasto cha? — How are you?"
    ],
    [
     "B",
     "मलाई ज्वरो आयो।",
     "malāī jvaro āyo — I've got a fever."
    ],
    [
     "A",
     "तपाईं केही दिन ओछ्यानमै बस्नु राम्रो हुन्छ।",
     "tapāīṃ kehī din ochyānmai basnu rāmro huncha — You'd better stay in bed for a few days."
    ],
    [
     "B",
     "के म रक्सी पिउन सक्छु?",
     "ke ma raksī piuna sakchu? — May I drink alcohol?"
    ],
    [
     "A",
     "होइन, रक्सी पिउनु हुँदैन।",
     "hoina, raksī piunu hũdaina — No, you must not drink alcohol."
    ],
    [
     "B",
     "के मैले औषधि खानु पर्छ?",
     "ke maile auṣadhi khānu parcha? — Do I have to take medicine?"
    ],
    [
     "A",
     "औषधि खानु पर्दैन। आराम गर्नुहोस्।",
     "auṣadhi khānu pardaina. ārām garnuhos — You don't need to take medicine. Rest."
    ]
   ],
   "qs": [
    {
     "q": "What does the doctor advise first?",
     "a": [
      "To stay in bed for a few days",
      "Stay in bed"
     ]
    },
    {
     "q": "May the patient drink alcohol?",
     "a": [
      "No"
     ]
    },
    {
     "q": "Does the patient need medicine?",
     "a": [
      "No",
      "No, only rest"
     ]
    }
   ]
  },
  "text": {
   "title": "ज्वरो आयो भने — If you get a fever",
   "kind": "Article",
   "paras": [
    [
     "मलाई ज्वरो आयो भने के गर्ने? तपाईं केही दिन ओछ्यानमै बस्नु राम्रो हुन्छ। धेरै पानी पिउनुहोस्।",
     "malāī jvaro āyo bhane ke garne? tapāīṃ kehī din ochyānmai basnu rāmro huncha. dherai pānī piunuhos — What should I do if I get a fever? You'd better stay in bed for a few days. Drink more water."
    ],
    [
     "हामीले सफा पानी पिउनुपर्छ। रक्सी पिउनु हुँदैन, र चुरोट नपिउनु राम्रो हुन्छ।",
     "hāmīle saphā pānī piunuparcha. raksī piunu hũdaina, ra curoṭ napiunu rāmro huncha — We should drink clean water. You must not drink alcohol, and you'd better not smoke."
    ],
    [
     "सधैं औषधि खानु पर्दैन। तर ज्वरो धेरै दिन रह्यो भने डाक्टरलाई भेट्नु राम्रो हुन्छ।",
     "sadhaiṃ auṣadhi khānu pardaina. tara jvaro dherai din rahyo bhane ḍākṭarlāī bheṭnu rāmro huncha — You don't always need to take medicine. But if the fever lasts many days, you'd better see a doctor."
    ]
   ],
   "qs": [
    {
     "q": "What should you drink?",
     "a": [
      "Clean water",
      "Lots of water"
     ]
    },
    {
     "q": "When should you see a doctor?",
     "a": [
      "If the fever lasts many days",
      "When the fever lasts a long time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is starting a new job and feels stressed. Write 80–120 words of advice: what they'd better do, what they must not do, and what they don't need to do.",
   "sub": "Uses -नु राम्रो हुन्छ for advice, -नु हुँदैन for a warning and -नु पर्दैन for something unnecessary, all with तिमी.",
   "use": [
    "बिर्सनु",
    "चुरोट"
   ],
   "model": [
    "प्रिय माया, नयाँ कामको लागि बधाई छ! सुरुमा सबैलाई गाह्रो हुन्छ, त्यसैले तिमी चिन्ता नगर। तिमी हरेक दिन बिहान सबेरै उठ्नु राम्रो हुन्छ, किनभने ढिलो भयो भने झन् गाह्रो हुन्छ। तिमीले आफ्नो काम बिर्सनु हुँदैन, त्यसैले सबै कुरा एउटा सानो कापीमा लेख्नु राम्रो हुन्छ। तिमीले सबै कुरा एक्लै गर्नु पर्दैन। तिमीले केही बुझिनौ भने साथीहरूलाई सोध। राति अबेरसम्म काम गर्नु हुँदैन। धेरै पानी पिउनु राम्रो हुन्छ, र चुरोट नपिउनु राम्रो हुन्छ। तिमीले पहिलो हप्तामा नै सबै कुरा जान्नु पर्दैन। शनिबार मलाई फोन गर, अनि काम कस्तो छ भन।",
    "The advice uses all three frames, gives a reason where it helps, and addresses the friend consistently with तिमी."
   ]
  }
 },
 {
  "level": "B2",
  "title": "हुनुपर्छ, हुन सक्छ: deduction and speculation",
  "goal": "Draw conclusions from evidence: say what must be so, what might be or might have happened, and what seems to be the case.",
  "can": [
   "Say 'must be' as a conclusion with हुनुपर्छ: त्यो रोमाञ्चक हुनुपर्छ।",
   "Say 'might (have)' with हुन सक्छ and -एको हुन सक्छ: टम बोर भएको हुन सक्छ।",
   "Say what the evidence suggests with जस्तो देखिन्छ: ऊ बिरामी थियो जस्तो देखिन्छ।"
  ],
  "words": [
   [
    "हुनुपर्छ",
    "must be (conclusion); has to be",
    "v",
    "hunuparcha"
   ],
   [
    "देखिन्छ",
    "seems, looks",
    "v",
    "dekhincha"
   ],
   [
    "जस्तो",
    "like, as if",
    "adv",
    "jasto"
   ],
   [
    "रोमाञ्चक",
    "exciting",
    "adj",
    "romāñcak"
   ],
   [
    "बोर",
    "bored",
    "adj",
    "bor"
   ],
   [
    "मजाक",
    "joke",
    "n",
    "majāk"
   ],
   [
    "सफल",
    "successful",
    "adj",
    "saphal"
   ],
   [
    "पीडादायी",
    "painful",
    "adj",
    "pīḍādāyī"
   ],
   [
    "सत्य",
    "truth",
    "n",
    "satya"
   ],
   [
    "झूट",
    "lie, untruth",
    "n",
    "jhūṭ"
   ],
   [
    "छिट्टै",
    "soon",
    "adv",
    "chiṭṭai"
   ],
   [
    "बन्द",
    "closed, switched off",
    "adj",
    "banda"
   ],
   [
    "गएको",
    "gone (participle of जानु)",
    "v",
    "gaeko"
   ]
  ],
  "grammar": {
   "title": "Deduction: हुनुपर्छ, हुन सक्छ and जस्तो देखिन्छ",
   "summary": "-एको हुनुपर्छ draws a firm conclusion: तपाईंले मजाक गरेको हुनु पर्छ! (tapāīṃle majāk gareko hunu parcha! — You must be kidding!)",
   "body": [
    "**पर्छ** states an obligation, but after **हुनु** ('to be') it can also state a conclusion you feel sure of: **त्यो रोमाञ्चक हुनुपर्छ।** (That must be exciting.) and **तपाईं टमको बारेमा धेरै चिन्तित हुनुपर्छ।** (You must be very worried about Tom.) Context decides: **टम तयार हुनुपर्छ।** is translated 'Tom has to get ready'.",
    "For a conclusion about something already done, put the **-एको** participle before **हुनु पर्छ**: **तपाईंले मजाक गरेको हुनु पर्छ!** (You must be kidding!) The same frame can also mean 'should have': **तपाईंले तिनीहरू नाचेको देख्नुभएको हुनुपर्छ।** (You should've seen them dance.)",
    "For a possibility, use **हुन सक्छ** ('can be'): **यो योजना सफल हुन सक्छ।** (This plan might work.) With **-एको** it looks back at what may have happened: **टम बोर भएको हुन सक्छ।** (Tom might be bored.) and **के तपाईंलाई थाहा छ टम कहाँ गएको हुन सक्छ?** (Do you know where Tom might've gone?)",
    "To say what the evidence suggests, put a whole clause before **जस्तो देखिन्छ** ('it looks like'): **छिट्टै पानी पर्ने जस्तो देखिन्छ।** (It is likely to rain soon.) and **ऊ बिरामी थियो जस्तो देखिन्छ।** (He seems to have been ill.)"
   ],
   "ex": [
    [
     "त्यो रोमाञ्चक हुनुपर्छ।",
     "tyo romāñcak hunuparcha — That must be exciting."
    ],
    [
     "तपाईंले मजाक गरेको हुनु पर्छ!",
     "tapāīṃle majāk gareko hunu parcha! — You must be kidding!"
    ],
    [
     "यो योजना सफल हुन सक्छ।",
     "yo yojanā saphal huna sakcha — This plan might work."
    ],
    [
     "टम बोर भएको हुन सक्छ।",
     "ṭam bor bhaeko huna sakcha — Tom might be bored."
    ],
    [
     "छिट्टै पानी पर्ने जस्तो देखिन्छ।",
     "chiṭṭai pānī parne jasto dekhincha — It is likely to rain soon."
    ],
    [
     "ऊ बिरामी थियो जस्तो देखिन्छ।",
     "ū birāmī thiyo jasto dekhincha — He seems to have been ill."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: That must be exciting.",
     [
      "त्यो रोमाञ्चक हुनुपर्छ।"
     ]
    ],
    [
     "React politely in Nepali: You must be kidding!",
     [
      "तपाईंले मजाक गरेको हुनु पर्छ!"
     ]
    ],
    [
     "Say in Nepali: This plan might work.",
     [
      "यो योजना सफल हुन सक्छ।"
     ]
    ],
    [
     "Say in Nepali: Tom might be bored.",
     [
      "टम बोर भएको हुन सक्छ।"
     ]
    ],
    [
     "Say in Nepali: It looks like it will rain soon.",
     [
      "छिट्टै पानी पर्ने जस्तो देखिन्छ।"
     ]
    ],
    [
     "Say in Nepali: The truth can be more painful than a lie.",
     [
      "सत्य झूट भन्दा धेरै पीडादायी हुन सक्छ।"
     ]
    ]
   ],
   "mistake": [
    "टम बोर भयो हुन सक्छ।",
    "टम बोर भएको हुन सक्छ।",
    "Before हुन सक्छ or हुनु पर्छ the verb takes the -एको participle, not a finite past form."
   ]
  },
  "dialogue": {
   "title": "टम कहाँ गयो? — Where did Tom go?",
   "lines": [
    [
     "A",
     "के तपाईंलाई थाहा छ टम कहाँ गएको हुन सक्छ?",
     "ke tapāīṃlāī thāhā cha ṭam kahā̃ gaeko huna sakcha? — Do you know where Tom might've gone?"
    ],
    [
     "B",
     "टम सायद साथीको घरमा गएको छ।",
     "ṭam sāyad sāthīko gharmā gaeko cha — Tom probably went to his friend's house."
    ],
    [
     "A",
     "उसको फोन बन्द छ।",
     "usko phon banda cha — His phone is switched off."
    ],
    [
     "B",
     "टम बोर भएको हुन सक्छ।",
     "ṭam bor bhaeko huna sakcha — Tom might be bored."
    ],
    [
     "A",
     "होइन, ऊ बिरामी थियो जस्तो देखिन्छ।",
     "hoina, ū birāmī thiyo jasto dekhincha — No, he seems to have been ill."
    ],
    [
     "B",
     "तपाईं टमको बारेमा धेरै चिन्तित हुनुपर्छ।",
     "tapāīṃ ṭamko bāremā dherai cintit hunuparcha — You must be very worried about Tom."
    ],
    [
     "A",
     "हो। छिट्टै पानी पर्ने जस्तो देखिन्छ।",
     "ho. chiṭṭai pānī parne jasto dekhincha — Yes. It looks like it will rain soon."
    ],
    [
     "B",
     "चिन्ता नगर्नुहोस्। म उसलाई फोन गर्छु।",
     "cintā nagarnuhos. ma uslāī phon garchu — Don't worry. I'll call him."
    ]
   ],
   "qs": [
    {
     "q": "Where does B think Tom went?",
     "a": [
      "To his friend's house",
      "To a friend's house"
     ]
    },
    {
     "q": "Why can't they reach Tom?",
     "a": [
      "His phone is switched off",
      "His phone is off"
     ]
    },
    {
     "q": "What does B offer to do?",
     "a": [
      "Call Tom",
      "Phone him"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "गर्न दिनुहोस्, सिकाउनु: letting and making",
  "goal": "Ask to be allowed to do something, say who did or did not let whom, and use causative verbs such as सिकाउनु and गराउनु.",
  "can": [
   "Ask permission with -न दिनुहोस्: मलाई सोमबार सम्म सोच्न दिनुहोस्।",
   "Complain that someone did not let you, with -न दिएनौ / दिनुभएन: तपाईंले मलाई पूरा गर्न दिनुभएन।",
   "Use causative verbs: म टमलाई फ्रेन्च सिकाउँछु।, म तिमीलाई उनीसँग परिचय गराउनेछु।"
  ],
  "words": [
   [
    "दिनुहोस्",
    "give; let (polite command)",
    "v",
    "dinuhos"
   ],
   [
    "सोच्न",
    "to think (-न form of सोच्नु)",
    "v",
    "socna"
   ],
   [
    "समाप्त",
    "finished, ended",
    "adj",
    "samāpta"
   ],
   [
    "पूरा",
    "complete, whole",
    "adj",
    "pūrā"
   ],
   [
    "सिकाउँछु",
    "I teach",
    "v",
    "sikāũchu"
   ],
   [
    "खोजेको",
    "tried, meant (to)",
    "v",
    "khojeko"
   ],
   [
    "सिकाउनुहोस्",
    "please teach (polite command)",
    "v",
    "sikāunuhos"
   ],
   [
    "गराउन",
    "to make (someone) do (-न form of गराउनु)",
    "v",
    "garāuna"
   ],
   [
    "गराउनेछु",
    "I will make / arrange (causative of गर्नु)",
    "v",
    "garāunechu"
   ],
   [
    "परिचय",
    "introduction, acquaintance",
    "n",
    "paricaya"
   ],
   [
    "महसुस",
    "feeling (महसुस गर्नु: to feel)",
    "n",
    "mahasus"
   ],
   [
    "ड्राइभ",
    "drive (ड्राइभ गर्नु: to drive)",
    "n",
    "ḍrāibh"
   ]
  ],
  "grammar": {
   "title": "Letting and causing: -न दिनु, सिकाउनु and गराउनु",
   "summary": "-न + दिनु means 'let': मलाई कुराहरू सम्हाल्न दिनुहोस्। (malāī kurāharū samhālna dinuhos — Let me handle things.)",
   "body": [
    "**दिनु** means 'to give'. After a verb in **-न** it means 'to let', and the person allowed takes **-लाई**: **मलाई सोमबार सम्म सोच्न दिनुहोस्।** (Let me think over until Monday.) and **मलाई कुराहरू सम्हाल्न दिनुहोस्।** (Let me handle things.)",
    "In the past the one who lets takes **-ले**, and the negative ending follows the pronoun: **तिमीले मलाई समाप्त गर्न दिएनौ।** and **तपाईंले मलाई पूरा गर्न दिनुभएन।** Both mean 'You didn't let me finish'; the second, with **तपाईं** and **-नुभएन**, is the polite one.",
    "Nepali makes 'cause someone to do' verbs with **-आउनु**: **सिक्नु** (learn) becomes **सिकाउनु** (teach). **म टमलाई फ्रेन्च सिकाउँछु।** (I teach Tom French.) and **कृपया मलाई कसरी ड्राइभ गर्ने सिकाउनुहोस्।** (Please teach me how to drive.) The learner takes **-लाई**.",
    "**गराउनु** is the causative of **गर्नु**: **म तिमीलाई उनीसँग परिचय गराउनेछु।** (I'll introduce you to her.) and **मैले उसलाई नराम्रो महसुस गराउन खोजेको होइन।** (I didn't mean to make him feel bad.) Formal prose says 'allow' with **अनुमति दिन्छ**: **… हामीलाई … अनुसन्धान गर्न अनुमति दिन्छ।** (… allows us to investigate …)"
   ],
   "ex": [
    [
     "मलाई सोमबार सम्म सोच्न दिनुहोस्।",
     "malāī sombār samma socna dinuhos — Let me think over until Monday."
    ],
    [
     "तिमीले मलाई समाप्त गर्न दिएनौ।",
     "timīle malāī samāpta garna dienau — You didn't let me finish."
    ],
    [
     "तपाईंले मलाई पूरा गर्न दिनुभएन।",
     "tapāīṃle malāī pūrā garna dinubhaena — You didn't let me finish."
    ],
    [
     "म टमलाई फ्रेन्च सिकाउँछु।",
     "ma ṭamlāī phrenc sikāũchu — I teach Tom French."
    ],
    [
     "म तिमीलाई उनीसँग परिचय गराउनेछु।",
     "ma timīlāī unīsãga paricay garāunechu — I'll introduce you to her."
    ],
    [
     "मैले उसलाई नराम्रो महसुस गराउन खोजेको होइन।",
     "maile uslāī narāmro mahasus garāuna khojeko hoina — I didn't mean to make him feel bad."
    ]
   ],
   "drills": [
    [
     "Ask politely in Nepali: Let me think over until Monday.",
     [
      "मलाई सोमबार सम्म सोच्न दिनुहोस्।"
     ]
    ],
    [
     "Say in Nepali: Let me handle things.",
     [
      "मलाई कुराहरू सम्हाल्न दिनुहोस्।"
     ]
    ],
    [
     "Complain to a friend in Nepali: You didn't let me finish.",
     [
      "तिमीले मलाई समाप्त गर्न दिएनौ।"
     ]
    ],
    [
     "Complain politely in Nepali: You didn't let me finish.",
     [
      "तपाईंले मलाई पूरा गर्न दिनुभएन।"
     ]
    ],
    [
     "Say in Nepali: I teach Tom French.",
     [
      "म टमलाई फ्रेन्च सिकाउँछु।"
     ]
    ],
    [
     "Promise a friend in Nepali: I'll introduce you to her.",
     [
      "म तिमीलाई उनीसँग परिचय गराउनेछु।"
     ]
    ]
   ],
   "mistake": [
    "म टमलाई फ्रेन्च सिक्छु।",
    "म टमलाई फ्रेन्च सिकाउँछु।",
    "सिक्नु is 'learn'; to teach someone you need the causative सिकाउनु."
   ]
  },
  "dialogue": {
   "title": "परिचय — An introduction",
   "lines": [
    [
     "A",
     "म कातोजीको परिचय दिन चाहन्छु।",
     "ma kātojīko paricay dina cāhanchu — Allow me to introduce Mr Kato to you."
    ],
    [
     "B",
     "नमस्ते। के तपाईं मलाई गितार बजाउन सिकाउन सक्नुहुन्छ?",
     "namaste. ke tapāīṃ malāī gitār bajāuna sikāuna saknuhuncha? — Hello. Can you teach me how to play the guitar?"
    ],
    [
     "C",
     "हुन्छ, तर मलाई सोमबार सम्म सोच्न दिनुहोस्।",
     "huncha, tara malāī sombār samma socna dinuhos — All right, but let me think it over until Monday."
    ],
    [
     "B",
     "ठिक छ। म टमलाई फ्रेन्च सिकाउँछु।",
     "ṭhik cha. ma ṭamlāī phrenc sikāũchu — Fine. I teach Tom French."
    ],
    [
     "C",
     "तपाईंले मलाई पूरा गर्न दिनुभएन। म पनि फ्रेन्च सिक्न चाहन्छु।",
     "tapāīṃle malāī pūrā garna dinubhaena. ma pani phrenc sikna cāhanchu — You didn't let me finish. I want to learn French too."
    ],
    [
     "B",
     "माफ गर्नुहोस्! म तपाईंलाई टमसँग परिचय गराउनेछु।",
     "māph garnuhos! ma tapāīṃlāī ṭamsãga paricay garāunechu — Sorry! I'll introduce you to Tom."
    ],
    [
     "C",
     "धेरै धेरै धन्यवाद।",
     "dherai dherai dhanyavād — Thank you so much."
    ]
   ],
   "qs": [
    {
     "q": "What does B want Mr Kato to teach?",
     "a": [
      "The guitar",
      "How to play the guitar"
     ]
    },
    {
     "q": "Until when does Mr Kato want to think?",
     "a": [
      "Until Monday",
      "Monday"
     ]
    },
    {
     "q": "Whom will B introduce Mr Kato to?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an email (100–150 words) to a teacher you know: thank them for what they have taught you, ask them to teach you something new, and ask for time to decide when to start.",
   "sub": "Thanks with सिकाउनु भएकोमा धन्यवाद, asks with सिकाउन सक्नुहुन्छ?, and asks for time with -न दिनुहोस्, keeping तपाईं throughout.",
   "use": [
    "सोच्न",
    "दिनुहोस्"
   ],
   "model": [
    "नमस्ते, शर्मा सर। तपाईंलाई कस्तो छ? मलाई धेरै कुरा सिकाउनु भएकोमा धन्यवाद। पहिले म अरूको अगाडि अंग्रेजी बोल्न डराउँथें, तर तपाईंले मलाई गल्ती गर्न दिनुभयो, र त्यसैले मैले बोल्न सिकें। अहिले म एउटा नयाँ कुरा सिक्न चाहन्छु। के तपाईं मलाई गितार बजाउन सिकाउन सक्नुहुन्छ? मैले विद्यालयको कार्यक्रममा तपाईंको गितार सुनेको थिएँ, र मलाई धेरै मन पर्‍यो। मसँग मेरो दाइको पुरानो गितार छ, त्यसैले नयाँ किन्नु पर्दैन। म हरेक दिन कम्तिमा आधा घण्टा अभ्यास गर्नेछु। कहिले सुरु गर्ने भन्ने मैले अझै निर्णय गरेको छैन, किनभने यो महिना मेरो परीक्षा छ। मलाई सोमबारसम्म सोच्न दिनुहोस्, अनि म तपाईंलाई फोन गर्नेछु। तपाईंलाई कुन दिन सजिलो हुन्छ, कृपया मलाई भन्नुहोस्। तपाईंको विद्यार्थी, अनिल",
    "The model combines a causative (सिकाउनु), letting (गल्ती गर्न दिनुभयो), a polite request to be allowed (सोच्न दिनुहोस्) and consistent तपाईं forms. The people are invented."
   ]
  }
 },
 {
  "level": "B2",
  "title": "सिक्न गाह्रो छ: talking about activities",
  "goal": "Talk about activities as things: say what is hard, easy, fun, important or necessary to do, and make an activity the subject of a sentence.",
  "can": [
   "Judge an activity with -न + adjective: फ्रान्सेली सिक्न गाह्रो छैन।",
   "Say what someone needs to do with -न आवश्यक छ: मलाई व्यायाम गर्न आवश्यक छ।",
   "Use the -नु form as a noun subject: मोडल प्लेन बनाउनु उनको एकमात्र शौक हो।"
  ],
  "words": [
   [
    "गाह्रो",
    "difficult, hard",
    "adj",
    "gāhro"
   ],
   [
    "कठिन",
    "difficult",
    "adj",
    "kaṭhin"
   ],
   [
    "सजिलो",
    "easy",
    "adj",
    "sajilo"
   ],
   [
    "रमाइलो",
    "fun, enjoyable",
    "adj",
    "ramāilo"
   ],
   [
    "महत्त्वपूर्ण",
    "important",
    "adj",
    "mahattvapūrṇa"
   ],
   [
    "आवश्यक",
    "necessary",
    "adj",
    "āvaśyak"
   ],
   [
    "असम्भव",
    "impossible",
    "adj",
    "asambhav"
   ],
   [
    "शौक",
    "hobby",
    "n",
    "śauk"
   ],
   [
    "बचत",
    "saving (बचत गर्नु: to save)",
    "n",
    "bacat"
   ],
   [
    "संस्कृति",
    "culture",
    "n",
    "sanskr̥ti"
   ],
   [
    "विदेशी",
    "foreign",
    "adj",
    "videśī"
   ],
   [
    "व्याकरण",
    "grammar",
    "n",
    "vyākaraṇ"
   ],
   [
    "एकमात्र",
    "only, sole",
    "adj",
    "ekmātra"
   ],
   [
    "अध्ययन",
    "study (अध्ययन गर्नु: to study)",
    "n",
    "adhyayan"
   ]
  ],
  "grammar": {
   "title": "Activities as subjects: -न गाह्रो छ, -न आवश्यक छ and the -नु noun",
   "summary": "Put the -न form before an adjective to judge an activity: फ्रान्सेली सिक्न गाह्रो छैन। (phrānselī sikna gāhro chaina — Learning French isn't difficult.)",
   "body": [
    "English says 'learning French' or 'it is hard to learn French'. Nepali puts the activity in the **-न** form before the adjective: **फ्रान्सेली सिक्न गाह्रो छैन।** (Learning French isn't difficult.), **यो गर्न कठिन छैन।** (It's not difficult to do.), **आजकल काम पाउन गाह्रो छ।** (Nowadays jobs are hard to come by.)",
    "With **हुन्छ** the judgement is general: **विदेशी संस्कृतिको बारेमा जान्न रमाइलो हुन्छ।** (It's fun to learn about foreign cultures.) Questions keep the same order: **किन पैसा बचत गर्न महत्त्वपूर्ण छ?** (Why is it important to save money?)",
    "**आवश्यक छ** ('is necessary') says what someone needs to do; the person takes **-लाई** or **-ले**: **मलाई व्यायाम गर्न आवश्यक छ।** (I need to exercise.) and **तिमीले अझ धेरै व्याकरण अध्ययन गर्न आवश्यक छ।** (You must study grammar more.) The negative **आवश्यक छैन** means 'need not': **तपाईंले यसलाई भोलिसम्म पूरा गर्न आवश्यक छैन।** (You don't need to finish it by tomorrow.)",
    "The dictionary **-नु** form can itself be a noun, the subject of **हो** or **छ**: **मोडल प्लेन बनाउनु उनको एकमात्र शौक हो।** (Making model planes is his only hobby.) and **अरूको मनसाय बुझ्नु यी क्षमतामध्ये महत्त्वपूर्ण छ।** (Among these abilities, understanding the intention of others is crucial.)"
   ],
   "ex": [
    [
     "फ्रान्सेली सिक्न गाह्रो छैन।",
     "phrānselī sikna gāhro chaina — Learning French isn't difficult."
    ],
    [
     "आजकल काम पाउन गाह्रो छ।",
     "ājkal kām pāuna gāhro cha — Nowadays jobs are hard to come by."
    ],
    [
     "विदेशी संस्कृतिको बारेमा जान्न रमाइलो हुन्छ।",
     "videśī sanskr̥tiko bāremā jānna ramāilo huncha — It's fun to learn about foreign cultures."
    ],
    [
     "किन पैसा बचत गर्न महत्त्वपूर्ण छ?",
     "kina paisā bacat garna mahattvapūrṇa cha? — Why is it important to save money?"
    ],
    [
     "मलाई व्यायाम गर्न आवश्यक छ।",
     "malāī vyāyām garna āvaśyak cha — I need to exercise."
    ],
    [
     "मोडल प्लेन बनाउनु उनको एकमात्र शौक हो।",
     "moḍal plen banāunu unko ekmātra śauk ho — Making model planes is his only hobby."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Learning French isn't difficult.",
     [
      "फ्रान्सेली सिक्न गाह्रो छैन।"
     ]
    ],
    [
     "Say in Nepali, using कठिन: It's not difficult to do.",
     [
      "यो गर्न कठिन छैन।"
     ]
    ],
    [
     "Ask in Nepali: Why is it important to save money?",
     [
      "किन पैसा बचत गर्न महत्त्वपूर्ण छ?"
     ]
    ],
    [
     "Say in Nepali: I need to exercise.",
     [
      "मलाई व्यायाम गर्न आवश्यक छ।"
     ]
    ],
    [
     "Say in Nepali: It is impossible to camp on the moon.",
     [
      "चन्द्रमामा शिविर बस्न असम्भव छ।"
     ]
    ],
    [
     "Say in Nepali: It's fun to learn about foreign cultures.",
     [
      "विदेशी संस्कृतिको बारेमा जान्न रमाइलो हुन्छ।"
     ]
    ]
   ],
   "mistake": [
    "फ्रान्सेली सिक्छ गाह्रो छैन।",
    "फ्रान्सेली सिक्न गाह्रो छैन।",
    "Before an adjective such as गाह्रो, the activity takes the -न form, not a finite verb."
   ]
  },
  "dialogue": {
   "title": "नयाँ भाषा — A new language",
   "lines": [
    [
     "A",
     "के तपाईलाई नयाँ कुराहरू सिक्न रमाइलो लाग्छ?",
     "ke tapāīlāī nayā̃ kurāharū sikna ramāilo lāgcha? — Do you enjoy learning new things?"
    ],
    [
     "B",
     "हो। म फ्रान्सेली अध्ययन गर्दैछु।",
     "ho. ma phrānselī adhyayan gardaichu — Yes. I'm studying French."
    ],
    [
     "A",
     "फ्रान्सेली सिक्न गाह्रो छ?",
     "phrānselī sikna gāhro cha? — Is French hard to learn?"
    ],
    [
     "B",
     "फ्रान्सेली सिक्न गाह्रो छैन। तर व्याकरण अध्ययन गर्न आवश्यक छ।",
     "phrānselī sikna gāhro chaina. tara vyākaraṇ adhyayan garna āvaśyak cha — Learning French isn't difficult. But you need to study grammar."
    ],
    [
     "A",
     "सायद यो गर्न सजिलो छैन।",
     "sāyad yo garna sajilo chaina — It probably won't be easy to do that."
    ],
    [
     "B",
     "हो, तर विदेशी संस्कृतिको बारेमा जान्न रमाइलो हुन्छ।",
     "ho, tara videśī sanskr̥tiko bāremā jānna ramāilo huncha — True, but it's fun to learn about foreign cultures."
    ],
    [
     "A",
     "मोडल प्लेन बनाउनु मेरो एकमात्र शौक हो।",
     "moḍal plen banāunu mero ekmātra śauk ho — Making model planes is my only hobby."
    ]
   ],
   "qs": [
    {
     "q": "What is B studying?",
     "a": [
      "French"
     ]
    },
    {
     "q": "According to B, what is necessary?",
     "a": [
      "Studying grammar",
      "To study grammar"
     ]
    },
    {
     "q": "What is A's only hobby?",
     "a": [
      "Making model planes",
      "Model planes"
     ]
    }
   ]
  },
  "text": {
   "title": "भाषा सिक्नु — Learning a language",
   "kind": "Opinion",
   "paras": [
    [
     "नयाँ भाषा सिक्नु मेरो एकमात्र शौक हो। विदेशी संस्कृतिको बारेमा जान्न रमाइलो हुन्छ।",
     "nayā̃ bhāṣā siknu mero ekmātra śauk ho. videśī sanskr̥tiko bāremā jānna ramāilo huncha — Learning a new language is my only hobby. It's fun to learn about foreign cultures."
    ],
    [
     "फ्रान्सेली सिक्न गाह्रो छैन। तर हामीले अझ धेरै व्याकरण अध्ययन गर्न आवश्यक छ।",
     "phrānselī sikna gāhro chaina. tara hāmīle ajha dherai vyākaraṇ adhyayan garna āvaśyak cha — Learning French isn't difficult. But we need to study grammar more."
    ],
    [
     "अर्को भाषामा वाक्यांशहरू सिक्न गुगल अनुवादकको प्रयोग नगर्नुहोस् किनभने यो सधैं सही हुँदैन। आजकल काम पाउन गाह्रो छ, त्यसैले नयाँ भाषा सिक्नु महत्त्वपूर्ण छ।",
     "arko bhāṣāmā vākyāṃśharū sikna gugal anuvādakko prayog nagarnuhos kinabhane yo sadhaiṃ sahī hũdaina. ājkal kām pāuna gāhro cha, tyasaile nayā̃ bhāṣā siknu mahattvapūrṇa cha — Don't use Google Translate to learn phrases in another language because it's not always accurate. Nowadays jobs are hard to come by, so learning a new language is important."
    ]
   ],
   "qs": [
    {
     "q": "What is the writer's only hobby?",
     "a": [
      "Learning a new language",
      "Learning languages"
     ]
    },
    {
     "q": "Why should you not use Google Translate to learn phrases?",
     "a": [
      "Because it is not always accurate",
      "It's not always right"
     ]
    },
    {
     "q": "Why does the writer think learning a language is important?",
     "a": [
      "Because jobs are hard to come by",
      "Jobs are hard to find nowadays"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "गुणा बढेको छ: describing data and trends",
  "goal": "Describe figures and trends precisely: growth, shares, multiples, approximate and minimum quantities, and 'more than' a figure.",
  "can": [
   "Describe change with बढेको छ and बढिरहेको छ: अप्राकृतिक मृत्युको संख्या बढिरहेको छ।",
   "State shares and multiples with प्रतिशत and गुणा: चीनको आर्थिक आकार 90 गुणा बढेको छ।",
   "Give approximate and minimum figures with करिब, लगभग, कम्तिमा and -भन्दा बढी"
  ],
  "words": [
   [
    "प्रतिशत",
    "percent",
    "n",
    "pratiśat"
   ],
   [
    "गुणा",
    "times, -fold",
    "n",
    "guṇā"
   ],
   [
    "संख्या",
    "number",
    "n",
    "saṅkhyā"
   ],
   [
    "बढिरहेको",
    "increasing, growing",
    "v",
    "baḍhiraheko"
   ],
   [
    "आर्थिक",
    "economic",
    "adj",
    "ārthik"
   ],
   [
    "आकार",
    "size",
    "n",
    "ākār"
   ],
   [
    "आँकडा",
    "figure, statistic",
    "n",
    "ā̃kaḍā"
   ],
   [
    "करिब",
    "about, nearly",
    "adv",
    "karib"
   ],
   [
    "लगभग",
    "approximately, almost",
    "adv",
    "lagbhag"
   ],
   [
    "बढी",
    "more",
    "adj",
    "baḍhī"
   ],
   [
    "मिलियन",
    "million",
    "n",
    "miliyan"
   ],
   [
    "महासागर",
    "ocean",
    "n",
    "mahāsāgar"
   ],
   [
    "अप्राकृतिक",
    "unnatural",
    "adj",
    "aprākr̥tik"
   ],
   [
    "बासिन्दा",
    "resident",
    "n",
    "bāsindā"
   ],
   [
    "पृथ्वी",
    "the Earth",
    "n",
    "pr̥thvī"
   ],
   [
    "बरफ",
    "ice",
    "n",
    "baraph"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: बढेको छ, प्रतिशत, गुणा, करिब and -भन्दा बढी",
   "summary": "गुणा gives a multiple: त्यसबेलादेखि, चीनको आर्थिक आकार 90 गुणा बढेको छ। (tyasbelādekhi, cīnko ārthik ākār 90 guṇā baḍheko cha — Since then, China's economic size has grown by 90 times.)",
   "body": [
    "A change that has happened is reported with the present perfect **बढेको छ** ('has grown'); a change still under way uses the progressive **बढिरहेको छ**: **त्यसबेलादेखि, चीनको आर्थिक आकार 90 गुणा बढेको छ।** against **अप्राकृतिक मृत्युको संख्या बढिरहेको छ।** (The number of unnatural deaths is increasing.)",
    "A multiple is the number + **गुणा**: **90 गुणा बढेको छ** (has grown ninety-fold), and **दुई गुणा बढी** (twice as much) in **अनुसन्धानले पुरुषभन्दा महिलाहरूमा दुई गुणा बढी MS हुने सम्भावना हुन्छ भनेर पत्ता लगाएको छ।** A share is the number + **प्रतिशत**: **ग्रहका नदीहरूबाट महासागरमा पुग्ने पानीको पूरा 20 प्रतिशत अमेजन बाट आउँछ।**",
    "'More than' a figure is the comparative **-भन्दा बढी** attached to the number: **चार मिलियनभन्दा बढी मानिसहरू अन्त्येष्टिमा भाग लिन रोम गए।** (Over four million people went to Rome to attend the funeral.)",
    "An approximate figure has **करिब** or **लगभग** before the number, a minimum has **कम्तिमा**: **त्यस समयमा उक्त क्षेत्रबाट करिब 100 बासिन्दाहरूलाई बाहिर निकालियो।** (At the time, nearly 100 residents were evacuated from the area.) and **मृत्यु टोल कम्तिमा 15 रहेको छ, जुन बढ्ने आशा गरिएको आँकडा हो।** (The death toll is at least 15, a figure which is expected to rise.)"
   ],
   "ex": [
    [
     "त्यसबेलादेखि, चीनको आर्थिक आकार 90 गुणा बढेको छ।",
     "tyasbelādekhi, cīnko ārthik ākār 90 guṇā baḍheko cha — Since then, China's economic size has grown by 90 times."
    ],
    [
     "अप्राकृतिक मृत्युको संख्या बढिरहेको छ।",
     "aprākr̥tik mr̥tyuko saṅkhyā baḍhiraheko cha — The number of unnatural deaths is increasing."
    ],
    [
     "चार मिलियनभन्दा बढी मानिसहरू अन्त्येष्टिमा भाग लिन रोम गए।",
     "cār miliyanbhandā baḍhī mānisharū antyeṣṭimā bhāg lina rom gae — Over four million people went to Rome to attend the funeral."
    ],
    [
     "ग्रहका नदीहरूबाट महासागरमा पुग्ने पानीको पूरा 20 प्रतिशत अमेजन बाट आउँछ।",
     "grahakā nadīharūbāṭ mahāsāgarmā pugne pānīko pūrā 20 pratiśat amejan bāṭa āũcha — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ],
    [
     "त्यस समयमा उक्त क्षेत्रबाट करिब 100 बासिन्दाहरूलाई बाहिर निकालियो।",
     "tyas samaymā ukta kṣetrabāṭ karib 100 bāsindāharūlāī bāhira nikāliyo — At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "मृत्यु टोल कम्तिमा 15 रहेको छ, जुन बढ्ने आशा गरिएको आँकडा हो।",
     "mr̥tyu ṭol kamtimā 15 raheko cha, jun baḍhne āśā garieko ā̃kaḍā ho — The death toll is at least 15, a figure which is expected to rise."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: The number of unnatural deaths is increasing.",
     [
      "अप्राकृतिक मृत्युको संख्या बढिरहेको छ।"
     ]
    ],
    [
     "Say in Nepali: It's colder today than yesterday.",
     [
      "हिजो भन्दा आज चिसो बढेको छ ।"
     ]
    ],
    [
     "Say in Nepali, using करिब: That bridge took nearly three years to build.",
     [
      "उक्त पुल निर्माणमा करिब तीन वर्ष लागेको थियो।"
     ]
    ],
    [
     "Say in Nepali, using लगभग: I eat rice almost every day.",
     [
      "म लगभग हरेक दिन भात खान्छु।"
     ]
    ],
    [
     "Say in Nepali: Over four million people went to Rome to attend the funeral.",
     [
      "चार मिलियनभन्दा बढी मानिसहरू अन्त्येष्टिमा भाग लिन रोम गए।"
     ]
    ],
    [
     "Say in Nepali: Since then, China's economic size has grown by 90 times.",
     [
      "त्यसबेलादेखि, चीनको आर्थिक आकार 90 गुणा बढेको छ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "प्रतिवेदनमा — Going through a report",
   "lines": [
    [
     "A",
     "अप्राकृतिक मृत्युको संख्या बढिरहेको छ।",
     "aprākr̥tik mr̥tyuko saṅkhyā baḍhiraheko cha — The number of unnatural deaths is increasing."
    ],
    [
     "B",
     "कति बढेको छ?",
     "kati baḍheko cha? — How much has it grown?"
    ],
    [
     "A",
     "मृत्यु टोल कम्तिमा 15 रहेको छ, जुन बढ्ने आशा गरिएको आँकडा हो।",
     "mr̥tyu ṭol kamtimā 15 raheko cha, jun baḍhne āśā garieko ā̃kaḍā ho — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "B",
     "बासिन्दाहरूलाई के भयो?",
     "bāsindāharūlāī ke bhayo? — What happened to the residents?"
    ],
    [
     "A",
     "त्यस समयमा उक्त क्षेत्रबाट करिब 100 बासिन्दाहरूलाई बाहिर निकालियो।",
     "tyas samaymā ukta kṣetrabāṭ karib 100 bāsindāharūlāī bāhira nikāliyo — At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "B",
     "यो आँकडा महत्त्वपूर्ण छ।",
     "yo ā̃kaḍā mahattvapūrṇa cha — This figure is important."
    ],
    [
     "A",
     "हो। यसर्थ हामीले यसको अनुसन्धान गर्नुपर्छ।",
     "ho. yasartha hāmīle yasko anusandhān garnuparcha — Yes. Therefore we must investigate it."
    ]
   ],
   "qs": [
    {
     "q": "What is the minimum death toll mentioned?",
     "a": [
      "At least 15",
      "15"
     ]
    },
    {
     "q": "How many residents were evacuated?",
     "a": [
      "Nearly 100",
      "About 100"
     ]
    },
    {
     "q": "What does A conclude must be done?",
     "a": [
      "It must be investigated",
      "Investigate it"
     ]
    }
   ]
  },
  "text": {
   "title": "पानी, नदी र बरफ — Water, rivers and ice",
   "kind": "Article",
   "paras": [
    [
     "ग्रहका नदीहरूबाट महासागरमा पुग्ने पानीको पूरा 20 प्रतिशत अमेजन बाट आउँछ। Amazon पृथ्वीको सबैभन्दा फराकिलो नदी पनि हो, जुन छ माइल फराकिलो छ।",
     "grahakā nadīharūbāṭ mahāsāgarmā pugne pānīko pūrā 20 pratiśat amejan bāṭa āũcha. amejan pr̥thvīko sabaibhandā pharākilo nadī pani ho, jun cha māil pharākilo cha — A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon. The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "पृथ्वीको सबैभन्दा चिसो ठाउँ अन्टार्टिका हो र यो दक्षिण ध्रुवको वरिपरि छ। आन्तरिक अन्टार्कटिका एक उजाड पठार हो जुन 2-3 किलोमिटर बरफले ढाकिएको छ।",
     "pr̥thvīko sabaibhandā ciso ṭhāũ anṭārṭikā ho ra yo dakṣiṇ dhruvko varipari cha. āntarik anṭārkaṭikā ek ujāḍ paṭhār ho jun 2-3 kilomiṭar baraphle ḍhākieko cha — Antarctica is the coldest place on Earth, and surrounds the South Pole. Inland Antarctica is a desolate plateau covered by 2-3 km of ice."
    ],
    [
     "यी आँकडा धेरै महत्त्वपूर्ण छन्। पृथ्वीको धेरै पानी महासागरमा छ।",
     "yī ā̃kaḍā dherai mahattvapūrṇa chan. pr̥thvīko dherai pānī mahāsāgarmā cha — These figures are very important. Much of the Earth's water is in the oceans."
    ]
   ],
   "qs": [
    {
     "q": "What share of the river water reaching the oceans comes from the Amazon?",
     "a": [
      "20 percent",
      "A full 20 percent"
     ]
    },
    {
     "q": "How wide is the Amazon at times?",
     "a": [
      "Six miles",
      "6 miles"
     ]
    },
    {
     "q": "What covers inland Antarctica?",
     "a": [
      "2-3 km of ice",
      "Ice two to three kilometres thick"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "पत्ता लगाएको छ: reporting research and evidence",
  "goal": "Report what research, evidence and experts find, suggest, show or indicate, in the register of formal and academic Nepali.",
  "can": [
   "Report a finding with … भनेर पत्ता लगाएको छ: अनुसन्धानले … पत्ता लगाएको छ।",
   "Attribute a claim with भन्छन् कि / बतायो कि and a cautious one with सुझाव दिए",
   "Say what evidence shows or indicates with देखाउँछन् and सङ्केत गर्दछ"
  ],
  "words": [
   [
    "अनुसन्धान",
    "research, investigation",
    "n",
    "anusandhān"
   ],
   [
    "वैज्ञानिकहरू",
    "scientists",
    "n",
    "vaijñānikharū"
   ],
   [
    "सुझाव",
    "suggestion",
    "n",
    "sujhāv"
   ],
   [
    "सङ्केत",
    "sign, indication",
    "n",
    "saṅket"
   ],
   [
    "पत्ता",
    "finding out (पत्ता लगाउनु: to find out)",
    "n",
    "pattā"
   ],
   [
    "देखाउँछन्",
    "(they) show",
    "v",
    "dekhāũchan"
   ],
   [
    "बतायो",
    "said, stated",
    "v",
    "batāyo"
   ],
   [
    "विस्फोट",
    "explosion",
    "n",
    "visphoṭ"
   ],
   [
    "अवस्था",
    "condition, situation",
    "n",
    "avasthā"
   ],
   [
    "रिपोर्ट",
    "report",
    "n",
    "riporṭ"
   ],
   [
    "इशारा",
    "gesture",
    "n",
    "iśārā"
   ],
   [
    "मित्रता",
    "friendship",
    "n",
    "mitratā"
   ],
   [
    "सम्भावना",
    "likelihood, possibility",
    "n",
    "sambhāvanā"
   ],
   [
    "घटना",
    "incident, event",
    "n",
    "ghaṭanā"
   ],
   [
    "समिति",
    "committee",
    "n",
    "samiti"
   ],
   [
    "स्थापित",
    "established",
    "adj",
    "sthāpit"
   ]
  ],
  "grammar": {
   "title": "Reporting research: पत्ता लगाउनु, सुझाव दिनु, देखाउनु and सङ्केत गर्नु",
   "summary": "A finding is reported with … भनेर पत्ता लगाएको छ: अनुसन्धानले … सम्भावना हुन्छ भनेर पत्ता लगाएको छ। (anusandhānle … sambhāvanā huncha bhanera pattā lagāeko cha — Research has found that … is likely.)",
   "body": [
    "Formal reports make the source the subject, marked with **-ले**, and end with a reporting verb. **पत्ता लगाउनु** ('find out') reports a finding, which is closed off with **भनेर**: **अनुसन्धानले पुरुषभन्दा महिलाहरूमा दुई गुणा बढी MS हुने सम्भावना हुन्छ भनेर पत्ता लगाएको छ।** (Research has found that females are two times more likely to have MS than males.)",
    "To attribute a claim to people, **भन्छन् कि** introduces the claim after the verb: **वैज्ञानिकहरू भन्छन् कि उक्त टक्‍करले भएको विस्फोट ठूलो थियो।** (Scientists say the explosion caused by the collision was massive.) News prose uses **बतायो कि** in the same way: **संयुक्त राज्य अमेरिकाको नौसेनाले पनि बतायो कि उनीहरूले घटनाको अनुसन्धान गरिरहेका थिए।**",
    "A cautious claim is reported as a **सुझाव** ('suggestion'). The suggested outcome comes first as a **-ने** participle: **पिटम्यानले अर्को साताको कुनै समयसम्म अवस्थाहरूमा सुधार नहुने सुझाव दिए।** (Pittman suggested that conditions wouldn't improve until sometime next week.)",
    "Evidence 'shows' (**देखाउँछन्**) or 'indicates' (**सङ्केत गर्दछ**): **टेलिभिजन रिपोर्टहरूले प्लान्टबाट सेतो धुवाँ आउँदै गरेको देखाउँछन्।** and **विश्वका धेरै भागहरूमा, हात हल्लाउनु मित्रताको इशारा हो, जसले “हेलो” सङ्केत गर्दछ।** The spelling **संकेत** also occurs: **यद्यपि, नयाँ प्रमाणले संकेत गर्दछ कि …** (However, new evidence suggests that …)"
   ],
   "ex": [
    [
     "अनुसन्धानले पुरुषभन्दा महिलाहरूमा दुई गुणा बढी MS हुने सम्भावना हुन्छ भनेर पत्ता लगाएको छ।",
     "anusandhānle puruṣbhandā mahilāharūmā dui guṇā baḍhī MS hune sambhāvanā huncha bhanera pattā lagāeko cha — Research has found that females are two times more likely to have MS than males."
    ],
    [
     "वैज्ञानिकहरू भन्छन् कि उक्त टक्‍करले भएको विस्फोट ठूलो थियो।",
     "vaijñānikharū bhanchan ki ukta ṭakkarle bhaeko visphoṭ ṭhūlo thiyo — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "पिटम्यानले अर्को साताको कुनै समयसम्म अवस्थाहरूमा सुधार नहुने सुझाव दिए।",
     "piṭamyānle arko sātāko kunai samaysamma avasthāharūmā sudhār nahune sujhāv die — Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "टेलिभिजन रिपोर्टहरूले प्लान्टबाट सेतो धुवाँ आउँदै गरेको देखाउँछन्।",
     "ṭelibhijan riporṭharūle plānṭbāṭ seto dhuvā̃ āũdai gareko dekhāũchan — Television reports show white smoke coming from the plant."
    ],
    [
     "विश्वका धेरै भागहरूमा, हात हल्लाउनु मित्रताको इशारा हो, जसले “हेलो” सङ्केत गर्दछ।",
     "viśvakā dherai bhāgharūmā, hāt hallāunu mitratāko iśārā ho, jasle “helo” saṅket gardacha — In many parts of the world, waving is a friendly gesture, indicating “hello”."
    ],
    [
     "संयुक्त राज्य अमेरिकाको नौसेनाले पनि बतायो कि उनीहरूले घटनाको अनुसन्धान गरिरहेका थिए।",
     "saṃyukta rājya amerikāko nausenāle pani batāyo ki unīharūle ghaṭanāko anusandhān garirahekā thie — The US Navy also said they were investigating the incident."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Scientists say the explosion caused by the collision was massive.",
     [
      "वैज्ञानिकहरू भन्छन् कि उक्त टक्‍करले भएको विस्फोट ठूलो थियो।"
     ]
    ],
    [
     "Say in Nepali: Television reports show white smoke coming from the plant.",
     [
      "टेलिभिजन रिपोर्टहरूले प्लान्टबाट सेतो धुवाँ आउँदै गरेको देखाउँछन्।"
     ]
    ],
    [
     "Say in Nepali: An inquiry was established to investigate.",
     [
      "अनुसन्धानका लागि एक जाँच समिति स्थापित गरिएको थियो।"
     ]
    ],
    [
     "Say in Nepali: The US Navy also said they were investigating the incident.",
     [
      "संयुक्त राज्य अमेरिकाको नौसेनाले पनि बतायो कि उनीहरूले घटनाको अनुसन्धान गरिरहेका थिए।"
     ]
    ],
    [
     "Say in Nepali: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "पिटम्यानले अर्को साताको कुनै समयसम्म अवस्थाहरूमा सुधार नहुने सुझाव दिए।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "प्रमाणबारे — About the evidence",
   "lines": [
    [
     "A",
     "अनुसन्धानले के पत्ता लगाएको छ?",
     "anusandhānle ke pattā lagāeko cha? — What has the research found?"
    ],
    [
     "B",
     "वैज्ञानिकहरू भन्छन् कि उक्त टक्‍करले भएको विस्फोट ठूलो थियो।",
     "vaijñānikharū bhanchan ki ukta ṭakkarle bhaeko visphoṭ ṭhūlo thiyo — Scientists say the explosion caused by the collision was massive."
    ],
    [
     "A",
     "के यसको प्रमाण छ?",
     "ke yasko pramāṇ cha? — Is there evidence for it?"
    ],
    [
     "B",
     "टेलिभिजन रिपोर्टहरूले प्लान्टबाट सेतो धुवाँ आउँदै गरेको देखाउँछन्।",
     "ṭelibhijan riporṭharūle plānṭbāṭ seto dhuvā̃ āũdai gareko dekhāũchan — Television reports show white smoke coming from the plant."
    ],
    [
     "A",
     "अवस्था कस्तो छ?",
     "avasthā kasto cha? — What is the situation like?"
    ],
    [
     "B",
     "पिटम्यानले अर्को साताको कुनै समयसम्म अवस्थाहरूमा सुधार नहुने सुझाव दिए।",
     "piṭamyānle arko sātāko kunai samaysamma avasthāharūmā sudhār nahune sujhāv die — Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "अनुसन्धानका लागि एक जाँच समिति स्थापित गरिएको थियो।",
     "anusandhānkā lāgi ek jā̃c samiti sthāpit garieko thiyo — An inquiry was established to investigate."
    ]
   ],
   "qs": [
    {
     "q": "What do the scientists say about the explosion?",
     "a": [
      "It was massive",
      "That it was very big"
     ]
    },
    {
     "q": "What evidence do the television reports show?",
     "a": [
      "White smoke coming from the plant",
      "White smoke"
     ]
    },
    {
     "q": "What did Pittman suggest?",
     "a": [
      "Conditions wouldn't improve until next week",
      "That things would not improve until sometime next week"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "जुन, जसले, जहाँ: long sentences with relative clauses",
  "goal": "Read and build long formal sentences that add information about a noun or an event with जुन, जसले, जसको and जहाँ.",
  "can": [
   "Add a comment on a noun with , जुन …: Amazon … नदी पनि हो, जुन छ माइल फराकिलो छ।",
   "Use जसले for a doer and जसको for 'whose': … मुटु हो, जसले रगत पम्प गर्छ।",
   "Add a place or setting with जहाँ: गोल्फ एक खेल हो जहाँ …"
  ],
  "words": [
   [
    "प्रणाली",
    "system",
    "n",
    "praṇālī"
   ],
   [
    "अङ्ग",
    "organ (of the body)",
    "n",
    "aṅga"
   ],
   [
    "मुटु",
    "heart",
    "n",
    "muṭu"
   ],
   [
    "रगत",
    "blood",
    "n",
    "ragat"
   ],
   [
    "शब्द",
    "word",
    "n",
    "śabda"
   ],
   [
    "अर्थ",
    "meaning",
    "n",
    "artha"
   ],
   [
    "फराकिलो",
    "wide",
    "adj",
    "pharākilo"
   ],
   [
    "नदी",
    "river",
    "n",
    "nadī"
   ],
   [
    "शताब्दी",
    "century",
    "n",
    "śatābdī"
   ],
   [
    "नामक",
    "named, called",
    "adj",
    "nāmak"
   ],
   [
    "खेलाडीहरू",
    "players",
    "n",
    "khelāḍīharū"
   ],
   [
    "औपनिवेशीकरण",
    "colonisation",
    "n",
    "aupaniveśīkaraṇ"
   ],
   [
    "ल्याटिन",
    "Latin",
    "adj",
    "lyāṭin"
   ],
   [
    "भाइरस",
    "virus",
    "n",
    "bhāiras"
   ],
   [
    "प्रमुख",
    "main, major",
    "adj",
    "pramukh"
   ],
   [
    "जसको",
    "whose, of which",
    "pron",
    "jasko"
   ]
  ],
  "grammar": {
   "title": "Relative clauses after the noun: जुन, जसले, जसको and जहाँ",
   "summary": "जसले adds what a noun does: … मुटु हो, जसले रगत पम्प गर्छ। (… muṭu ho, jasle ragat pamp garcha — … is the heart, which pumps the blood.)",
   "body": [
    "At B1 you put a participle before the noun (**मैले पढेको किताब**). Formal prose often adds the information after the noun instead, with a relative word beginning with **ज-**. **जुन** ('which') refers to a thing: **Amazon पृथ्वीको सबैभन्दा फराकिलो नदी पनि हो, जुन छ माइल फराकिलो छ।** (The Amazon is also the widest river on Earth, at times six miles wide.)",
    "The relative word takes the case its own clause needs. **जसले** is the doer of a transitive verb (with **-ले**): **रक्तसञ्चार प्रणालीको प्रमुख अङ्ग भनेको मुटु हो, जसले रगत पम्प गर्छ।** **जसको** is the genitive, 'whose / of which': **सेल भन्ने शब्द सेला नामक ल्याटिन शब्दबाट आएको हो जसको अर्थ सानो कोठा हुन्छ।** (Cell comes from the Latin word cella which means small room.)",
    "**जहाँ** ('where') adds a place or a setting: **गोल्फ एक खेल हो जहाँ खेलाडीहरू बललाई प्वालमा छिराउनका लागि क्लबको प्रयोग गर्छन्।** (Golf is a game in which players use clubs to hit balls into holes.) and **बिरामी नाइजेरिया गएको थियो, जहाँ इबोला भाइरसका केही मामिलाहरू देखिएका थिए।**",
    "**जुन** can also pick up a whole event: **स्पेनीहरूले औपनिवेशीकरण सुरु गरे जुन तीन शताब्दीसम्म रह्यो।** (The Spaniards started the colonization period which lasted for three centuries.) A clause can even sit between commas inside the sentence: **हाम्रो घरको कुकुर, जसको नाम जोन हो, सबैलाई भुक्ने गर्छ।** (Our dog, which is named John, barks at anybody.)"
   ],
   "ex": [
    [
     "रक्तसञ्चार प्रणालीको प्रमुख अङ्ग भनेको मुटु हो, जसले रगत पम्प गर्छ।",
     "raktasañcār praṇālīko pramukh aṅga bhaneko muṭu ho, jasle ragat pamp garcha — The major organ of the circulatory system is the heart, which pumps the blood."
    ],
    [
     "सेल भन्ने शब्द सेला नामक ल्याटिन शब्दबाट आएको हो जसको अर्थ सानो कोठा हुन्छ।",
     "sel bhanne śabda selā nāmak lyāṭin śabdabāṭ āeko ho jasko artha sāno koṭhā huncha — Cell comes from the Latin word cella which means small room."
    ],
    [
     "Amazon पृथ्वीको सबैभन्दा फराकिलो नदी पनि हो, जुन छ माइल फराकिलो छ।",
     "amejan pr̥thvīko sabaibhandā pharākilo nadī pani ho, jun cha māil pharākilo cha — The Amazon is also the widest river on Earth, at times six miles wide."
    ],
    [
     "स्पेनीहरूले औपनिवेशीकरण सुरु गरे जुन तीन शताब्दीसम्म रह्यो।",
     "spenīharūle aupaniveśīkaraṇ suru gare jun tīn śatābdīsamma rahyo — The Spaniards started the colonization period which lasted for three centuries."
    ],
    [
     "गोल्फ एक खेल हो जहाँ खेलाडीहरू बललाई प्वालमा छिराउनका लागि क्लबको प्रयोग गर्छन्।",
     "golph ek khel ho jahā̃ khelāḍīharū ballāī pvālmā chirāunakā lāgi klabko prayog garchan — Golf is a game in which players use clubs to hit balls into holes."
    ],
    [
     "बिरामी नाइजेरिया गएको थियो, जहाँ इबोला भाइरसका केही मामिलाहरू देखिएका थिए।",
     "birāmī nāijeriyā gaeko thiyo, jahā̃ ibolā bhāiraskā kehī māmilāharū dekhiekā thie — The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Our dog, which is named John, barks at anybody.",
     [
      "हाम्रो घरको कुकुर, जसको नाम जोन हो, सबैलाई भुक्ने गर्छ।"
     ]
    ],
    [
     "Say in Nepali: Tom is the one who gave me this apple.",
     [
      "टम एक हो जसले मलाई यो स्याउ दियो।"
     ]
    ],
    [
     "Tell a friend in Nepali: You know this isn't where I want to be.",
     [
      "तिमीलाई थाहा छ यो त्यो ठाउँ होइन जहाँ म हुन चाहन्छु।"
     ]
    ],
    [
     "Say in Nepali: This is a list of products that we don't make anymore.",
     [
      "यो उत्पादनहरूको सूची हो जुन हामीले अब बनाउँदैनौं।"
     ]
    ],
    [
     "Say in Nepali: The major organ of the circulatory system is the heart, which pumps the blood.",
     [
      "रक्तसञ्चार प्रणालीको प्रमुख अङ्ग भनेको मुटु हो, जसले रगत पम्प गर्छ।"
     ]
    ],
    [
     "Say in Nepali: The Spaniards started the colonization period which lasted for three centuries.",
     [
      "स्पेनीहरूले औपनिवेशीकरण सुरु गरे जुन तीन शताब्दीसम्म रह्यो।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "शब्द र मुटु — Words and the heart",
   "lines": [
    [
     "A",
     "\"सेल\" शब्दको अर्थ के हो?",
     "\"sel\" śabdako artha ke ho? — What does the word \"cell\" mean?"
    ],
    [
     "B",
     "सेल भन्ने शब्द सेला नामक ल्याटिन शब्दबाट आएको हो जसको अर्थ सानो कोठा हुन्छ।",
     "sel bhanne śabda selā nāmak lyāṭin śabdabāṭ āeko ho jasko artha sāno koṭhā huncha — Cell comes from the Latin word cella which means small room."
    ],
    [
     "A",
     "र मुटु?",
     "ra muṭu? — And the heart?"
    ],
    [
     "B",
     "रक्तसञ्चार प्रणालीको प्रमुख अङ्ग भनेको मुटु हो, जसले रगत पम्प गर्छ।",
     "raktasañcār praṇālīko pramukh aṅga bhaneko muṭu ho, jasle ragat pamp garcha — The major organ of the circulatory system is the heart, which pumps the blood."
    ],
    [
     "A",
     "तपाईंलाई धेरै कुरा थाहा छ!",
     "tapāīṃlāī dherai kurā thāhā cha! — You know a lot!"
    ],
    [
     "B",
     "म जीवविज्ञानी हुँ।",
     "ma jīvavijñānī hũ — I'm a biologist."
    ],
    [
     "A",
     "मलाई नयाँ कुराहरू सिक्न रमाइलो लाग्छ।",
     "malāī nayā̃ kurāharū sikna ramāilo lāgcha — I enjoy learning new things."
    ]
   ],
   "qs": [
    {
     "q": "Which Latin word does 'cell' come from?",
     "a": [
      "Cella"
     ]
    },
    {
     "q": "What does the heart do, according to B?",
     "a": [
      "It pumps the blood",
      "Pumps blood"
     ]
    },
    {
     "q": "What is B's profession?",
     "a": [
      "Biologist",
      "A biologist"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "भेटेका थिए: narrative with shifting time",
  "goal": "Tell a story that moves between times: what had already happened (-एको थियो), what was going on (-इरहेको थियो), and when, anchored with -अघि and -पछि.",
  "can": [
   "Use the past perfect -एको थियो / -एका थिए for earlier events: टम र मेरी पहिलो पटक बोस्टनको एक रेस्टुरेन्टमा भेटेका थिए।",
   "Set a background scene with -इरहेको थियो and -दा: म उठ्दा खेरि बाहिर हिउँ परिरहेको थियो।",
   "Anchor events with वर्षअघि, हप्ताअघि, -पछि and 'already' -इसकेका थिए"
  ],
  "words": [
   [
    "अन्तिम",
    "last, final",
    "adj",
    "antim"
   ],
   [
    "हड्डी",
    "bone",
    "n",
    "haḍḍī"
   ],
   [
    "खसेका",
    "had fallen (participle of खस्नु)",
    "v",
    "khasekā"
   ],
   [
    "भाँचेका",
    "had broken (participle of भाँच्नु)",
    "v",
    "bhā̃cekā"
   ],
   [
    "दुर्घटना",
    "accident",
    "n",
    "durghaṭanā"
   ],
   [
    "प्रतिस्पर्धा",
    "competition, match",
    "n",
    "pratispardhā"
   ],
   [
    "ट्रफी",
    "trophy",
    "n",
    "ṭraphī"
   ],
   [
    "जितिसकेका",
    "had already won",
    "v",
    "jitisakekā"
   ],
   [
    "एकअर्कालाई",
    "each other (object)",
    "pron",
    "ekarkālāī"
   ],
   [
    "चोट",
    "injury",
    "n",
    "coṭ"
   ],
   [
    "अस्पताल",
    "hospital",
    "n",
    "aspatāl"
   ],
   [
    "उठ्दा",
    "when (I) got up",
    "v",
    "uṭhdā"
   ],
   [
    "भेटेका",
    "had met (participle of भेट्नु)",
    "v",
    "bheṭekā"
   ],
   [
    "वर्षअघि",
    "years ago",
    "adv",
    "varṣaaghi"
   ],
   [
    "हप्ताअघि",
    "weeks ago",
    "adv",
    "haptāaghi"
   ]
  ],
  "grammar": {
   "title": "Narrative time: the past perfect -एको थियो, the background -इरहेको थियो and -अघि",
   "summary": "-एका थिए places an event before the story's main time: टम र मेरी पहिलो पटक बोस्टनको एक रेस्टुरेन्टमा भेटेका थिए। (ṭam ra merī pahilo paṭak bosṭanko ek resṭurenṭmā bheṭekā thie — Tom and Mary first met at a restaurant in Boston.)",
   "body": [
    "The past perfect is the **-एको / -एका** participle with **थियो / थिए**. It places an event before another past moment: **टम र मेरी पहिलो पटक बोस्टनको एक रेस्टुरेन्टमा भेटेका थिए।** The form **-एका थिए** goes with a plural or respected subject, as here with two people.",
    "**-इसकेका थिए** adds 'already': **यो अल ब्ल्याक्सको लागि अन्तिम प्रतिस्पर्धा थियो, जसले दुई हप्ताअघि ट्रफी जितिसकेका थिए।** (It was the final match for the All Blacks, who had already won the trophy two weeks ago.) Time words in **-अघि** ('ago') anchor the earlier event: **३ वर्षअघि टम सिँढीबाट खसेका थिए र उनको हड्डी भाँचेका थिए ।**",
    "A background scene, something going on when the main event happens, uses **-इरहेको थियो**, with the event in the **-दा** ('when') form: **म उठ्दा खेरि बाहिर हिउँ परिरहेको थियो।** (When I got up, it was snowing outside.)",
    "A narrative moves forward again with the simple past and **-पछि**: **दुर्घटनापछि, गिब्सनलाई अस्पतालमा लगियो तर केही समयपछि उनको मृत्यु भयो।** Compare the past perfect that looks back from the story's time: **तिनीहरू सबै दुर्घटना भएको ठाउँबाट भागेका थिए।** (They all ran back from where the accident had happened.)"
   ],
   "ex": [
    [
     "टम र मेरी पहिलो पटक बोस्टनको एक रेस्टुरेन्टमा भेटेका थिए।",
     "ṭam ra merī pahilo paṭak bosṭanko ek resṭurenṭmā bheṭekā thie — Tom and Mary first met at a restaurant in Boston."
    ],
    [
     "३ वर्षअघि टम सिँढीबाट खसेका थिए र उनको हड्डी भाँचेका थिए ।",
     "tīn varṣaaghi ṭam sĩḍhībāṭ khasekā thie ra unko haḍḍī bhā̃cekā thie — 3 years ago, Tom fell down the stairs and broke his bones."
    ],
    [
     "यो अल ब्ल्याक्सको लागि अन्तिम प्रतिस्पर्धा थियो, जसले दुई हप्ताअघि ट्रफी जितिसकेका थिए।",
     "yo al blyāksko lāgi antim pratispardhā thiyo, jasle dui haptāaghi ṭraphī jitisakekā thie — It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "म उठ्दा खेरि बाहिर हिउँ परिरहेको थियो।",
     "ma uṭhdā kheri bāhira hiũ pariraheko thiyo — When I got up, it was snowing outside."
    ],
    [
     "तिनीहरू सबै दुर्घटना भएको ठाउँबाट भागेका थिए।",
     "tinīharū sabai durghaṭanā bhaeko ṭhāũbāṭ bhāgekā thie — They all ran back from where the accident had happened."
    ],
    [
     "दुर्घटनापछि, गिब्सनलाई अस्पतालमा लगियो तर केही समयपछि उनको मृत्यु भयो।",
     "durghaṭanāpachi, gibsanlāī aspatālmā lagiyo tara kehī samaypachi unko mr̥tyu bhayo — After the accident occurred, Gibson was transported to a hospital but died shortly afterwards."
    ]
   ],
   "drills": [
    [
     "Say in Nepali: Tom and Mary first met at a restaurant in Boston.",
     [
      "टम र मेरी पहिलो पटक बोस्टनको एक रेस्टुरेन्टमा भेटेका थिए।"
     ]
    ],
    [
     "Say in Nepali: When I got up, it was snowing outside.",
     [
      "म उठ्दा खेरि बाहिर हिउँ परिरहेको थियो।"
     ]
    ],
    [
     "Say in Nepali: Tom first came to Boston three years ago.",
     [
      "टम पहिलो पटक तीन वर्ष पहिले बोस्टन आएका थिए।"
     ]
    ],
    [
     "Say in Nepali: The last time we saw each other was about three years ago.",
     [
      "हामीले एकअर्कालाई अन्तिम पटक देखेका थियौं लगभग तीन वर्षअघि।"
     ]
    ],
    [
     "Say in Nepali: They all ran back from where the accident had happened.",
     [
      "तिनीहरू सबै दुर्घटना भएको ठाउँबाट भागेका थिए।"
     ]
    ],
    [
     "Say in Nepali: However, the driver sustained serious injuries to the head.",
     [
      "यद्यपि, चालकको टाउकोमा गम्भीर चोट लागेको थियो।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "पुरानो साथी — An old friend",
   "lines": [
    [
     "A",
     "हामीले एकअर्कालाई अन्तिम पटक देखेका थियौं लगभग तीन वर्षअघि।",
     "hāmīle ekarkālāī antim paṭak dekhekā thiyauṃ lagbhag tīn varṣaaghi — The last time we saw each other was about three years ago."
    ],
    [
     "B",
     "हो! त्यस समयमा के भएको थियो?",
     "ho! tyas samaymā ke bhaeko thiyo? — Yes! What had happened at that time?"
    ],
    [
     "A",
     "३ वर्षअघि टम सिँढीबाट खसेका थिए र उनको हड्डी भाँचेका थिए ।",
     "tīn varṣaaghi ṭam sĩḍhībāṭ khasekā thie ra unko haḍḍī bhā̃cekā thie — 3 years ago, Tom fell down the stairs and broke his bones."
    ],
    [
     "B",
     "उनलाई अस्पतालमा लगियो?",
     "unlāī aspatālmā lagiyo? — Was he taken to hospital?"
    ],
    [
     "A",
     "हो। त्यस दिन बाहिर हिउँ परिरहेको थियो।",
     "ho. tyas din bāhira hiũ pariraheko thiyo — Yes. That day it was snowing outside."
    ],
    [
     "B",
     "टम र मेरी पहिलो पटक बोस्टनको एक रेस्टुरेन्टमा भेटेका थिए, होइन?",
     "ṭam ra merī pahilo paṭak bosṭanko ek resṭurenṭmā bheṭekā thie, hoina? — Tom and Mary had first met at a restaurant in Boston, hadn't they?"
    ],
    [
     "A",
     "हो, टम पहिलो पटक तीन वर्ष पहिले बोस्टन आएका थिए।",
     "ho, ṭam pahilo paṭak tīn varṣa pahile bosṭan āekā thie — Yes, Tom first came to Boston three years ago."
    ]
   ],
   "qs": [
    {
     "q": "When did the two speakers last see each other?",
     "a": [
      "About three years ago",
      "Three years ago"
     ]
    },
    {
     "q": "What happened to Tom three years ago?",
     "a": [
      "He fell down the stairs and broke his bones",
      "He fell down the stairs"
     ]
    },
    {
     "q": "What was the weather like that day?",
     "a": [
      "It was snowing",
      "Snowing"
     ]
    }
   ]
  }
 }
]);
