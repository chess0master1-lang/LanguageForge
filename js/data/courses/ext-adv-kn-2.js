import { advBlock } from './_adv.js';

// Kannada B1–C2 depth block: 2 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KN_2 = advBlock('kn', 32, [
 {
  "level": "A1",
  "title": "Saying no: ಅಲ್ಲ, ಇಲ್ಲ, ಏನೂ and ಯಾರೂ",
  "goal": "Deny what something is with ಅಲ್ಲ, say that something is absent or did not happen with ಇಲ್ಲ, and say “nothing” and “no one”.",
  "can": [
   "Say ಬಾದಲಿಯಲ್ಲಿ ಏನೂ ಇಲ್ಲ (There’s nothing in the bucket)",
   "Say ಯಾರೂ ಇರಲಿಲ್ಲ (No one was there) and ಅವನ ಹೆಸರು ಗೊತ್ತಿಲ್ಲ (I don’t know his name)",
   "Say ನನ್ನದಲ್ಲ (not mine) and ನಾನು ಶ್ರೀಮಂತ ಅಲ್ಲ (I am not rich)"
  ],
  "words": [
   [
    "ಅಲ್ಲ",
    "is not (before nothing; after the noun)",
    "particle",
    "alla"
   ],
   [
    "ಏನೂ",
    "nothing, anything",
    "pron",
    "ēnū"
   ],
   [
    "ಯಾರೂ",
    "no one, anyone",
    "pron",
    "yārū"
   ],
   [
    "ಗೊತ್ತಿಲ್ಲ",
    "don’t know",
    "phrase",
    "gottilla"
   ],
   [
    "ಶ್ರೀಮಂತ",
    "rich",
    "adj",
    "śrīmanta"
   ],
   [
    "ಪರಿಹಾರ",
    "solution",
    "n",
    "parihāra"
   ],
   [
    "ಕ್ಷಮೆಯು",
    "the excuse, forgiveness",
    "n",
    "kṣameyu"
   ],
   [
    "ಕನ್ನಡಕ",
    "glasses, spectacles",
    "n",
    "kannaḍaka"
   ],
   [
    "ಜೊತೆ",
    "with",
    "postp",
    "jote"
   ],
   [
    "ಬಾದಲಿಯಲ್ಲಿ",
    "in the bucket",
    "n",
    "bādaliyalli"
   ],
   [
    "ನನ್ನದಲ್ಲ",
    "is not mine",
    "phrase",
    "nannadalla"
   ],
   [
    "ಇರಲಿಲ್ಲ",
    "was not there",
    "v",
    "iralilla"
   ]
  ],
  "grammar": {
   "title": "Negation: ಅಲ್ಲ for “is not” and ಇಲ್ಲ for “there is no”",
   "summary": "Kannada has two basic negatives: ಅಲ್ಲ after a noun or adjective (ನಾನು ಶ್ರೀಮಂತ ಅಲ್ಲ, “I am not rich”) and ಇಲ್ಲ for absence and for negative verbs (ಬಾದಲಿಯಲ್ಲಿ ಏನೂ ಇಲ್ಲ, “There’s nothing in the bucket”).",
   "body": [
    "Use **ಅಲ್ಲ** to deny what a person or thing is. It comes after the noun or adjective, where English would put “is not”: ನಾನು ಶ್ರೀಮಂತ **ಅಲ್ಲ** (I am not rich). There is no separate word for “am” in the positive sentence, so the negative is simply the description plus ಅಲ್ಲ.",
    "Use **ಇಲ್ಲ** for “there is not” and for negative verbs. In the examples it ends the sentence: ಬಾದಲಿಯಲ್ಲಿ ಏನೂ **ಇಲ್ಲ** (There’s nothing in the bucket) and ಮೂರ್ಖತನಕ್ಕೆ ಯಾವ ಕ್ಷಮೆಯು **ಇಲ್ಲ** (Stupidity is no excuse). In the past it becomes **ಇರಲಿಲ್ಲ**: ಒಳಗಡೆ ಯಾರೂ **ಇರಲಿಲ್ಲ** (No one was inside). After a verb ending in -ಲೇ it denies an action: ಸಾಮಿ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲೇ **ಇಲ್ಲ** (Sami never talked to me). ಇಲ್ಲವೇ ಇಲ್ಲ adds emphasis: ಅದು ಪರಿಹಾರ **ಇಲ್ಲವೇ ಇಲ್ಲ** (That’s not really a solution).",
    "**ಏನೂ** (“nothing”) and **ಯಾರೂ** (“no one”) are the question words ಏನು and ಯಾರು with the ending -ಊ, and they always go with a negative: ಏನೂ ಇಲ್ಲ, ಯಾರೂ ಇರಲಿಲ್ಲ. “Not mine” says what something is not, so it takes ಅಲ್ಲ, joined to the possessive pronoun (ನನ್ನದು + ಅಲ್ಲ): ಇದು ಟಾಮಿನ ಕನ್ನಡಕ, **ನನ್ನದಲ್ಲ** (These are Tom’s glasses, not mine). “Do not know” is **ಗೊತ್ತಿಲ್ಲ**: ಅವನ ಹೆಸರು **ಗೊತ್ತಿಲ್ಲ** (I don’t know his name)."
   ],
   "ex": [
    [
     "ನಾನು ಶ್ರೀಮಂತ ಅಲ್ಲ",
     "nānu śrīmanta alla. — I am not rich."
    ],
    [
     "ಸಾಮಿ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲೇ ಇಲ್ಲ.",
     "sāmi nanna jote mātāḍalē illa. — Sami never talked to me."
    ],
    [
     "ಅದು ಪರಿಹಾರ ಇಲ್ಲವೇ ಇಲ್ಲ.",
     "adu parihāra illavē illa. — That's not really a solution."
    ],
    [
     "ಬಾದಲಿಯಲ್ಲಿ ಏನೂ ಇಲ್ಲ.",
     "bādaliyalli ēnū illa. — There's nothing in the bucket."
    ],
    [
     "ಅಪಾರ್ಟ್‍ಮೆಂಟ್‌ನ ಒಳಗಡೆ  ಯಾರೂ ಇರಲಿಲ್ಲ.",
     "apārṭmeṇṭna oḷagaḍe yārū iralilla. — No one was inside the apartment."
    ],
    [
     "ಇದು ಟಾಮಿನ ಕನ್ನಡಕ, ನನ್ನದಲ್ಲ.",
     "idu ṭāmina kannaḍaka, nannadalla. — These are Tom's glasses, not mine."
    ],
    [
     "ಅವನ ಹೆಸರು ಗೊತ್ತಿಲ್ಲ.",
     "avana hesaru gottilla. — I don't know his name."
    ]
   ],
   "drills": [
    [
     "Say in Kannada: “There’s nothing in the bucket.”",
     [
      "ಬಾದಲಿಯಲ್ಲಿ ಏನೂ ಇಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: “No one was inside the apartment.”",
     [
      "ಅಪಾರ್ಟ್‍ಮೆಂಟ್‌ನ ಒಳಗಡೆ  ಯಾರೂ ಇರಲಿಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: “I don’t know his name.”",
     [
      "ಅವನ ಹೆಸರು ಗೊತ್ತಿಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: “These are Tom’s glasses, not mine.”",
     [
      "ಇದು ಟಾಮಿನ ಕನ್ನಡಕ, ನನ್ನದಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: “That’s not really a solution.”",
     [
      "ಅದು ಪರಿಹಾರ ಇಲ್ಲವೇ ಇಲ್ಲ."
     ]
    ],
    [
     "Say in Kannada: “Sami never talked to me.”",
     [
      "ಸಾಮಿ ನನ್ನ ಜೊತೆ ಮಾತಾಡಲೇ ಇಲ್ಲ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ಇಲ್ಲ",
   "lines": [
    [
     "A",
     "ಪುಸ್ತಕ ಎಲ್ಲಿದೆ?",
     "pustaka ellide? — Where is the book?"
    ],
    [
     "B",
     "ಬಾದಲಿಯಲ್ಲಿ ಏನೂ ಇಲ್ಲ.",
     "bādaliyalli ēnū illa. — There's nothing in the bucket."
    ],
    [
     "A",
     "ಈ ಕಾರ್ ನಿಮ್ಮದ?",
     "ī kār nimmada? — Is this your car?"
    ],
    [
     "B",
     "ಇಲ್ಲ, ನನ್ನದಲ್ಲ.",
     "illa, nannadalla. — No, it is not mine."
    ],
    [
     "A",
     "ನಿನಗೆ ನೆನಪಿದೆಯಾ?",
     "ninage nenapideyā? — Do you remember?"
    ],
    [
     "B",
     "ಅವನ ಹೆಸರು ಗೊತ್ತಿಲ್ಲ.",
     "avana hesaru gottilla. — I don't know his name."
    ]
   ],
   "qs": [
    {
     "q": "What is in the bucket?",
     "a": [
      "Nothing"
     ]
    },
    {
     "q": "Does B know his name?",
     "a": [
      "No",
      "No, B does not know his name"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about things that are absent or that you do not know: say that there is nothing somewhere, that no one was there, that something is not yours and that you do not know a name. Use at least two words from the list.",
   "sub": "A good answer uses ಇಲ್ಲ for absence (with ಏನೂ or ಯಾರೂ), ನನ್ನದಲ್ಲ for “not mine” and ಗೊತ್ತಿಲ್ಲ for “I don’t know”.",
   "use": [
    "ಗೊತ್ತಿಲ್ಲ"
   ],
   "model": [
    "ಬಾಟಲಿಯಲ್ಲಿ ಏನೂ ಇಲ್ಲ. ಮನೆಯ ಒಳಗಡೆ ಯಾರೂ ಇರಲಿಲ್ಲ. ಇದು ಟಾಮಿನ ಕನ್ನಡಕ, ನನ್ನದಲ್ಲ. ಅಲ್ಲಿ ಒಬ್ಬ ಹುಡುಗ ಇದ್ದಾನೆ. ಅವನ ಹೆಸರು ಗೊತ್ತಿಲ್ಲ.",
    "The model uses ಇಲ್ಲ with ಏನೂ and ಯಾರೂ for absence and ಗೊತ್ತಿಲ್ಲ for “I don’t know”. For “not mine” it uses ನನ್ನದಲ್ಲ, the standard form with ಅಲ್ಲ; you may also meet ನನ್ನದಲ್ಲ in this unit."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Naming and defining: ಎಂದು ಕರೆ-, ಎಂಬ and ಎಂಬುದು",
  "goal": "Name or define something in formal writing with ಎಂದು ಕರೆ-, ಎಂದು ಹೆಸರಿಡು, ಎಂಬ and ಎಂಬುದು.",
  "can": [
   "Say ಪ್ರಭೇಧೀಕರಣ ಎಂದು ಕರೆಯುತ್ತೇವೆ (we call it speciation)",
   "Introduce a named thing with ಎಚ್5ಎನ್1 ಎಂಬ … (a … called H5N1)",
   "State what something is with ಎನ್ಸೆಲಾಡಸ್ ಎಂಬುದು … (Enceladus is …)"
  ],
  "words": [
   [
    "ಕರೆದರು",
    "called (they, past)",
    "v",
    "karedaru"
   ],
   [
    "ಕರೆಯುತ್ತೇವೆ",
    "we call",
    "v",
    "kareyuttēve"
   ],
   [
    "ಎಂಬುದು",
    "the thing named; “is”",
    "particle",
    "eṁbudu"
   ],
   [
    "ಎಂಬ",
    "called, named",
    "particle",
    "eṁba"
   ],
   [
    "ಹೆಸರನ್ನು",
    "the name (object)",
    "n",
    "hesarannu"
   ],
   [
    "ಇಟ್ಟಿತು",
    "put, gave (a name)",
    "v",
    "iṭṭitu"
   ],
   [
    "ಪ್ರಕ್ರಿಯೆಯನ್ನು",
    "the process (object)",
    "n",
    "prakriyeyannu"
   ],
   [
    "ಪ್ರಭೇಧೀಕರಣ",
    "speciation",
    "n",
    "prabhēdhīkaraṇa"
   ],
   [
    "ಇದರರ್ಥ",
    "this means",
    "phrase",
    "idarartha"
   ],
   [
    "ಗುರು",
    "guru, teacher",
    "n",
    "guru"
   ],
   [
    "ರಹಸ್ಯ",
    "secret",
    "adj",
    "rahasya"
   ],
   [
    "ದಾಳಿಗೆ",
    "to the attack",
    "n",
    "dāḷige"
   ],
   [
    "ಪ್ರತಿಫಲಿತ",
    "reflective",
    "adj",
    "pratiphalita"
   ],
   [
    "ಸಿಖ್ಖರು",
    "the Sikhs",
    "n",
    "sikkharu"
   ]
  ],
  "grammar": {
   "title": "Naming and defining with ಎಂದು ಕರೆ-, ಎಂಬ and ಎಂಬುದು",
   "summary": "To name something, quote the name and add ಎಂದು ಕರೆ- (ಪ್ರಭೇಧೀಕರಣ ಎಂದು ಕರೆಯುತ್ತೇವೆ, “we call it speciation”); to label a noun, put ಎಂಬ in front of it.",
   "body": [
    "You already know ಎಂದು as the marker that closes a report (… ಎಂದು ಹೇಳಿದೆ). Followed by the verb **ಕರೆ-** (“to call”), the same ಎಂದು attaches a name to a thing: ನಾವು ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪ್ರಭೇಧೀಕರಣ **ಎಂದು ಕರೆಯುತ್ತೇವೆ** (We call this process speciation) and ಸಿಖ್ಖರು ತಮ್ಮ … ಗುರುಮತ **ಎಂದು ಕರೆದರು** (Sikhs call their religion Gurmat). Order: thing (with -ಅನ್ನು) + name + ಎಂದು + ಕರೆ-.",
    "To give a code-name or label, **ಎಂದು ಹೆಸರನ್ನು ಇಟ್ಟಿತು** works the same way: ಜರ್ಮನಿಯು ಈ ದಾಳಿಗೆ “ಅಪರೇಷನ್ ಸೀಲಯನ್” **ಎಂದು** ರಹಸ್ಯ **ಹೆಸರನ್ನು ಇಟ್ಟಿತು** (Germany code-named the attack “Operation Sealion”). The name is quoted first and ಎಂದು follows it.",
    "Inside a noun phrase, **ಎಂಬ** means “called”, and it stands directly after the name: ಎಚ್5ಎನ್1 **ಎಂಬ** … ಹಕ್ಕಿ ಜ್ವರದ ಎಳೆಯು (the bird-flu strain called H5N1). At the end of a definition, **ಎಂಬುದು** points back to the name and says what it is: ಎನ್ಸೆಲಾಡಸ್ **ಎಂಬುದು** ಅತ್ಯಂತ ಹೆಚ್ಚು ಪ್ರತಿಫಲಿತ ವಸ್ತುವಾಗಿದ್ದು … (Enceladus is the most reflective object …). The speciation passage adds ಹೊಸ ಪ್ರಭೇಧಗಳ ರಚನೆ **ಎಂಬುದು** ಇದರರ್ಥ (it means the formation of new species)."
   ],
   "ex": [
    [
     "ಸಿಖ್ಖರು ತಮ್ಮ ಧರ್ವಮನ್ನು ಗುರುಮತ ಎಂದು ಕರೆದರು. ಪಂಜಾಬಿಯಲ್ಲಿ ಇದಕ್ಕೆ \"ಗುರುವಿನ ವಿಧಾನ\" ಎಂದು ಅರ್ಥವಿದೆ. ಎಲ್ಲ ಭಾರತೀಯ ಧರ್ಮಗಳಲ್ಲೂ ಗುರು ಮೂಲಭೂತ ಅಂಶವಾಗಿದೆ. ಆದರೆ ಸಿಖ್ಖರಲ್ಲಿ ಸಿಖ್ಖರ ನಂಬಿಕೆಗಳ ಮೂಲದ ರೂಪದಷ್ಟು ಪ್ರಾಮುಖ್ಯತೆಯನ್ನು ಇದು ಪಡೆದಿದೆ.",
     "siṣkaru tamma dharmavannu gurumata eṁdu karedaru. paṁjābiyalli idakke “guruvina vidhāna” eṁdu arthavide. ella bhāratīya dharmagaḷallū guru mūlabhūta aṁśavāgide. ādare siṣkaralli siṣkara naṁbikegaḷa mūlada rūpadaṣṭu prāmukhyateyannu idu paḍedide. — Sikhs call their religion Gurmat, which is Punjabi for \"way of the guru\". The guru is a fundamental aspect of all Indian religions but in Sikhism has taken on an importance that forms the core of Sikh beliefs."
    ],
    [
     "ನಾವು ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪ್ರಭೇಧೀಕರಣ ಎಂದು ಕರೆಯುತ್ತೇವೆ, ಹೊಸ ಪ್ರಭೇಧಗಳ ರಚನೆ ಎಂಬುದು ಇದರರ್ಥ. ಪ್ರಭೇಧೀಕರಣವು ಒಂದು ಅನಿವಾರ್ಯ ಪ್ರಕ್ರಿಯೆಯಾಗಿದೆ ಮತ್ತು ವಿಕಸನದ ಪ್ರಮುಖ ಭಾಗವಾಗಿದೆ.",
     "nāvu ī prakriyeyannu prabhēdhīkaraṇa eṁdu kareyuttēve, hosa prabhēdhagaḷa racane eṁbudu idarartha. prabhēdhīkaraṇavu oṁdu anivārya prakriyeyāgide mattu vikasanada pramukha bhāgavāgide. — We call this process speciation, which just means the formation of new species. Speciation is an unavoidable consequence and a very important part of evolution."
    ],
    [
     "ಜರ್ಮನಿಯು ಈ ದಾಳಿಗೆ  \"ಅಪರೇಷನ್ ಸೀಲಯನ್\" ಎಂದು ರಹಸ್ಯ  ಹೆಸರನ್ನು ಇಟ್ಟಿತು. ಡನ್ ಕಿರ್ಕ್ ನಿಂದ   ಬ್ರಿಟಿಷ್ ಸೈನ್ಯ  ಸ್ಥಳಾಂತರಗೊಂಡಾಗ  ಬಹಳಷ್ಟು  ಭಾರಿ ಶಸ್ತ್ರಾಸ್ತ್ರಗಳು ಹಾಗೂ ಸರಬರಾಜುಗಳು ಕಳೆದುಹೋದವು, ಹೀಗಾಗಿ ಸೇನೆಯು ತುಂಬಾ ದುರ್ಬಲವಾಗಿತ್ತು.",
     "jarmaniyu ī dāḷige “apareṣan sīlayan” eṁdu rahasya hesarannu iṭṭitu. ḍan kirk niṁda briṭiṣ sainya sthaḷāṁtaragoṁḍāga bahaḷaṣṭu bhāri śastrāstragaḷu hāgū sarabarājugaḷu kaḷedūhōdavu, hīgāgi sēneyu tuṁbā durbalavāgittu. — Germany code-named the attack “Operation Sealion”. Most of the British Army's heavy weapons and supplies had been lost when it evacuated from Dunkirk, so the army was fairly weak."
    ],
    [
     "ಎಚ್‌5ಎನ್‌1 ಎಂಬ ವಿಚಿತ್ರವಾದ, ಮಾನವರಿಗೆ ಮಾರಣಾಂತಿಕವಾದ ಹಕ್ಕಿ ಜ್ವರದ ಎಳೆಯು ಫ್ರಾನ್ಸ್‌ನ ಪೂರ್ವದಲ್ಲಿನ ಲ್ಯಾನ್‌ ಬಳಿಯ ಮಾರ್ಶ್‌ಲ್ಯಾಂಡ್‌ನಲ್ಲಿನ ಸೋಮವಾರ ಕಂಡುಬಂದ ಸತ್ತ ಕಾಡು ಬಾತುಕೋಳಗೆ ಬಾಧಿಸಿರುವುದಾಗಿ ದೃಢೀಕರಿಸಲಾಗಿದೆ.",
     "eca 5 en 1 eṁba vicitravāda, mānavarige māraṇāṁtikavāda hakki jvarada eḷeyu phrāns‌na pūrvadallina lyān baḷiya mārṣlyāṁḍnallina sōmavāra kaṁḍubaṁda satta kāḍu bātukōḷage bādhisiruvudāgi dṛḍhīkarisalāgide. — The strain of bird flu lethal to humans, H5N1, has been confirmed to have infected a dead wild duck, found on Monday, in marshland near Lyon in the east of France."
    ],
    [
     "ಸೌರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಎನ್ಸೆಲಾಡಸ್‌ ಎಂಬುದು ಅತ್ಯಂತ ಹೆಚ್ಚು ಪ್ರತಿಫಲಿತ ವಸ್ತುವಾಗಿದ್ದು, ತನ್ನ ಮೇಲೆ ಬೀಳುವ ಸುಮಾರು ಶೇಕಡಾ 90 ರಷ್ಟು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ.",
     "saura vyavastheyalli ensēlaḍas eṁbudu atyaṁta heccu pratiphalita vastuvāgiddu, tanna mēle bīḷuva sumāru śēkaḍā 90 raṣṭu sūryana beḷakannu pratiphalisuttade. — Enceladus is the most reflective object in the solar system, reflecting about 90 percent of the sunlight that hits it."
    ]
   ],
   "drills": [
    [
     "Give the sentence that says “We call this process speciation”.",
     [
      "ನಾವು ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪ್ರಭೇಧೀಕರಣ ಎಂದು ಕರೆಯುತ್ತೇವೆ, ಹೊಸ ಪ್ರಭೇಧಗಳ ರಚನೆ ಎಂಬುದು ಇದರರ್ಥ. ಪ್ರಭೇಧೀಕರಣವು ಒಂದು ಅನಿವಾರ್ಯ ಪ್ರಕ್ರಿಯೆಯಾಗಿದೆ ಮತ್ತು ವಿಕಸನದ ಪ್ರಮುಖ ಭಾಗವಾಗಿದೆ."
     ]
    ],
    [
     "Give the sentence in which Sikhs call their religion Gurmat.",
     [
      "ಸಿಖ್ಖರು ತಮ್ಮ ಧರ್ವಮನ್ನು ಗುರುಮತ ಎಂದು ಕರೆದರು. ಪಂಜಾಬಿಯಲ್ಲಿ ಇದಕ್ಕೆ \"ಗುರುವಿನ ವಿಧಾನ\" ಎಂದು ಅರ್ಥವಿದೆ. ಎಲ್ಲ ಭಾರತೀಯ ಧರ್ಮಗಳಲ್ಲೂ ಗುರು ಮೂಲಭೂತ ಅಂಶವಾಗಿದೆ. ಆದರೆ ಸಿಖ್ಖರಲ್ಲಿ ಸಿಖ್ಖರ ನಂಬಿಕೆಗಳ ಮೂಲದ ರೂಪದಷ್ಟು ಪ್ರಾಮುಖ್ಯತೆಯನ್ನು ಇದು ಪಡೆದಿದೆ."
     ]
    ],
    [
     "Give the sentence in which Germany code-names the attack “Operation Sealion”.",
     [
      "ಜರ್ಮನಿಯು ಈ ದಾಳಿಗೆ  \"ಅಪರೇಷನ್ ಸೀಲಯನ್\" ಎಂದು ರಹಸ್ಯ  ಹೆಸರನ್ನು ಇಟ್ಟಿತು. ಡನ್ ಕಿರ್ಕ್ ನಿಂದ   ಬ್ರಿಟಿಷ್ ಸೈನ್ಯ  ಸ್ಥಳಾಂತರಗೊಂಡಾಗ  ಬಹಳಷ್ಟು  ಭಾರಿ ಶಸ್ತ್ರಾಸ್ತ್ರಗಳು ಹಾಗೂ ಸರಬರಾಜುಗಳು ಕಳೆದುಹೋದವು, ಹೀಗಾಗಿ ಸೇನೆಯು ತುಂಬಾ ದುರ್ಬಲವಾಗಿತ್ತು."
     ]
    ],
    [
     "Give the sentence that says Enceladus is the most reflective object in the solar system.",
     [
      "ಸೌರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಎನ್ಸೆಲಾಡಸ್‌ ಎಂಬುದು ಅತ್ಯಂತ ಹೆಚ್ಚು ಪ್ರತಿಫಲಿತ ವಸ್ತುವಾಗಿದ್ದು, ತನ್ನ ಮೇಲೆ ಬೀಳುವ ಸುಮಾರು ಶೇಕಡಾ 90 ರಷ್ಟು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತದೆ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "ಏನದು?",
   "lines": [
    [
     "A",
     "ಏನದು?",
     "ēnadu? — What is that?"
    ],
    [
     "B",
     "ಇದು ಟಾಮಿನ ಕನ್ನಡಕ, ನನ್ನದಲ್ಲ.",
     "idu ṭāmina kannaḍaka, nannadalla. — These are Tom's glasses, not mine."
    ],
    [
     "A",
     "ಈ ಕಾರ್ ನಿಮ್ಮದ?",
     "ī kār nimmada? — Is this your car?"
    ],
    [
     "B",
     "ಇಲ್ಲ.",
     "illa. — No."
    ],
    [
     "A",
     "ನಿನ್ನ ಹೆಸರೇನು?",
     "ninna hesarēnu? — What is your name?"
    ],
    [
     "B",
     "ನನ್ನ ಊರು ಮೈಸೂರು.",
     "nanna ūru maisūru. — Mysore is my hometown."
    ]
   ],
   "qs": [
    {
     "q": "Whose glasses are they?",
     "a": [
      "Tom’s"
     ]
    },
    {
     "q": "What is B’s hometown?",
     "a": [
      "Mysore"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text (100–150 words) that names things the way a reference text does: say what a group calls its religion, and what we call a process. Use ಎಂದು ಕರೆ- for each name and at least two words from the list.",
   "sub": "A good answer places the thing, then the quoted name, then ಎಂದು and a form of ಕರೆ-.",
   "use": [
    "ಕರೆದರು",
    "ಕರೆಯುತ್ತೇವೆ"
   ],
   "model": [
    "ಒಂದು ವಿಷಯವನ್ನು ವಿವರಿಸಲು ಅದಕ್ಕೆ ಸರಿಯಾದ ಹೆಸರನ್ನು ನೀಡುವುದು ಮುಖ್ಯ. ಧರ್ಮದ ಹೆಸರು ಇದಕ್ಕೆ ಒಂದು ಉದಾಹರಣೆ. ಸಿಖ್ಖರು ತಮ್ಮ ಧರ್ಮವನ್ನು ಗುರುಮತ ಎಂದು ಕರೆದರು. ಇತರ ಜನರು ಇದೇ ಧರ್ಮವನ್ನು ಸಿಖ್ ಧರ್ಮ ಎಂದು ಕರೆಯುತ್ತಾರೆ. ಹೀಗೆ, ಒಂದೇ ಧರ್ಮಕ್ಕೆ ಎರಡು ಹೆಸರುಗಳಿವೆ.\n\nವಿಜ್ಞಾನಿಗಳು ಕೂಡ ಅನೇಕ ಪ್ರಕ್ರಿಯೆಗಳನ್ನು ವಿಶೇಷ ಹೆಸರುಗಳಿಂದ ಕರೆಯುತ್ತಾರೆ. ಒಂದು ಪ್ರಾಣಿಯ ಗುಂಪು ಎರಡು ಭಾಗವಾದರೆ, ಬಹಳ ಕಾಲದ ನಂತರ ಹೊಸ ಪ್ರಭೇದಗಳು ಉಂಟಾಗಬಹುದು. ನಾವು ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪ್ರಭೇದೀಕರಣ ಎಂದು ಕರೆಯುತ್ತೇವೆ. ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ತಮ್ಮ ಆಹಾರವನ್ನು ತಯಾರಿಸಿಕೊಳ್ಳುತ್ತವೆ. ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ.\n\nಇತಿಹಾಸದಲ್ಲಿ ರಹಸ್ಯ ಹೆಸರುಗಳು ಸಹ ಇವೆ. ಎರಡನೇ ಮಹಾಯುದ್ಧದ ಸಮಯದಲ್ಲಿ ಜರ್ಮನಿಯು ಬ್ರಿಟನ್ ಮೇಲೆ ದಾಳಿ ಮಾಡಲು ಒಂದು ಯೋಜನೆಯನ್ನು ತಯಾರಿಸಿತು. ಜರ್ಮನಿಯು ಈ ದಾಳಿಗೆ \"ಆಪರೇಷನ್ ಸೀಲಯನ್\" ಎಂದು ರಹಸ್ಯ ಹೆಸರನ್ನು ಇಟ್ಟಿತು. ಆದರೆ ಆ ದಾಳಿ ಎಂದಿಗೂ ನಡೆಯಲಿಲ್ಲ ಎಂಬುದು ಮುಖ್ಯ ವಿಷಯ. ಒಟ್ಟಾರೆಯಾಗಿ, ಸರಿಯಾದ ಹೆಸರು ನಮಗೆ ಒಂದು ವಿಷಯದ ಬಗ್ಗೆ ಸ್ಪಷ್ಟ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ನೆನಪಿನಲ್ಲಿ ಇಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    "The model uses several forms of ಕರೆ- (ಕರೆದರು, ಕರೆಯುತ್ತಾರೆ, ಕರೆಯುತ್ತೇವೆ, ಕರೆಯಲಾಗುತ್ತದೆ), the code-name pattern with ಹೆಸರನ್ನು ಇಟ್ಟಿತು, and ಎಂಬುದು."
   ]
  }
 }
]);
