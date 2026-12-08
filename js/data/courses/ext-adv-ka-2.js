import { advBlock } from './_adv.js';

// Georgian B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KA_2 = advBlock('ka', 33, [
 {
  "level": "A1",
  "title": "არ ვარ, არ მაქვს: saying no",
  "goal": "Say that something is not so, that you do not have something, or that you decline, using არ and არა.",
  "can": [
   "I can negate a sentence by putting არ before the verb: მე არ ვარ ხნიერი.",
   "I can say I do not have something: მე არ მყავს მანქანა; შენ ფული არ გაქვს.",
   "I can decline politely with არა, მადლობა."
  ],
  "words": [
   [
    "არ",
    "not (before a verb)",
    "particle",
    "ar"
   ],
   [
    "არაა",
    "is not (short form)",
    "verb",
    "araa"
   ],
   [
    "ვერ",
    "cannot",
    "particle",
    "ver"
   ],
   [
    "არასდროს",
    "never",
    "adv",
    "arasdros"
   ],
   [
    "არავინ",
    "nobody",
    "pron",
    "aravin"
   ],
   [
    "ხნიერი",
    "old (of a person)",
    "adj",
    "khnieri"
   ],
   [
    "ძაღლი",
    "dog",
    "n",
    "ʒaɣli"
   ],
   [
    "შიგნით",
    "inside, in",
    "adv",
    "šignit"
   ],
   [
    "მანქანა",
    "car",
    "n",
    "mankana"
   ],
   [
    "დრო",
    "time",
    "n",
    "dro"
   ]
  ],
  "grammar": {
   "title": "Negation with არ",
   "summary": "Georgian negates with the particle არ before the verb: მე არ ვარ ძაღლი means “I am not a dog”.",
   "body": [
    "Put the particle **არ** directly before the verb to say “not”. Compare ტომი არ არის შიგნით (“Tom is not in”) with the plain sentence it negates: არ stands right in front of არის. The same happens with “to be” in the first person: **მე არ ვარ ხნიერი** (“I’m not old”).",
    "The short form **არაა** is არ არის run together: both **ეს არაა კარგი** and **ეს არ არის კარგი** are glossed “It’s not good”, so you will meet both and they mean the same.",
    "Negation also goes before the two verbs of “have”: **მე არ მყავს მანქანა** (“I have no car”, with მყავს for animate things and people) and **შენ ფული არ გაქვს** (“You don’t have money”, with გაქვს). Here არ comes directly before the verb, and the object comes first.",
    "A bare “no” is **არა**, as in **არა, მადლობა** (“No, thank you”). Do not confuse the answer არა with the particle არ that goes before a verb. For “never” the corpus has **არასდროს კვლავ** (“Never again”)."
   ],
   "ex": [
    [
     "მე არ ვარ ხნიერი.",
     "Me ar var khnieri. — I'm not old."
    ],
    [
     "ტომი არ არის შიგნით.",
     "T'omi ar aris shignit. — Tom's not in."
    ],
    [
     "ეს არაა კარგი.",
     "Es araa k'argi. — It's not good."
    ],
    [
     "მე არ მყავს მანქანა.",
     "Me ar mq'avs mankana. — I have no car."
    ],
    [
     "შენ ფული არ გაქვს.",
     "Shen puli ar gakvs. — You don't have money."
    ],
    [
     "არა, მადლობა.",
     "Ara, madloba. — No, thank you."
    ]
   ],
   "drills": [
    [
     "Say in Georgian: I’m not old.",
     [
      "მე არ ვარ ხნიერი."
     ]
    ],
    [
     "Say in Georgian: It’s not good.",
     [
      "ეს არაა კარგი.",
      "ეს არ არის კარგი."
     ]
    ],
    [
     "Say in Georgian: I have no car.",
     [
      "მე არ მყავს მანქანა."
     ]
    ],
    [
     "Say in Georgian: No, thank you.",
     [
      "არა, მადლობა."
     ]
    ],
    [
     "Say in Georgian: You don’t have money.",
     [
      "შენ ფული არ გაქვს."
     ]
    ],
    [
     "Say in Georgian: I’m not a dog.",
     [
      "მე არ ვარ ძაღლი.",
      "არ ვარ ძაღლი."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "No car, no time",
   "lines": [
    [
     "A",
     "სად არის შენი მანქანა, ტომ?",
     "Sad aris sheni mankana, t'om? — Where's your car, Tom?"
    ],
    [
     "B",
     "მე არ მყავს მანქანა.",
     "Me ar mq'avs mankana. — I have no car."
    ],
    [
     "A",
     "შენ ფული არ გაქვს?",
     "Shen puli ar gakvs? — Don't you have money?"
    ],
    [
     "B",
     "მე არ მაქვს დრო.",
     "Me ar makvs dro. — I have no time."
    ],
    [
     "A",
     "წასვლა არ გინდა?",
     "Ts'asvla ar ginda? — Don't you want to go?"
    ],
    [
     "B",
     "არა, მადლობა.",
     "Ara, madloba. — No, thank you."
    ],
    [
     "A",
     "ეს არ არის კარგი.",
     "Es ar aris k'argi. — It's not good."
    ],
    [
     "B",
     "მე ეს ვიცი.",
     "Me es vitsi. — I know this."
    ]
   ],
   "qs": [
    {
     "q": "Does Tom have a car?",
     "a": [
      "no",
      "he has no car"
     ]
    },
    {
     "q": "How does B answer the offer to go?",
     "a": [
      "no, thank you",
      "he says no thanks"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Georgian in which you say what you do not have and decline an offer, for example that you have no time and no car, and finish with a polite refusal. Use არ before each verb.",
   "sub": "Each sentence puts არ before the verb; the answer ends with არა, მადლობა.",
   "use": [
    "არ",
    "მანქანა"
   ],
   "model": [
    "მე არ მაქვს დრო. მე არ მყავს მანქანა. შენ ფული არ გაქვს. ეს არ არის კარგი. არა, მადლობა.",
    "Every verb is negated with არ placed directly before it, and the refusal closes the text."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Informal and polite address: ხარ and ხართ",
  "goal": "Choose between informal and polite forms of “you” when asking someone a question.",
  "can": [
   "I can ask a friend როგორ ხარ? and a stranger როგორ ხართ?.",
   "I can pair გინდა / გინდათ and ლაპარაკობ / ლაპარაკობთ for informal and polite register.",
   "I can use გეთაყვა and გთხოვ for a polite request."
  ],
  "words": [
   [
    "ხართ",
    "you are (polite or plural)",
    "verb",
    "khart"
   ],
   [
    "ლაპარაკობთ",
    "you speak (polite or plural)",
    "verb",
    "lap'arak'obt"
   ],
   [
    "ლაპარაკობ",
    "you speak (informal)",
    "verb",
    "lap'arak'ob"
   ],
   [
    "მუშაობთ",
    "you work (polite or plural)",
    "verb",
    "mushaobt"
   ],
   [
    "გქვიათ",
    "you are called (polite)",
    "verb",
    "gkviat"
   ],
   [
    "თქვენი",
    "your (polite or plural)",
    "pron",
    "tkveni"
   ],
   [
    "შენი",
    "your (informal)",
    "pron",
    "šeni"
   ],
   [
    "გთხოვ",
    "I ask you, please",
    "verb",
    "gtxov"
   ],
   [
    "სასმელი",
    "drink",
    "n",
    "sasmeli"
   ],
   [
    "ატაროთ",
    "that you (polite) wear",
    "verb",
    "at'arot"
   ]
  ],
  "grammar": {
   "title": "Register: informal ხარ, polite ხართ",
   "summary": "Georgian marks politeness with the pronoun and the verb ending: როგორ ხარ? to a friend, როგორ ხართ? to someone you address politely.",
   "body": [
    "Georgian has a binary politeness distinction in its pronouns: informal **შენ** against polite **თქვენ**. The verb follows: **როგორ ხარ?** and **როგორ ხართ?** are both glossed “How are you?”, the first for someone you are close to, the second with the polite ending **-თ**.",
    "The same -თ ending separates every pair in the corpus: **გინდა სასმელი?** and **გინდათ სასმელი?** (both “Want a drink?”), **ინგლისურად ლაპარაკობ?** and **ფრანგულად ლაპარაკობთ?** (“Do you speak English?” / “Do you speak French?”). The English gloss is the same, so the difference is register, not meaning.",
    "Possessives follow the same split: **შენი** (informal “your”) against **თქვენი** (polite or plural “your”), as in **გიყვართ თქვენი დედა?** (“Do you love your mother?”). Requests too: **გეთაყვა ნიღაბი ატარო** and **გეთაყვა ნიღაბი ატაროთ** are both “Please wear a mask”, the second with the polite ending.",
    "Note that -თ also marks a plural “you”, so a -თ form addressed to a group is not necessarily polite. Use the informal forms with friends and family and the -თ forms with strangers or people you want to show respect. The most formal verb, როგორ ბრძანდებით?, is taught in the B2 unit on formal address."
   ],
   "ex": [
    [
     "როგორ ხარ?",
     "Rogor khar? — How are you?"
    ],
    [
     "როგორ ხართ?",
     "Rogor khart? — How are you?"
    ],
    [
     "გინდა სასმელი?",
     "Ginda sasmeli? — Want a drink?"
    ],
    [
     "გინდათ სასმელი?",
     "Gindat sasmeli? — Want a drink?"
    ],
    [
     "ინგლისურად ლაპარაკობ?",
     "Inglisurad lap'arak'ob? — Do you speak English?"
    ],
    [
     "ფრანგულად ლაპარაკობთ?",
     "Prangulad lap'arak'obt? — Do you speak French?"
    ]
   ],
   "drills": [
    [
     "Ask a close friend in Georgian: How are you?",
     [
      "როგორ ხარ?"
     ]
    ],
    [
     "Ask a stranger politely in Georgian: How are you?",
     [
      "როგორ ხართ?"
     ]
    ],
    [
     "Ask a friend in Georgian: Want a drink?",
     [
      "გინდა სასმელი?"
     ]
    ],
    [
     "Ask a stranger politely in Georgian: Want a drink?",
     [
      "გინდათ სასმელი?"
     ]
    ],
    [
     "Ask a friend in Georgian: Do you speak English?",
     [
      "ინგლისურად ლაპარაკობ?"
     ]
    ],
    [
     "Ask a stranger politely in Georgian: Do you speak French?",
     [
      "ფრანგულად ლაპარაკობთ?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Meeting a stranger politely",
   "lines": [
    [
     "A",
     "გამარჯობა. როგორ ხართ?",
     "Gamarjoba. rogor khart? — Hello. How are you?"
    ],
    [
     "B",
     "კარგად ვარ.",
     "K'argad var. — I am well."
    ],
    [
     "A",
     "რა გქვიათ?",
     "Ra gkviat? — What's your name?"
    ],
    [
     "B",
     "ჩემი სახელია ჯეკი.",
     "Chemi sakhelia jek'i. — My name is Jack."
    ],
    [
     "A",
     "ფრანგულად ლაპარაკობთ?",
     "Prangulad lap'arak'obt? — Do you speak French?"
    ],
    [
     "B",
     "ინგლისურად ვლაპარაკობ.",
     "Inglisurad vlap'arak'ob. — I speak English."
    ],
    [
     "A",
     "გინდათ სასმელი?",
     "Gindat sasmeli? — Want a drink?"
    ],
    [
     "B",
     "კი! მადლობა.",
     "K'i! madloba. — Yes! Thank you."
    ]
   ],
   "qs": [
    {
     "q": "How does A address B: informally or politely?",
     "a": [
      "politely",
      "with the polite -თ forms"
     ]
    },
    {
     "q": "What does A offer at the end?",
     "a": [
      "a drink"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You meet an elderly stranger at a reception and want to ask how they are.",
    "criteria": [
     "Uses the polite -თ ending ხართ",
     "Does not use informal ხარ"
    ],
    "model": [
     "როგორ ხართ?",
     "How are you?"
    ],
    "evidence": [
     "როგორ ხართ?",
     "How are you? (polite form)"
    ]
   },
   {
    "prompt": "You offer a drink to a close friend at home.",
    "criteria": [
     "Uses the informal form გინდა",
     "Does not use the polite -თ ending"
    ],
    "model": [
     "გინდა სასმელი?",
     "Want a drink?"
    ],
    "evidence": [
     "გინდათ სასმელი?",
     "Want a drink? (the polite counterpart)"
    ]
   },
   {
    "prompt": "You ask a stranger at a conference whether they speak French.",
    "criteria": [
     "Uses ლაპარაკობთ with the polite -თ",
     "Asks with a question intonation"
    ],
    "model": [
     "ფრანგულად ლაპარაკობთ?",
     "Do you speak French?"
    ],
    "evidence": [
     "ფრანგულად ლაპარაკობთ?",
     "Do you speak French?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "ვაზა მან გატეხა: focus before the verb",
  "goal": "Highlight the word you want to stress by placing it directly before the verb.",
  "can": [
   "I can focus the doer: ვაზა მან გატეხა.",
   "I can focus the time: ალისა კონცერტზე გუშინ წავიდა.",
   "I can ask who did something with ეს ვინ გააკეთა?."
  ],
  "words": [
   [
    "ვაზა",
    "vase",
    "n",
    "vaza"
   ],
   [
    "გატეხა",
    "broke",
    "verb",
    "gat'ekha"
   ],
   [
    "კონცერტზე",
    "to the concert",
    "n",
    "k'ontsert'ze"
   ],
   [
    "ზუსტად",
    "exactly",
    "adv",
    "zusṭad"
   ],
   [
    "პერიოდში",
    "in the period",
    "n",
    "p'eriodshi"
   ],
   [
    "გადავიდა",
    "passed over, moved",
    "verb",
    "gadavida"
   ],
   [
    "სტატუსი",
    "status",
    "n",
    "sṭaṭusi"
   ],
   [
    "ფინალური",
    "final",
    "adj",
    "pinaluri"
   ],
   [
    "მატჩი",
    "match",
    "n",
    "maṭči"
   ],
   [
    "ბეჭედი",
    "ring",
    "n",
    "bech'edi"
   ]
  ],
  "grammar": {
   "title": "Emphasis: the focused word before the verb",
   "summary": "To stress one part of the sentence, Georgian puts it right before the verb: ვაზა მან გატეხა is “It was him who broke the vase”.",
   "body": [
    "The documented basic word order of Georgian is SOV, and subject pronouns can stand in different positions. In emphasis the corpus shows a clear pattern: the word that English highlights with “It was … who/that” stands immediately before the verb. In **ვაზა მან გატეხა** (“It was him who broke the vase”) the doer **მან** sits right before **გატეხა**.",
    "The same works for time: **ალისა კონცერტზე გუშინ წავიდა** is glossed “It was yesterday that Alice went to a concert”, and **გუშინ** stands directly before **წავიდა**. In the formal example **ზუსტად ამ პერიოდში გადავიდა …** (“It was at this time that the transfer … was made”) the stressed phrase **ზუსტად ამ პერიოდში** opens the sentence directly before **გადავიდა**.",
    "Question words behave alike: **ეს ვინ გააკეთა?** (“Who did this?”) puts ვინ right before the verb, in line with the documented fact that Georgian question words are not required to be sentence-initial.",
    "Emphasis can also be lexical: **მე თვითონ ვუთხარი მას** is “I told him myself”, with თვითონ marking the speaker. Use these patterns in argument and narrative to answer a claim: first the corrected word, then the verb."
   ],
   "ex": [
    [
     "ვაზა მან გატეხა.",
     "Vaza man gat'ekha. — It was him who broke the vase."
    ],
    [
     "ალისა კონცერტზე გუშინ წავიდა.",
     "Alisa k'ontsert'ze gushin ts'avida. — It was yesterday that Alice went to a concert."
    ],
    [
     "ზუსტად ამ პერიოდში გადავიდა მოდის დედაქალაქის სტატუსი კონსტანტინოპოლიდან პარიზზე.",
     "Zust'ad am p'eriodshi gadavida modis dedakalakis st'at'usi k'onst'ant'inop'olidan p'arizze. — It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made."
    ],
    [
     "ეს ვინ გააკეთა?",
     "Es vin gaak'eta? — Who did this?"
    ],
    [
     "მე თვითონ ვუთხარი მას.",
     "Me tviton vutkhari mas. — I told him myself."
    ]
   ],
   "drills": [
    [
     "Say in Georgian, stressing who did it: It was him who broke the vase.",
     [
      "ვაზა მან გატეხა."
     ]
    ],
    [
     "Say in Georgian, stressing when: It was yesterday that Alice went to a concert.",
     [
      "ალისა კონცერტზე გუშინ წავიდა."
     ]
    ],
    [
     "Say in Georgian: Who did this?",
     [
      "ეს ვინ გააკეთა?"
     ]
    ],
    [
     "Say in Georgian: I told him myself.",
     [
      "მე თვითონ ვუთხარი მას."
     ]
    ],
    [
     "Say in Georgian, stressing the time: It was at this time that the transfer of the title of Fashion Capital from Constantinople to Paris was made.",
     [
      "ზუსტად ამ პერიოდში გადავიდა მოდის დედაქალაქის სტატუსი კონსტანტინოპოლიდან პარიზზე."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who broke the vase?",
   "lines": [
    [
     "A",
     "ეს ვინ გააკეთა?",
     "Es vin gaak'eta? — Who did this?"
    ],
    [
     "B",
     "ვაზა მან გატეხა.",
     "Vaza man gat'ekha. — It was him who broke the vase."
    ],
    [
     "A",
     "როდის მოხდა ეს?",
     "Rodis mokhda es? — When did this happen?"
    ],
    [
     "B",
     "გუშინ მოხდა ეს.",
     "Gushin mokhda es. — It happened yesterday."
    ],
    [
     "A",
     "ალისა კონცერტზე გუშინ წავიდა.",
     "Alisa k'ontsert'ze gushin ts'avida. — It was yesterday that Alice went to a concert."
    ],
    [
     "B",
     "მე თვითონ ვუთხარი მას.",
     "Me tviton vutkhari mas. — I told him myself."
    ],
    [
     "A",
     "მე ეს ვიცი.",
     "Me es vitsi. — I know this."
    ],
    [
     "B",
     "რა თქმა უნდა!",
     "Ra tkma unda! — Of course!"
    ]
   ],
   "qs": [
    {
     "q": "Who broke the vase?",
     "a": [
      "he did",
      "the person B points to"
     ]
    },
    {
     "q": "When did it happen?",
     "a": [
      "yesterday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Someone has made wrong claims about who did something and when. Write a message of 120–150 words in Georgian in which you correct them by placing the corrected word directly before the verb: say who broke something, when someone went to a concert, and add that you told the person yourself.",
   "sub": "The focused word stands right before the verb in each sentence; the model also uses თვითონ for “myself”.",
   "use": [
    "ვაზა"
   ],
   "model": [
    "ანა, გუშინ შენი წერილი წავიკითხე და ძალიან მიკვირს. შენ წერ, რომ ვაზა ტომმა გატეხა. ეს სიმართლე არ არის. ტომი იმ დღეს ჩვენთან არ იყო. ვაზა გიორგიმ გატეხა. ის ოთახში ბურთს თამაშობდა, ვაზა კი მაგიდაზე იდგა. მე ეს ჩემი თვალით დავინახე. შენ ასევე წერ, რომ ალისა კონცერტზე შაბათს წავიდა. არც ეს არის სწორი. ალისა კონცერტზე კვირას წავიდა. შაბათს ის მთელი დღე სახლში იყო და სწავლობდა. ბილეთი მან მხოლოდ კვირას დილით იყიდა. ბოლოს, შენ ფიქრობ, რომ ტომს ეს ამბავი მარიამ უთხრა. არა, ტომს ეს მე თვითონ ვუთხარი. გუშინ საღამოს დავურეკე და შენი წერილი წავუკითხე. ის შენზე გაბრაზებული არ არის, მაგრამ ძალიან ეწყინა, რომ ჯერ მას არ ჰკითხე. გთხოვ, დღეს დაურეკე და ბოდიში მოუხადე. სხვა დროს ჯერ მე მკითხე და მხოლოდ მერე დაწერე, ვინ რა გააკეთა.",
    "Each correction puts the corrected word directly before the verb: გიორგიმ გატეხა, კვირას წავიდა, მე თვითონ ვუთხარი."
   ]
  }
 }
]);
