import { advBlock } from './_adv.js';

// Yiddish B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_YI_2 = advBlock('yi', 48, [
 {
  "level": "A1",
  "title": "Saying no: נישט, ניט and קיין",
  "goal": "Say what you are not and what you do not have by putting נישט after the verb and using קיין with a noun.",
  "can": [
   "Say איך בין נישט טויט and כ׳בין נישט קלוג with נישט after the verb",
   "Use נישט קיין before a noun: איך טראָג נישט קיין שיך",
   "Say never with קיין מאָל נישט and no one with קיינער"
  ],
  "words": [
   [
    "טויט",
    "dead",
    "adj",
    "toyt"
   ],
   [
    "קלוג",
    "smart, clever",
    "adj",
    "klug"
   ],
   [
    "פֿעט",
    "fat",
    "adj",
    "fet"
   ],
   [
    "פֿאַרנומען",
    "busy",
    "adj",
    "farnumen"
   ],
   [
    "קראַנק",
    "sick",
    "adj",
    "krank"
   ],
   [
    "ברוגז",
    "mad, offended",
    "adj",
    "broygez"
   ],
   [
    "יונג",
    "young",
    "adj",
    "yung"
   ],
   [
    "קיין",
    "no, any (before a noun)",
    "particle",
    "keyn"
   ],
   [
    "גאָרנישט",
    "nothing",
    "pron",
    "gornisht"
   ],
   [
    "ניט",
    "not (variant of נישט)",
    "adv",
    "nit"
   ],
   [
    "היפּי",
    "hippie",
    "n",
    "hipi"
   ]
  ],
  "grammar": {
   "title": "Negation: נישט, ניט and קיין",
   "summary": "Put נישט right after the verb: איך בין נישט טויט. (ikh bin nisht toyt — I'm not dead.)",
   "body": [
    "To say that something is not so, put **נישט** straight after the verb. In **איך בין נישט טויט.** the verb is בין and נישט follows it; the same place is used in **ער איז נישט פֿעט.** and **כ׳בין נישט קלוג.**",
    "The corpus also shows the variant **ניט** in exactly the same place: **כ׳בין נישט ברוגז.** has נישט, and sentences such as כ'בין ניט געי and מערי איז ניט קראַנק use ניט. Treat the two as interchangeable in these short sentences.",
    "When a noun follows the negation, the corpus uses **נישט קיין** where the affirmative would have אַ: compare **כ׳בין נישט קיין היפּי!** and **איך טראָג נישט קיין שיך.** With an adjective alone (נישט פֿעט, נישט קלוג) there is no קיין.",
    "For never, the corpus puts **קיין מאָל נישט** before the verb's complement: **לעגענדעס שטאַרבן קיין מאָל נישט.** For no one, the subject itself is negative: **קיינער איז נישט טויט.** The answer word is **ניין**."
   ],
   "ex": [
    [
     "איך בין נישט טויט.",
     "ikh bin nisht toyt — I'm not dead."
    ],
    [
     "כ׳בין נישט ברוגז.",
     "k'bin nisht broygez — I'm not mad."
    ],
    [
     "כ׳בין נישט קלוג.",
     "k'bin nisht klug — I'm not smart."
    ],
    [
     "ער איז נישט פֿעט.",
     "er iz nisht fet — He is not fat."
    ],
    [
     "איך טראָג נישט קיין שיך.",
     "ikh trog nisht keyn shikh — I'm not wearing any shoes."
    ],
    [
     "לעגענדעס שטאַרבן קיין מאָל נישט.",
     "legendes shtarbn keyn mol nisht — Legends never die."
    ]
   ],
   "drills": [
    [
     "Say in Yiddish: I'm not dead.",
     [
      "איך בין נישט טויט."
     ]
    ],
    [
     "Say in Yiddish: He is not fat.",
     [
      "ער איז נישט פֿעט."
     ]
    ],
    [
     "Say in Yiddish: I'm not smart.",
     [
      "כ׳בין נישט קלוג."
     ]
    ],
    [
     "Say in Yiddish: I'm not wearing any shoes.",
     [
      "איך טראָג נישט קיין שיך."
     ]
    ],
    [
     "Say in Yiddish: Legends never die.",
     [
      "לעגענדעס שטאַרבן קיין מאָל נישט."
     ]
    ],
    [
     "Say in Yiddish: No one is dead.",
     [
      "קיינער איז נישט טויט."
     ]
    ]
   ],
   "mistake": [
    "איך נישט בין טויט.",
    "איך בין נישט טויט.",
    "נישט stands after the verb, not before it: the verb stays in second place and נישט follows."
   ]
  },
  "dialogue": {
   "title": "Aren't you Sami?",
   "lines": [
    [
     "A",
     "ביסטו נישט סאַמי?",
     "bistu nisht sami? — Aren't you Sami?"
    ],
    [
     "B",
     "ניין, איך הייס קאַרלאָס.",
     "neyn, ikh heys karlos. — No, my name is Carlos."
    ],
    [
     "A",
     "ביסטו פֿאַרנומען?",
     "bistu farnumen? — Are you busy?"
    ],
    [
     "B",
     "ניין, כ׳בין נישט פֿאַרנומען.",
     "neyn, k'bin nisht farnumen. — No, I'm not busy."
    ],
    [
     "A",
     "ביסטו נישט קראַנק?",
     "bistu nisht krank? — Aren't you sick?"
    ],
    [
     "B",
     "ניין, כ׳בין נישט קראַנק.",
     "neyn, k'bin nisht krank. — No, I'm not sick."
    ]
   ],
   "qs": [
    {
     "q": "What is B's name?",
     "a": [
      "Carlos"
     ]
    },
    {
     "q": "Is B busy?",
     "a": [
      "No",
      "No, not busy"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences about yourself, saying what you are not and what you are not wearing. Use נישט after the verb and נישט קיין before a noun.",
   "sub": "Each sentence has נישט right after the verb; at least one has נישט קיין before a noun.",
   "use": [
    "טויט",
    "קלוג"
   ],
   "model": [
    "איך בין נישט טויט. כ׳בין נישט קלוג. איך טראָג נישט קיין שיך. כ׳בין נישט קיין היפּי! איך פֿאַרשטיי נישט.",
    "The model puts נישט after the verb every time and uses נישט קיין before the nouns שיך and היפּי."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Informal and formal address: דו and איר",
  "goal": "Choose between informal דו and formal or plural איר, with the matching verb forms, when speaking to people.",
  "can": [
   "Say זיכער ביסטו גערעכט to one person and זיכער זענט איר גערעכט to a group or formally",
   "Match דו with קענסט and איר with קענט",
   "Ask questions with the -ו ending (ביסטו) or with איר (צי רעדט איר ייִדיש?)"
  ],
  "words": [
   [
    "אויך",
    "also, too",
    "adv",
    "oykh"
   ],
   [
    "קענסט",
    "you can (to one person)",
    "v",
    "kenst"
   ],
   [
    "קענט",
    "you can (to a group)",
    "v",
    "kent"
   ],
   [
    "ביסטו",
    "are you",
    "v",
    "bistu"
   ],
   [
    "זענט",
    "you are (plural, formal)",
    "v",
    "zent"
   ],
   [
    "אײַך",
    "you (object, plural or formal)",
    "pron",
    "aykh"
   ],
   [
    "אײַער",
    "your (plural or formal)",
    "det",
    "ayer"
   ],
   [
    "דיר",
    "to you (one person)",
    "pron",
    "dir"
   ],
   [
    "דיך",
    "you (object, one person)",
    "pron",
    "dikh"
   ],
   [
    "נוצן",
    "to use",
    "v",
    "nutsn"
   ],
   [
    "פֿאַרשטיין",
    "to understand",
    "v",
    "farshteyn"
   ]
  ],
  "grammar": {
   "title": "Informal and formal address: דו versus איר",
   "summary": "To one friend say זיכער ביסטו גערעכט. (zikher bistu gerekht — Certainly, you're right.); to a group or formally say זיכער זענט איר גערעכט.",
   "body": [
    "Yiddish has an informal singular **דו** and a form **איר**. The corpus shows the two side by side with the same English: **זיכער ביסטו גערעכט.** and **זיכער זענט איר גערעכט.** both mean Certainly, you're right. The first speaks to one person informally, the second to several people.",
    "The verb changes with the pronoun. For being: **דו ביסט** against **איר זענט**. For can: **דו קענסט אויך.** against **איר קענט אויך.** (both So can you). Informal singular verbs end in -סט, the איר forms in -ט.",
    "In questions the informal pronoun can attach to the verb as -ו: **ביסטו נישט סאַמי?** (and צי קענסטו וואַרפֿן?). With איר the pronoun stays separate: **צי רעדט איר ייִדיש?**",
    "The glossary entry for **אײַער** lists it as the plural or the singular formal possessive, and the object form **אײַך** serves the same group; informal singular uses **דיך**, **דיר**, **דײַן**. So choose איר, אײַך, אײַער for a group of people and as the formal way to address one person; keep דו for someone you know well."
   ],
   "ex": [
    [
     "זיכער ביסטו גערעכט.",
     "zikher bistu gerekht — Certainly, you're right."
    ],
    [
     "זיכער זענט איר גערעכט.",
     "zikher zent ir gerekht — Certainly, you're right."
    ],
    [
     "דו קענסט אויך.",
     "du kenst oykh — So can you."
    ],
    [
     "איר קענט אויך.",
     "ir kent oykh — So can you."
    ],
    [
     "ביסטו נישט סאַמי?",
     "bistu nisht sami? — Aren't you Sami?"
    ],
    [
     "צי רעדט איר ייִדיש?",
     "tsi redt ir yidish? — Do you speak Yiddish?"
    ]
   ],
   "drills": [
    [
     "Say in Yiddish, informally to one friend: Certainly, you're right.",
     [
      "זיכער ביסטו גערעכט."
     ]
    ],
    [
     "Say in Yiddish, formally or to a group: Certainly, you're right.",
     [
      "זיכער זענט איר גערעכט."
     ]
    ],
    [
     "Tell one friend, informally: So can you.",
     [
      "דו קענסט אויך."
     ]
    ],
    [
     "Tell a group, using איר: So can you.",
     [
      "איר קענט אויך."
     ]
    ],
    [
     "Ask one friend, informally: Aren't you Sami?",
     [
      "ביסטו נישט סאַמי?"
     ]
    ],
    [
     "Ask a group: Do you speak Yiddish?",
     [
      "צי רעדט איר ייִדיש?"
     ]
    ]
   ],
   "mistake": [
    "איר ביסט גערעכט.",
    "איר זענט גערעכט.",
    "איר takes זענט, never ביסט; ביסט belongs to דו."
   ]
  },
  "dialogue": {
   "title": "Asking a group politely",
   "lines": [
    [
     "A",
     "וווּהין גייט איר?",
     "vuhin geyt ir? — Where are you going?"
    ],
    [
     "B",
     "מיר גייען צו דער אַרבעט.",
     "mir geyen tsu der arbet. — We're going to work."
    ],
    [
     "A",
     "צי רעדט איר ייִדיש?",
     "tsi redt ir yidish? — Do you speak Yiddish?"
    ],
    [
     "B",
     "יאָ, מיר רעדן ייִדיש.",
     "yo, mir redn yidish. — Yes, we speak Yiddish."
    ],
    [
     "A",
     "צי קענט איר העלפֿן?",
     "tsi kent ir helfn? — Can you help?"
    ],
    [
     "B",
     "יאָ, מיר קענען העלפֿן.",
     "yo, mir kenen helfn. — Yes, we can help."
    ],
    [
     "A",
     "אַ דאַנק.",
     "a dank. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "Where is the group going?",
     "a": [
      "To work"
     ]
    },
    {
     "q": "Does the group speak Yiddish?",
     "a": [
      "Yes"
     ]
    }
   ]
  },
  "text": {
   "title": "Carlos writes to a group",
   "kind": "Letter",
   "paras": [
    [
     "איך הייס קאַרלאָס. איך האָב ליב ייִדיש.",
     "ikh heys karlos. ikh hob lib yidish. — My name is Carlos. I love Yiddish."
    ],
    [
     "צי רעדט איר ייִדיש? מיר רעדן ייִדיש.",
     "tsi redt ir yidish? mir redn yidish. — Do you speak Yiddish? We speak Yiddish."
    ],
    [
     "אפֿשר קענט איר העלפֿן. מיר לערנען זיך ייִדיש.",
     "efsher kent ir helfn. mir lernen zikh yidish. — Perhaps you can help. We are learning Yiddish."
    ]
   ],
   "qs": [
    {
     "q": "What is the writer's name?",
     "a": [
      "Carlos"
     ]
    },
    {
     "q": "Which pronoun does Carlos use to address the group?",
     "a": [
      "איר",
      "ir"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences: introduce yourself, ask a friend if he is Sami using the informal form, then ask a group if they speak Yiddish using איר.",
   "sub": "One informal question with the ביסטו or דו forms and one with איר; the verbs match their pronouns.",
   "use": [
    "זענט",
    "קענסט"
   ],
   "model": [
    "איך הייס קאַרלאָס. ביסטו נישט סאַמי? צי רעדט איר ייִדיש? זיכער זענט איר גערעכט. דו קענסט אויך.",
    "The model uses the informal ביסטו and דו קענסט to one person and the formal or plural צי רעדט איר and זענט איר for the group."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite requests: זײַ אַזוי גוט and softened questions",
  "goal": "Make a request bluntly, politely with זײַ or זײַט אַזוי גוט, or most cautiously with a וואָלט question.",
  "can": [
   "Tell the difference between ענטפער מיר יעצט and זײַ אַזוי גוט, זעץ זיך אַוועק",
   "Ask permission with צי מעג איך …?",
   "Soften a request with צי וואָלט דיך געאַרט, אויב איך …?"
  ],
  "words": [
   [
    "סעקונדע",
    "second (of time)",
    "n",
    "sekunde"
   ],
   [
    "מעניו",
    "menu",
    "n",
    "menyu"
   ],
   [
    "מאַסקע",
    "mask",
    "n",
    "maske"
   ],
   [
    "אַוועק",
    "away (in זעץ זיך אַוועק, sit down)",
    "adv",
    "avek"
   ],
   [
    "יעצט",
    "now",
    "adv",
    "yetst"
   ],
   [
    "גענומען",
    "taken",
    "v",
    "genumen"
   ],
   [
    "געאַרט",
    "bothered (in צי וואָלט דיך געאַרט)",
    "v",
    "geart"
   ],
   [
    "זעץ",
    "sit! (to one person)",
    "v",
    "zets"
   ],
   [
    "זעצט",
    "sit! (to a group)",
    "v",
    "zetst"
   ],
   [
    "ענטפער",
    "answer! (to one person)",
    "v",
    "entfer"
   ],
   [
    "מעג",
    "may, can (I)",
    "v",
    "meg"
   ],
   [
    "גיט",
    "give! (to a group)",
    "v",
    "git"
   ],
   [
    "העלפֿט",
    "help! (to a group)",
    "v",
    "helft"
   ],
   [
    "ראַטעוועט",
    "rescue!",
    "v",
    "ratevet"
   ]
  ],
  "grammar": {
   "title": "Polite requests and softened questions",
   "summary": "Add זײַ אַזוי גוט to soften a command: זײַ אַזוי גוט, זעץ זיך אַוועק! (zay azoy gut, zets zikh avek! — Please sit down!)",
   "body": [
    "A bare imperative just states what you want: **ענטפער מיר יעצט.** (Answer me right now.) or **גיב אונדז איין סעקונדע.** (Give us one second.). Nothing in it softens the demand.",
    "Put **זײַ אַזוי גוט** in front to make it polite: **זײַ אַזוי גוט, זעץ זיך אַוועק!** The softener and the verb agree with who you are speaking to: **זײַ … זעץ** for one person, **זײַט אַזוי גוט, טראָגט אַ מאַסקע.** for several.",
    "You can also ask for permission with a question: **צי מעג איך האָבן אַ מעניו?** is direct. The most cautious form in the corpus asks through a hypothetical: **צי וואָלט דיך געאַרט, אויב איך וואָלט דאָס גענומען?** (Do you mind if I take this?).",
    "So there are three steps of politeness: the bare command, the command with זײַ or זײַט אַזוי גוט, and the question; the וואָלט … אויב question is the most careful."
   ],
   "ex": [
    [
     "ענטפער מיר יעצט.",
     "entfer mir yetst — Answer me right now."
    ],
    [
     "גיב אונדז איין סעקונדע.",
     "gib undz eyn sekunde — Give us one second."
    ],
    [
     "זײַ אַזוי גוט, זעץ זיך אַוועק!",
     "zay azoy gut, zets zikh avek! — Please sit down!"
    ],
    [
     "זײַט אַזוי גוט, טראָגט אַ מאַסקע.",
     "zayt azoy gut, trogt a maske — Please wear a mask."
    ],
    [
     "צי מעג איך האָבן אַ מעניו?",
     "tsi meg ikh hobn a menyu? — Can I see a menu?"
    ],
    [
     "צי וואָלט דיך געאַרט, אויב איך וואָלט דאָס גענומען?",
     "tsi volt dikh geart, oyb ikh volt dos genumen? — Do you mind if I take this?"
    ]
   ],
   "drills": [
    [
     "Say bluntly to one person: Answer me right now.",
     [
      "ענטפער מיר יעצט."
     ]
    ],
    [
     "Say politely to one person: Please sit down!",
     [
      "זײַ אַזוי גוט, זעץ זיך אַוועק!"
     ]
    ],
    [
     "Say politely to a group: Please wear a mask.",
     [
      "זײַט אַזוי גוט, טראָגט אַ מאַסקע."
     ]
    ],
    [
     "Ask permission directly: Can I see a menu?",
     [
      "צי מעג איך האָבן אַ מעניו?"
     ]
    ],
    [
     "Ask in the most cautious way: Do you mind if I take this?",
     [
      "צי וואָלט דיך געאַרט, אויב איך וואָלט דאָס גענומען?"
     ]
    ],
    [
     "Say bluntly: Give us one second.",
     [
      "גיב אונדז איין סעקונדע."
     ]
    ]
   ],
   "mistake": [
    "זײַט אַזוי גוט, זעץ זיך אַוועק!",
    "זײַ אַזוי גוט, זעץ זיך אַוועק!",
    "When you speak to one person, both the softener and the verb are singular: זײַ … זעץ; זײַט goes with a group."
   ]
  },
  "dialogue": {
   "title": "At the café",
   "lines": [
    [
     "A",
     "צי מעג איך האָבן אַ מעניו?",
     "tsi meg ikh hobn a menyu? — Can I see a menu?"
    ],
    [
     "B",
     "יאָ. זײַט אַזוי גוט, זעצט זיך אַוועק!",
     "yo. zayt azoy gut, zetst zikh avek! — Yes. Please sit down!"
    ],
    [
     "A",
     "אַ דאַנק.",
     "a dank. — Thank you."
    ],
    [
     "B",
     "וואָס ווילט איר?",
     "vos vilt ir? — What would you like?"
    ],
    [
     "A",
     "זײַט אַזוי גוט, גיט אונדז איין סעקונדע.",
     "zayt azoy gut, git undz eyn sekunde. — Please give us one second."
    ],
    [
     "B",
     "יאָ.",
     "yo. — Yes."
    ],
    [
     "A",
     "אַ דאַנק.",
     "a dank. — Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask for first?",
     "a": [
      "A menu"
     ]
    },
    {
     "q": "How does A ask for a moment more?",
     "a": [
      "With זײַט אַזוי גוט",
      "Politely, with please"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A guest enters your office. Softly tell the guest to sit down, using the polite softener.",
    "criteria": [
     "Starts with the softener זײַ אַזוי גוט",
     "Gives the command to sit",
     "Does not use the bare command alone"
    ],
    "model": [
     "זײַ אַזוי גוט, זעץ זיך אַוועק!",
     "Please sit down!"
    ],
    "evidence": [
     "זײַ אַזוי גוט, זעץ זיך אַוועק!",
     "Please sit down!"
    ]
   },
   {
    "prompt": "You see someone's item at a table and want to take it. Ask in the most cautious way whether the person minds.",
    "criteria": [
     "Asks a question with אויב",
     "Uses וואָלט",
     "Asks whether the person minds if you take this"
    ],
    "model": [
     "צי וואָלט דיך געאַרט, אויב איך וואָלט דאָס גענומען?",
     "Do you mind if I take this?"
    ],
    "evidence": [
     "צי וואָלט דיך געאַרט, אויב איך וואָלט דאָס גענומען?",
     "Do you mind if I take this?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and impersonal register: מען",
  "goal": "State rules, abilities and general facts impersonally with מען instead of speaking to a named person.",
  "can": [
   "Say בײַ נאַכט טאָר מען נישט אַרײַנגיין to state a rule",
   "Use מע קען and מ׳האָט to say what can be done or was done",
   "Keep the verb second and place מען after it: אַ סך אַרבעט קען מען אויסמײַדן"
  ],
  "words": [
   [
    "טאָר",
    "is allowed to (negated: may not)",
    "v",
    "tor"
   ],
   [
    "מוז",
    "must",
    "v",
    "muz"
   ],
   [
    "אויסמײַדן",
    "to avoid",
    "v",
    "oysmaydn"
   ],
   [
    "איבערשאַצן",
    "to overestimate",
    "v",
    "ibershatsn"
   ],
   [
    "פֿעיִקייט",
    "ability",
    "n",
    "fe'ikeyt"
   ],
   [
    "שטראָף",
    "fine, penalty",
    "n",
    "shtrof"
   ],
   [
    "אימפּיטשן",
    "to impeach",
    "v",
    "impitshn"
   ],
   [
    "נאַכט",
    "night",
    "n",
    "nakht"
   ],
   [
    "אַרײַנגיין",
    "to go in",
    "v",
    "arayngeyn"
   ],
   [
    "געגעבן",
    "given",
    "v",
    "gegebn"
   ],
   [
    "טאָן",
    "to do",
    "v",
    "ton"
   ]
  ],
  "grammar": {
   "title": "Impersonal register with מען",
   "summary": "Use מען to state a rule for everyone: בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס. (bay nakht tor men nisht arayngeyn in shlos — You can't go in the castle at night.)",
   "body": [
    "**מען** (short forms **מע** and **מ׳**) means one, people in general. It names no person, so it suits rules and general statements: **בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס.** Compare a direct command such as **לייג נישט צונויף!** (Do not fold!), which speaks to the person addressed.",
    "The same subject appears with ability, obligation and events: **מע קען נישט איבערשאַצן איר פֿעיִקייט.**, **דאָס איז אַן אַרבעט וואָס מע מוז טאָן.** and **מ׳האָט געגעבן טאָמען אַ שטראָף.** In the last sentence the doer is left out and the point is what happened to Tom.",
    "The verb stays second. When something else comes first the verb follows it and מען comes right after: **אַ סך אַרבעט קען מען אויסמײַדן.** In a question the verb comes first: **צי קען מען אימפּיטשן טראָמפּ?**",
    "This is the register of notices, rules and reports: nobody is told what to do, the sentence just states what is allowed, possible or done."
   ],
   "ex": [
    [
     "בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס.",
     "bay nakht tor men nisht arayngeyn in shlos — You can't go in the castle at night."
    ],
    [
     "מע קען נישט איבערשאַצן איר פֿעיִקייט.",
     "me ken nisht ibershatsn ir fe'ikeyt — We cannot overestimate her ability."
    ],
    [
     "מ׳האָט געגעבן טאָמען אַ שטראָף.",
     "m'hot gegebn tomen a shtrof — Tom was fined."
    ],
    [
     "דאָס איז אַן אַרבעט וואָס מע מוז טאָן.",
     "dos iz an arbet vos me muz ton — This is a job that has to be done."
    ],
    [
     "אַ סך אַרבעט קען מען אויסמײַדן.",
     "a sakh arbet ken men oysmayden — A lot of work can be avoided."
    ],
    [
     "צי קען מען אימפּיטשן טראָמפּ?",
     "tsi ken men impitshn tramp? — Can Trump be impeached?"
    ]
   ],
   "drills": [
    [
     "Say in Yiddish: You can't go in the castle at night.",
     [
      "בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס."
     ]
    ],
    [
     "Say in Yiddish: We cannot overestimate her ability.",
     [
      "מע קען נישט איבערשאַצן איר פֿעיִקייט."
     ]
    ],
    [
     "Say in Yiddish: Tom was fined.",
     [
      "מ׳האָט געגעבן טאָמען אַ שטראָף."
     ]
    ],
    [
     "Say in Yiddish: This is a job that has to be done.",
     [
      "דאָס איז אַן אַרבעט וואָס מע מוז טאָן."
     ]
    ],
    [
     "Say in Yiddish: A lot of work can be avoided.",
     [
      "אַ סך אַרבעט קען מען אויסמײַדן."
     ]
    ],
    [
     "Ask in Yiddish: Can Trump be impeached?",
     [
      "צי קען מען אימפּיטשן טראָמפּ?"
     ]
    ]
   ],
   "mistake": [
    "בײַ נאַכט טאָר נישט מען אַרײַנגיין אין שלאָס.",
    "בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס.",
    "After the fronted בײַ נאַכט the verb טאָר comes second and מען follows it, then נישט."
   ]
  },
  "dialogue": {
   "title": "At the castle gate",
   "lines": [
    [
     "A",
     "מיר ווילן אַרײַנגיין אין שלאָס.",
     "mir viln arayngeyn in shlos. — We want to go into the castle."
    ],
    [
     "B",
     "בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס.",
     "bay nakht tor men nisht arayngeyn in shlos. — You can't go in the castle at night."
    ],
    [
     "A",
     "פֿאַר וואָס טאָר מען נישט?",
     "far vos tor men nisht? — Why isn't it allowed?"
    ],
    [
     "B",
     "מ׳האָט געגעבן טאָמען אַ שטראָף.",
     "m'hot gegebn tomen a shtrof. — Tom was fined."
    ],
    [
     "A",
     "צי קען מען עס אויסמײַדן?",
     "tsi ken men es oysmayden? — Can it be avoided?"
    ],
    [
     "B",
     "ניין, מע קען נישט.",
     "neyn, me ken nisht. — No, it can't."
    ],
    [
     "A",
     "איך פֿאַרשטיי.",
     "ikh farshtey. — I understand."
    ]
   ],
   "qs": [
    {
     "q": "What is not allowed at night?",
     "a": [
      "Going into the castle"
     ]
    },
    {
     "q": "What happened to Tom?",
     "a": [
      "He was fined"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short notice of four sentences in the impersonal register: say what one may not do at night, what cannot be overestimated, what happened to Tom, and what has to be done. Use מען, מע or מ׳ instead of addressing anyone.",
   "sub": "Every sentence names no person; מען or מע or מ׳ appears, and the verb stays second.",
   "use": [
    "טאָר",
    "שטראָף"
   ],
   "model": [
    "בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס. מע קען נישט איבערשאַצן איר פֿעיִקייט. מ׳האָט געגעבן טאָמען אַ שטראָף. דאָס איז אַן אַרבעט וואָס מע מוז טאָן.",
    "The model states a rule, an ability, an event and an obligation without addressing anyone, always with מען, מע or מ׳."
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a castle notice that states a rule: it is forbidden to enter at night. Use the impersonal register.",
    "criteria": [
     "Uses מען for one",
     "Does not address a person directly",
     "States the ban on entering at night"
    ],
    "model": [
     "בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס.",
     "You can't go in the castle at night."
    ],
    "evidence": [
     "בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס.",
     "You can't go in the castle at night."
    ]
   },
   {
    "prompt": "You are writing a report that says Tom was fined, without naming who fined him.",
    "criteria": [
     "Uses מ׳ as impersonal subject",
     "Leaves the doer out",
     "States that Tom was fined"
    ],
    "model": [
     "מ׳האָט געגעבן טאָמען אַ שטראָף.",
     "Tom was fined."
    ],
    "evidence": [
     "מ׳האָט געגעבן טאָמען אַ שטראָף.",
     "Tom was fined."
    ]
   }
  ]
 }
]);
