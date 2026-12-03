import { advBlock } from './_adv.js';

// Bhojpuri B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_BHO_2 = advBlock('bho', 32, [
 {
  "level": "A1",
  "title": "Saying no: ना, नइखे, नाहीं",
  "goal": "I can say that something is not so with ना, नइखे, नइखन and नाहीं.",
  "can": [
   "I can negate \"is\" with नइखे: इ वैज्ञानिक नइखे.",
   "I can negate the past with ना रहे and नाहीं रहे.",
   "I can say there is no need with गरज नइखे."
  ],
  "words": [
   [
    "नइखे",
    "is not",
    "v",
    "Naikhe"
   ],
   [
    "नइखन",
    "are not (plural or respectful)",
    "v",
    "Naikhn"
   ],
   [
    "नाहीं",
    "not, no",
    "particle",
    "Nāhīṃ"
   ],
   [
    "केहू",
    "someone, anyone",
    "pron",
    "Kehū"
   ],
   [
    "वैज्ञानिक",
    "scientific",
    "adj",
    "Vaijñānik"
   ],
   [
    "शुरुआत",
    "beginning",
    "n",
    "Śuruāt"
   ],
   [
    "इमारत",
    "building",
    "n",
    "Imārt"
   ],
   [
    "अंदर",
    "inside",
    "adv",
    "Aṃdr"
   ],
   [
    "भत्ता",
    "allowance",
    "n",
    "Bhattā"
   ],
   [
    "दयालु",
    "kind",
    "adj",
    "Dayālu"
   ],
   [
    "समीक्षक",
    "critic",
    "n",
    "Samīkṣk"
   ]
  ],
  "grammar": {
   "title": "Negation: ना, नइखे, नाहीं",
   "summary": "इ वैज्ञानिक नइखे. means It's not a scientific one.",
   "body": [
    "For the present \"is not\" use **नइखे**: **इ वैज्ञानिक नइखे.** (It's not a scientific one.) and **ई सहज रूप से संप्रभु नइखे.** (It is not inherently sovereign.) For plural or respectful subjects the form is **नइखन**: **सब बास्क बास्क-प्रवक्ता नइखन.** (Not all Basques are Basque-speakers.)",
    "For the past put **ना** or **नाहीं** before **रहे**: **वास्तव में कोई शुरुआत ना रहे.** (There was really no beginning.) and **इमारत के अंदर केहू नाहीं रहे.** (No one was inside the apartment.) Here **केहू** is someone, and with the negative it means no one.",
    "The pattern **ना रहलें** gives a plural past: **यद्यपि, समीक्षक ओतना दयालु ना रहलें.** (Critics were not as kind, however.)",
    "To say there is no need use **गरज नइखे**: **टॉम के सोमार का ऑफिस अइला के गरज नइखे।** (Tom doesn't need to come into the office on Monday.) And to say there is none of something use **नईखे**: **अलग-अलग प्रयोजनसब के खातिर कोनो भत्ता नईखे.** (No allowance for differing purposes.)"
   ],
   "ex": [
    [
     "इ वैज्ञानिक नइखे.",
     "I vaijñānik naikhe. — It's not a scientific one."
    ],
    [
     "ई सहज रूप से संप्रभु नइखे.",
     "Ī sahj rūp se saṃprbhu naikhe. — It is not inherently sovereign."
    ],
    [
     "सब बास्क बास्क-प्रवक्ता नइखन.",
     "Sab bāsk bāska-pravktā naikhn. — Not all Basques are Basque-speakers."
    ],
    [
     "वास्तव में कोई शुरुआत ना रहे.",
     "Vāstv meṃ koī śuruāt nā rahe. — There was really no beginning."
    ],
    [
     "इमारत के अंदर केहू नाहीं रहे.",
     "Imārt ke aṃdr kehū nāhīṃ rahe. — No one was inside the apartment."
    ],
    [
     "यद्यपि, समीक्षक ओतना दयालु ना रहलें.",
     "Yadypi, samīkṣk otnā dayālu nā rahleṃ. — Critics were not as kind, however."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: It's not a scientific one.",
     [
      "इ वैज्ञानिक नइखे."
     ]
    ],
    [
     "Say in Bhojpuri: It is not inherently sovereign.",
     [
      "ई सहज रूप से संप्रभु नइखे."
     ]
    ],
    [
     "Say in Bhojpuri: Not all Basques are Basque-speakers.",
     [
      "सब बास्क बास्क-प्रवक्ता नइखन."
     ]
    ],
    [
     "Say in Bhojpuri: There was really no beginning.",
     [
      "वास्तव में कोई शुरुआत ना रहे."
     ]
    ],
    [
     "Say in Bhojpuri: No one was inside the apartment.",
     [
      "इमारत के अंदर केहू नाहीं रहे."
     ]
    ],
    [
     "Say in Bhojpuri: No allowance for differing purposes.",
     [
      "अलग-अलग प्रयोजनसब के खातिर कोनो भत्ता नईखे."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Saying no",
   "lines": [
    [
     "A",
     "उ का ह ?",
     "U kā h ? — What is that?"
    ],
    [
     "B",
     "इ वैज्ञानिक नइखे.",
     "I vaijñānik naikhe. — It's not a scientific one."
    ],
    [
     "A",
     "इमारत के अंदर केहू नाहीं रहे.",
     "Imārt ke aṃdr kehū nāhīṃ rahe. — No one was inside the apartment."
    ],
    [
     "B",
     "वास्तव में कोई शुरुआत ना रहे.",
     "Vāstv meṃ koī śuruāt nā rahe. — There was really no beginning."
    ],
    [
     "A",
     "टॉम के सोमार का ऑफिस अइला के गरज नइखे।",
     "Ṭom ke somār kā ophis ailā ke garj naikhe. — Tom doesn't need to come into the office on Monday."
    ],
    [
     "B",
     "अलग-अलग प्रयोजनसब के खातिर कोनो भत्ता नईखे.",
     "Alga-alg prayojnasb ke khātir kono bhattā naīkhe. — No allowance for differing purposes."
    ]
   ],
   "qs": [
    {
     "q": "What does B say the thing is not?",
     "a": [
      "scientific"
     ]
    },
    {
     "q": "Was anyone inside the building?",
     "a": [
      "no",
      "no one"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four to five sentences in Bhojpuri that say what is not so: something that is not scientific, something that is not sovereign, a plural subject that is not so, a past case with nobody there and a case with no need.",
   "sub": "A good answer uses नइखे, नइखन, ना रहे, नाहीं रहे and गरज नइखे correctly with their subjects.",
   "use": [
    "नइखे",
    "नाहीं"
   ],
   "model": [
    "इ वैज्ञानिक नइखे. ई सहज रूप से संप्रभु नइखे. सब बास्क बास्क-प्रवक्ता नइखन. इमारत के अंदर केहू नाहीं रहे. टॉम के सोमार का ऑफिस अइला के गरज नइखे।",
    "The model uses the present, plural, past and need negations in five attested sentences."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal and informal register: रउआ, राउर and तोहार",
  "goal": "I can address a person respectfully with रउआ and राउर and informally with तोहार, and use the respectful verb endings.",
  "can": [
   "I can ask informally with तोहार: तोहार नाव का ह?",
   "I can ask respectfully with राउर: मैरी राउर धिया हइ का ?",
   "I can give advice to a reader with रउआ … चाही."
  ],
  "words": [
   [
    "राउर",
    "your (respectful)",
    "det",
    "Rāur"
   ],
   [
    "तोहार",
    "your (informal)",
    "det",
    "Tohār"
   ],
   [
    "कहवां",
    "where",
    "adv",
    "Kahvāṃ"
   ],
   [
    "लइका",
    "son, boy",
    "n",
    "Laikā"
   ],
   [
    "धिया",
    "daughter",
    "n",
    "Dhiyā"
   ],
   [
    "उहांके",
    "he or she (respectful)",
    "pron",
    "Uhāṃke"
   ],
   [
    "पति",
    "husband",
    "n",
    "Pati"
   ],
   [
    "हईं",
    "am, is (respectful)",
    "v",
    "Haīṃ"
   ],
   [
    "मुदई",
    "enemy",
    "n",
    "Mudī"
   ],
   [
    "चाही",
    "should",
    "v",
    "Cāhī"
   ]
  ],
  "grammar": {
   "title": "Formal and informal address: रउआ, राउर and तोहार",
   "summary": "तोहार नाव का ह? is informal (What is your name?), while मैरी राउर धिया हइ का ? is respectful (Is Mary your daughter?).",
   "body": [
    "To a friend or a younger person use **तोहार** (your): **तोहार नाव का ह?** (What is your name?), **तोहार इयार कहवां बाड़े?** (Where is your friend?) and **ऊ तोहार लइका ह।** (He's your son.)",
    "To someone you respect use **राउर** (your) and **रउआ** (you): **मैरी राउर धिया हइ का ?** (Is Mary your daughter?) Advice written for a reader uses रउआ: **रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।** (You should choose your Frequent Flyer airline in an alliance carefully.) and **कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।** (In all cases, you must book by phone directly with the airline.)",
    "Respect also shows in the verb and in how you speak about a third person: **उहांके हमार पति हईं।** (He is my husband.) uses **उहांके** and the form **हईं** instead of the plain ऊ … ह.",
    "So pair तोहार with an informal question and रउआ, राउर and the -ईं endings with a respectful one. The A2 and B1 units gave the commands and obligations; this unit contrasts the possessives and the third-person form."
   ],
   "ex": [
    [
     "तोहार नाव का ह?",
     "Tohār nāv kā h? — What is your name?"
    ],
    [
     "तोहार इयार कहवां बाड़े?",
     "Tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ],
    [
     "ऊ तोहार लइका ह।",
     "Ū tohār laikā h. — He's your son."
    ],
    [
     "मैरी राउर धिया हइ का ?",
     "Mairī rāur dhiyā hai kā ? — Is Mary your daughter?"
    ],
    [
     "उहांके हमार पति हईं।",
     "Uhāṃke hamār pati haīṃ. — He is my husband."
    ],
    [
     "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही।",
     "Rauā āpn frīkveṃṭ flāyr eyralāin dhyān se cune ke cāhī. — You should choose your Frequent Flyer airline in an alliance carefully."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri (informal): What is your name?",
     [
      "तोहार नाव का ह?"
     ]
    ],
    [
     "Say in Bhojpuri (informal): Where is your friend?",
     [
      "तोहार इयार कहवां बाड़े?"
     ]
    ],
    [
     "Say in Bhojpuri (informal): He's your son.",
     [
      "ऊ तोहार लइका ह।"
     ]
    ],
    [
     "Say in Bhojpuri (respectful): Is Mary your daughter?",
     [
      "मैरी राउर धिया हइ का ?"
     ]
    ],
    [
     "Say in Bhojpuri (respectful): He is my husband.",
     [
      "उहांके हमार पति हईं।"
     ]
    ],
    [
     "Say in Bhojpuri (respectful): In all cases, you must book by phone directly with the airline.",
     [
      "कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Asking about a family",
   "lines": [
    [
     "A",
     "तोहार नाव का ह?",
     "Tohār nāv kā h? — What is your name?"
    ],
    [
     "B",
     "हमार नाव मैरी ह।",
     "Hamār nāv mairī h. — My name is Mary."
    ],
    [
     "A",
     "मैरी राउर धिया हइ का ?",
     "Mairī rāur dhiyā hai kā ? — Is Mary your daughter?"
    ],
    [
     "B",
     "उहांके हमार पति हईं।",
     "Uhāṃke hamār pati haīṃ. — He is my husband."
    ],
    [
     "A",
     "तोहार इयार कहवां बाड़े?",
     "Tohār iyār kahvāṃ bāṛe? — Where is your friend?"
    ],
    [
     "B",
     "ऊ तोहार लइका ह।",
     "Ū tohār laikā h. — He's your son."
    ]
   ],
   "qs": [
    {
     "q": "Which line asks respectfully about a daughter?",
     "a": [
      "the third line",
      "मैरी राउर धिया हइ का"
     ]
    },
    {
     "q": "How does the speaker describe him with respect?",
     "a": [
      "my husband"
     ]
    }
   ]
  },
  "text": {
   "title": "Advice to a reader",
   "kind": "Article",
   "paras": [
    [
     "रउआ आपन फ़्रीक्वेंट फ़्लायर एयरलाइन ध्यान से चुने के चाही। कौनों भी मामलन में, रउआ एयरलाइन में सीधे फोन करके बुक करे के होइ।",
     "Rauā āpn frīkveṃṭ flāyr eyralāin dhyān se cune ke cāhī. Kaunoṃ bhī māmlan meṃ, rauā eyralāin meṃ sīdhe phon karke buk kare ke hoi. — You should choose your Frequent Flyer airline in an alliance carefully. In all cases, you must book by phone directly with the airline."
    ],
    [
     "मैरी राउर धिया हइ का ? उहांके हमार पति हईं।",
     "Mairī rāur dhiyā hai kā ? Uhāṃke hamār pati haīṃ. — Is Mary your daughter? He is my husband."
    ],
    [
     "तोहार नाव का ह? तोहार इयार कहवां बाड़े?",
     "Tohār nāv kā h? Tohār iyār kahvāṃ bāṛe? — What is your name? Where is your friend?"
    ]
   ],
   "qs": [
    {
     "q": "What should the reader choose carefully?",
     "a": [
      "a Frequent Flyer airline",
      "the airline"
     ]
    },
    {
     "q": "How should the reader book?",
     "a": [
      "directly by phone with the airline"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are talking with a close friend and ask what his name is, using the informal form of your.",
    "criteria": [
     "Uses तोहार",
     "Does not use राउर",
     "Asks for the name"
    ],
    "model": [
     "तोहार नाव का ह?",
     "What is your name?"
    ],
    "evidence": [
     "तोहार नाव का ह?",
     "What is your name?"
    ]
   },
   {
    "prompt": "You are speaking to an elderly woman you respect and ask whether Mary is her daughter.",
    "criteria": [
     "Uses the respectful राउर",
     "Does not use तोहार",
     "Asks whether Mary is her daughter"
    ],
    "model": [
     "मैरी राउर धिया हइ का ?",
     "Is Mary your daughter?"
    ],
    "evidence": [
     "मैरी राउर धिया हइ का ?",
     "Is Mary your daughter?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures and trends: लगभग, कम से कम, गुना",
  "goal": "I can report numbers precisely with लगभग, करीब, कम से कम, अधिक, गुना and प्रतिशत.",
  "can": [
   "I can give an estimate with लगभग and करीब.",
   "I can state a minimum with कम से कम and a surplus with से अधिक.",
   "I can state a multiple with गुना and a share with प्रतिशत."
  ],
  "words": [
   [
    "लगभग",
    "about, nearly",
    "adv",
    "Lagbhag"
   ],
   [
    "करीब",
    "about, approximately",
    "adv",
    "Karīb"
   ],
   [
    "कम से कम",
    "at least",
    "phrase",
    "Kam se kam"
   ],
   [
    "अधिक",
    "more",
    "adj",
    "Adhik"
   ],
   [
    "गुना",
    "times, fold",
    "n",
    "Gunā"
   ],
   [
    "प्रतिशत",
    "percent",
    "n",
    "Pratiśt"
   ],
   [
    "संख्या",
    "number",
    "n",
    "Saṃkhyā"
   ],
   [
    "प्रदर्शनकारी",
    "protester",
    "n",
    "Pradrśankārī"
   ],
   [
    "इकट्ठा",
    "gathered",
    "adj",
    "Ikṭṭhā"
   ],
   [
    "निकालल",
    "removed",
    "v",
    "Nikāll"
   ],
   [
    "अर्थव्यवस्था",
    "economy",
    "n",
    "Arthvyavsthā"
   ],
   [
    "अध्यक्ष",
    "speaker, chair",
    "n",
    "Adhykṣ"
   ]
  ],
  "grammar": {
   "title": "Precise description of figures and trends",
   "summary": "बर्लिन में, पुलिस के अनुसार करीब 6,500 प्रदर्शनकारी इकट्ठा होके विरोध कइले रहे. gives an estimate (In Berlin, police estimated 6,500 protestors.).",
   "body": [
    "An estimate is marked by **करीब** or **लगभग** before the number: **बर्लिन में, पुलिस के अनुसार करीब 6,500 प्रदर्शनकारी इकट्ठा होके विरोध कइले रहे.** (In Berlin, police estimated 6,500 protestors.) and **ओ समय, ओ छेत्र में रहे वाला लगभग 100 लोगन के ओइजू से बहरा निकालल गइल.** (At the time, nearly 100 residents were evacuated from the area.)",
    "A minimum is marked by **कम से कम**: **मरे वालन के संख्या कम से कम 15 बा, आ ई संख्या बढ़ियो सकेला.** (The death toll is at least 15, a figure which is expected to rise.)",
    "A multiple uses **गुना** after the number: **ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा.** (Since then, China's economic size has grown by 90 times.) A share uses **प्रतिशत**: **सदन के पूर्व अमेरिकी अध्यक्ष न्यूट गिंगरिच 32 प्रतिशत के साथे दूसरा स्थान पर रहने.** (Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent.)",
    "More than a number is marked by **से अधिक**: **दुनिया में 5,000 से अधिक विभिन्न भासा बिया , जेकरा में 50 मिलियन भा उकरा से अधिका बोले वालन के 20 से अधिका भाषासामील बिया।** (The world has over 5,000 different languages, including more than twenty with 50 million or more speakers.) A duration is estimated the same way: **एमे से हर भटके वाला समय लगभग 17 दिन चलेला.** (Each of these nomadic rampages or marches lasts for approximately 17 days.)"
   ],
   "ex": [
    [
     "बर्लिन में, पुलिस के अनुसार करीब 6,500 प्रदर्शनकारी इकट्ठा होके विरोध कइले रहे.",
     "Barlin meṃ, pulis ke anusār karīb 6,500 pradrśankārī ikṭṭhā hoke virodh kaile rahe. — In Berlin, police estimated 6,500 protestors."
    ],
    [
     "ओ समय, ओ छेत्र में रहे वाला लगभग 100 लोगन के ओइजू से बहरा निकालल गइल.",
     "O samy, o chetr meṃ rahe vālā lagbhag 100 logn ke oijū se bahrā nikāll gail. — At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "मरे वालन के संख्या कम से कम 15 बा, आ ई संख्या बढ़ियो सकेला.",
     "Mare vāln ke saṃkhyā kam se kam 15 bā, ā ī saṃkhyā baṛhiyo sakelā. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा.",
     "Okāre bād se, cīn ke arthvyavsthā 90 gunā baṛhl bā. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "सदन के पूर्व अमेरिकी अध्यक्ष न्यूट गिंगरिच 32 प्रतिशत के साथे दूसरा स्थान पर रहने.",
     "Sadn ke pūrv amerikī adhykṣ nyūṭ giṃgric 32 pratiśt ke sāthe dūsrā sthān par rahne. — Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "एमे से हर भटके वाला समय लगभग 17 दिन चलेला.",
     "Eme se har bhaṭke vālā samy lagbhag 17 din calelā. — Each of these nomadic rampages or marches lasts for approximately 17 days."
    ]
   ],
   "drills": [
    [
     "Say in Bhojpuri: In Berlin, police estimated 6,500 protestors.",
     [
      "बर्लिन में, पुलिस के अनुसार करीब 6,500 प्रदर्शनकारी इकट्ठा होके विरोध कइले रहे."
     ]
    ],
    [
     "Say in Bhojpuri: At the time, nearly 100 residents were evacuated from the area.",
     [
      "ओ समय, ओ छेत्र में रहे वाला लगभग 100 लोगन के ओइजू से बहरा निकालल गइल."
     ]
    ],
    [
     "Say in Bhojpuri: The death toll is at least 15, a figure which is expected to rise.",
     [
      "मरे वालन के संख्या कम से कम 15 बा, आ ई संख्या बढ़ियो सकेला."
     ]
    ],
    [
     "Say in Bhojpuri: Since then, China's economic size has grown by 90 times.",
     [
      "ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा."
     ]
    ],
    [
     "Say in Bhojpuri: Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent.",
     [
      "सदन के पूर्व अमेरिकी अध्यक्ष न्यूट गिंगरिच 32 प्रतिशत के साथे दूसरा स्थान पर रहने."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reading out the figures",
   "lines": [
    [
     "A",
     "बर्लिन में, पुलिस के अनुसार करीब 6,500 प्रदर्शनकारी इकट्ठा होके विरोध कइले रहे.",
     "Barlin meṃ, pulis ke anusār karīb 6,500 pradrśankārī ikṭṭhā hoke virodh kaile rahe. — In Berlin, police estimated 6,500 protestors."
    ],
    [
     "B",
     "मरे वालन के संख्या कम से कम 15 बा, आ ई संख्या बढ़ियो सकेला.",
     "Mare vāln ke saṃkhyā kam se kam 15 bā, ā ī saṃkhyā baṛhiyo sakelā. — The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा.",
     "Okāre bād se, cīn ke arthvyavsthā 90 gunā baṛhl bā. — Since then, China's economic size has grown by 90 times."
    ],
    [
     "B",
     "सदन के पूर्व अमेरिकी अध्यक्ष न्यूट गिंगरिच 32 प्रतिशत के साथे दूसरा स्थान पर रहने.",
     "Sadn ke pūrv amerikī adhykṣ nyūṭ giṃgric 32 pratiśt ke sāthe dūsrā sthān par rahne. — Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "A",
     "ओ समय, ओ छेत्र में रहे वाला लगभग 100 लोगन के ओइजू से बहरा निकालल गइल.",
     "O samy, o chetr meṃ rahe vālā lagbhag 100 logn ke oijū se bahrā nikāll gail. — At the time, nearly 100 residents were evacuated from the area."
    ],
    [
     "B",
     "एमे से हर भटके वाला समय लगभग 17 दिन चलेला.",
     "Eme se har bhaṭke vālā samy lagbhag 17 din calelā. — Each of these nomadic rampages or marches lasts for approximately 17 days."
    ]
   ],
   "qs": [
    {
     "q": "Which phrase marks \"at least\" in the second line?",
     "a": [
      "कम से कम",
      "at least"
     ]
    },
    {
     "q": "What does गुना mean in the third line?",
     "a": [
      "times",
      "fold"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "बर्लिन में, पुलिस के अनुसार करीब 6,500 प्रदर्शनकारी इकट्ठा होके विरोध कइले रहे. मरे वालन के संख्या कम से कम 15 बा, आ ई संख्या बढ़ियो सकेला.",
     "Barlin meṃ, pulis ke anusār karīb 6,500 pradrśankārī ikṭṭhā hoke virodh kaile rahe. Mare vāln ke saṃkhyā kam se kam 15 bā, ā ī saṃkhyā baṛhiyo sakelā. — In Berlin, police estimated 6,500 protestors. The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा. सदन के पूर्व अमेरिकी अध्यक्ष न्यूट गिंगरिच 32 प्रतिशत के साथे दूसरा स्थान पर रहने.",
     "Okāre bād se, cīn ke arthvyavsthā 90 gunā baṛhl bā. Sadn ke pūrv amerikī adhykṣ nyūṭ giṃgric 32 pratiśt ke sāthe dūsrā sthān par rahne. — Since then, China's economic size has grown by 90 times. Former U.S. Speaker of the House Newt Gingrich came in second with 32 percent."
    ],
    [
     "ओ समय, ओ छेत्र में रहे वाला लगभग 100 लोगन के ओइजू से बहरा निकालल गइल. एमे से हर भटके वाला समय लगभग 17 दिन चलेला.",
     "O samy, o chetr meṃ rahe vālā lagbhag 100 logn ke oijū se bahrā nikāll gail. Eme se har bhaṭke vālā samy lagbhag 17 din calelā. — At the time, nearly 100 residents were evacuated from the area. Each of these nomadic rampages or marches lasts for approximately 17 days."
    ]
   ],
   "qs": [
    {
     "q": "How many protestors did the police estimate in Berlin?",
     "a": [
      "6,500"
     ]
    },
    {
     "q": "By how much has the economy grown?",
     "a": [
      "90 times"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short factual report of four to five sentences in Bhojpuri that gives figures: an estimate with करीब or लगभग, a minimum with कम से कम, a multiple with गुना and a share with प्रतिशत. Use only the patterns practised in this unit.",
   "sub": "A good answer states each number with its marker and says who or what the number describes.",
   "use": [
    "लगभग",
    "गुना",
    "प्रतिशत"
   ],
   "model": [
    "बर्लिन में, पुलिस के अनुसार करीब 6,500 प्रदर्शनकारी इकट्ठा होके विरोध कइले रहे. ओ समय, ओ छेत्र में रहे वाला लगभग 100 लोगन के ओइजू से बहरा निकालल गइल. मरे वालन के संख्या कम से कम 15 बा, आ ई संख्या बढ़ियो सकेला. ओकारे बाद से, चीन के अर्थव्यवस्था 90 गुना बढ़ल बा. सदन के पूर्व अमेरिकी अध्यक्ष न्यूट गिंगरिच 32 प्रतिशत के साथे दूसरा स्थान पर रहने.",
    "The model gives an estimate, a minimum, a multiple and a share in five attested sentences."
   ]
  }
 }
]);
