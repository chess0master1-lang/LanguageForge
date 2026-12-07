import { advBlock } from './_adv.js';

// Swahili B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SW = advBlock('sw', 47, [
 {
  "level": "B1",
  "title": "Obligation, advice and freedom from obligation",
  "goal": "Distinguish a requirement, a softer recommendation and the absence of an obligation.",
  "can": [
   "Use napaswa and itabidi to identify a necessary action.",
   "Interpret unapaswa in a recommendation and sina haja ya as absence of need.",
   "Recognise a deadline attached to an obligation."
  ],
  "words": [
   [
    "napaswa kuchagua",
    "I have to choose",
    "phrase"
   ],
   [
    "itabidi",
    "it will be necessary",
    "v"
   ],
   [
    "umwulize",
    "ask him",
    "v"
   ],
   [
    "yanipasa",
    "I must",
    "v"
   ],
   [
    "kukuambia",
    "to tell you",
    "v"
   ],
   [
    "unapaswa",
    "you should",
    "v"
   ],
   [
    "wakati fulani",
    "sometime",
    "phrase"
   ],
   [
    "sina haja",
    "I have no need",
    "phrase"
   ],
   [
    "kujieleza",
    "to explain oneself",
    "v"
   ],
   [
    "uwasilishe",
    "submit",
    "v"
   ]
  ],
  "grammar": {
   "title": "How strongly is an action required?",
   "summary": "Sina haja ya kujieleza mwenyewe. means 'I do not have to explain myself', removing a need rather than forbidding an action.",
   "body": [
    "In **Napaswa kuchagua.**, the speaker presents choosing as necessary. Compare **Unapaswa kuja wakati fulani.**, which recommends a visit without fixing a date. These examples show why you must read the whole message: the same family of forms can express a practical requirement or a softer recommendation.",
    "**Itabidi umwulize** presents asking him as a necessary next step. **Yanipasa kukuambia kitu.** presents telling you something as the speaker's own obligation. Learn these attested sequences as useful patterns; they identify different people responsible for the next action.",
    "**Sina haja ya kujieleza mwenyewe.** says that explaining oneself is unnecessary. It does not say that explaining is prohibited. The phrase **sina haja ya** removes a need, which is a different message from a negative command.",
    "In **Lazima uwasilishe ripoti Jumatatu.**, the report and Monday deadline make the requirement concrete. Compare the open timing in **Unapaswa kuja wakati fulani.**: interpreting obligation involves the action and its timing, not just spotting a single word."
   ],
   "ex": [
    [
     "Napaswa kuchagua.",
     "I have to choose."
    ],
    [
     "Itabidi umwulize",
     "You'll have to ask him."
    ],
    [
     "Yanipasa kukuambia kitu.",
     "I must tell you something."
    ],
    [
     "Unapaswa kuja wakati fulani.",
     "You should come by sometime."
    ],
    [
     "Sina haja ya kujieleza mwenyewe.",
     "I don't have to explain myself."
    ],
    [
     "Lazima uwasilishe ripoti Jumatatu.",
     "You have to submit the report on Monday."
    ]
   ],
   "drills": [
    [
     "Say that you have to choose; use napaswa.",
     [
      "Napaswa kuchagua."
     ]
    ],
    [
     "Say that it will be necessary to ask him; use itabidi.",
     [
      "Itabidi umwulize"
     ]
    ],
    [
     "Say that you must tell the listener something; use yanipasa.",
     [
      "Yanipasa kukuambia kitu."
     ]
    ],
    [
     "Recommend that the listener come by sometime; use unapaswa.",
     [
      "Unapaswa kuja wakati fulani."
     ]
    ],
    [
     "Say that you do not have to explain yourself; use sina haja ya.",
     [
      "Sina haja ya kujieleza mwenyewe."
     ]
    ],
    [
     "Tell the listener that the report must be submitted on Monday; use lazima.",
     [
      "Lazima uwasilishe ripoti Jumatatu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A report and a necessary conversation",
   "lines": [
    [
     "A",
     "Yanipasa kukuambia kitu.",
     "I must tell you something."
    ],
    [
     "B",
     "Ni lazima?",
     "Is it necessary?"
    ],
    [
     "A",
     "Lazima uwasilishe ripoti Jumatatu.",
     "You have to submit the report on Monday."
    ],
    [
     "B",
     "Nitaandika nini hapa?",
     "What should I write here?"
    ],
    [
     "A",
     "Itabidi umwulize",
     "You'll have to ask him."
    ],
    [
     "B",
     "Napaswa kuchagua.",
     "I have to choose."
    ],
    [
     "A",
     "Unapaswa kuja wakati fulani.",
     "You should come by sometime."
    ],
    [
     "B",
     "Nitakuja nyumbani kwako.",
     "I'll come to your house."
    ]
   ],
   "qs": [
    {
     "q": "When must the report be submitted?",
     "a": [
      "On Monday.",
      "Monday."
     ]
    },
    {
     "q": "Does A's invitation specify an exact time?",
     "a": [
      "No, it says sometime.",
      "No."
     ]
    }
   ]
  },
  "text": {
   "title": "A letter before leaving",
   "kind": "Letter",
   "paras": [
    [
     "Napaswa kuchagua. Nataka kurudi Australia haraka iwezekanavyo.",
     "I have to choose. I want to return to Australia as soon as possible."
    ],
    [
     "Lazima uwasilishe ripoti Jumatatu. Itabidi umwulize.",
     "You have to submit the report on Monday. You'll have to ask him."
    ],
    [
     "Unapaswa kuja wakati fulani. Yanipasa kukuambia kitu.",
     "You should come by sometime. I must tell you something."
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer want to return?",
     "a": [
      "Australia."
     ]
    },
    {
     "q": "Which required action has a Monday deadline?",
     "a": [
      "Submitting the report."
     ]
    },
    {
     "q": "Does the invitation specify a fixed time?",
     "a": [
      "No, it says sometime.",
      "No."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words for a colleague about a choice, a report deadline and a necessary conversation. Distinguish what must happen, what you recommend and what needs no explanation. Reuse the supplied vocabulary and sentence patterns.",
   "sub": "Include a concrete deadline, a necessary next step, an optional visit and a clear statement that an explanation is not required.",
   "use": [
    "napaswa kuchagua",
    "itabidi",
    "sina haja"
   ],
   "model": [
    "Habari Asha, napaswa kuchagua kati ya kusafiri wiki ijayo na kubaki ofisini. Bado sijaamua. Lazima uwasilishe ripoti Jumatatu kabla ya saa nne asubuhi, kwa sababu meneja anaihitaji. Yanipasa kukuambia kitu: ukurasa wa mwisho una makosa mawili. Itabidi umwulize Juma kuhusu namba hizo, kwa sababu yeye ndiye aliyeziandika. Nakushauri uzungumze naye kesho. Ni bora pia usome ripoti yote mara moja zaidi. Kuhusu safari yangu, sina haja ya kujieleza, na wewe pia huna haja ya kueleza kwa nini ulichelewa jana. Kama una nafasi, unaweza kuja ofisini kwangu Ijumaa mchana, lakini si lazima.",
    "The model separates a deadline (lazima), a necessary conversation (itabidi), advice (nakushauri, ni bora), absence of need (sina haja, huna haja) and an optional visit (si lazima)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Calibrating certainty",
  "goal": "Separate an impression, a limited assessment, a prediction and an explicitly unresolved question.",
  "can": [
   "Use inaonekana to frame a claim as an impression.",
   "Interpret kwa kiwango fulani as a limit on an assessment.",
   "Distinguish pengine and huenda from haijulikani kwa wakati huu."
  ],
  "words": [
   [
    "inaonekana",
    "it seems",
    "v"
   ],
   [
    "mnyoofu",
    "honest; upright",
    "adj"
   ],
   [
    "kwa kiwango fulani",
    "to some extent",
    "phrase"
   ],
   [
    "operesheni",
    "operation",
    "n"
   ],
   [
    "pengine",
    "perhaps",
    "adv"
   ],
   [
    "ataupita",
    "he will pass it",
    "v"
   ],
   [
    "huenda",
    "perhaps; possibly",
    "adv"
   ],
   [
    "haijulikani",
    "it is not known",
    "v"
   ],
   [
    "kwa wakati huu",
    "at this time",
    "phrase"
   ],
   [
    "mashtaka",
    "charges; accusations",
    "n"
   ],
   [
    "yatawekwa",
    "will be brought; will be placed",
    "v"
   ],
   [
    "kilielekeza",
    "what directed; what led",
    "v"
   ]
  ],
  "grammar": {
   "title": "Scope and limits of an assessment",
   "summary": "Jimmy kwa kiwango fulani anaweza kufanya operesheni hii. limits Jimmy's capability to 'some extent'.",
   "body": [
    "**Inaonekana kuwa rahisi sana.** describes an impression of ease, rather than asserting that the task is easy without qualification. **Inaonekana kwamba Bwana Brooke ni mtu mnyoofu.** similarly frames the whole judgement about Brooke as an impression. Notice the different material following **kuwa** and **kwamba** in these two examples; do not treat them as interchangeable pieces.",
    "In **Jimmy kwa kiwango fulani anaweza kufanya operesheni hii.**, **kwa kiwango fulani** restricts the assessment of Jimmy's capability. It does not identify a numerical probability of success. Keeping the qualification close to the assessment helps you preserve what is, and is not, being claimed.",
    "**Pengine John ataupita mtihani.** and **Huenda kesho mvua ikanyesha.** present uncertain future outcomes. These examples support tentative predictions, but not a fixed percentage or a claim that one expression always indicates greater certainty than the other.",
    "**Haijulikani kwa wakati huu ni mashtaka gani yatawekwa au ni kipi kilielekeza mamlaka kwa mvulana huyo lakini kesi ya vijana imeanza katika mahakama ya shirikisho.** separates unresolved questions from an asserted development. **Kwa wakati huu** limits the lack of knowledge to the present reporting moment; the final clause still states that proceedings have begun."
   ],
   "ex": [
    [
     "Inaonekana kuwa rahisi sana.",
     "It seems very easy."
    ],
    [
     "Inaonekana kwamba Bwana Brooke ni mtu mnyoofu.",
     "It seems that Mr Brooke is an honest man."
    ],
    [
     "Jimmy kwa kiwango fulani anaweza kufanya operesheni hii.",
     "Jimmy is to some extent capable of performing this operation."
    ],
    [
     "Pengine John ataupita mtihani.",
     "Perhaps John will pass the examination."
    ],
    [
     "Huenda kesho mvua ikanyesha.",
     "It may rain tomorrow."
    ],
    [
     "Haijulikani kwa wakati huu ni mashtaka gani yatawekwa au ni kipi kilielekeza mamlaka kwa mvulana huyo lakini kesi ya vijana imeanza katika mahakama ya shirikisho.",
     "It is not known at this time what charges will be brought or what led the authorities to that boy, but juvenile proceedings have begun in federal court."
    ]
   ],
   "drills": [
    [
     "Describe something as seeming very easy, using inaonekana kuwa.",
     [
      "Inaonekana kuwa rahisi sana."
     ]
    ],
    [
     "Present Brooke's honesty as an impression, using inaonekana kwamba.",
     [
      "Inaonekana kwamba Bwana Brooke ni mtu mnyoofu."
     ]
    ],
    [
     "Qualify Jimmy's ability to perform this operation as only to some extent.",
     [
      "Jimmy kwa kiwango fulani anaweza kufanya operesheni hii."
     ]
    ],
    [
     "Give a tentative prediction that John will pass the examination, using pengine.",
     [
      "Pengine John ataupita mtihani."
     ]
    ],
    [
     "Say that it may rain tomorrow, using huenda.",
     [
      "Huenda kesho mvua ikanyesha."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "How confident is the assessment?",
   "lines": [
    [
     "A",
     "Jimmy anaweza kufanya operesheni hii?",
     "Can Jimmy perform this operation?"
    ],
    [
     "B",
     "Jimmy kwa kiwango fulani anaweza kufanya operesheni hii.",
     "Jimmy is to some extent capable of performing this operation."
    ],
    [
     "A",
     "Inaonekana kuwa rahisi sana.",
     "It seems very easy."
    ],
    [
     "B",
     "Je, unaimani kweli ni muhimu kufanya hivyo?",
     "Do you really believe it is necessary to do that?"
    ],
    [
     "A",
     "Bwana Brooke alisema ni muhimu kufanya hivyo.",
     "Mr Brooke said it is necessary to do that."
    ],
    [
     "B",
     "Inaonekana kwamba Bwana Brooke ni mtu mnyoofu.",
     "It seems that Mr Brooke is an honest man."
    ],
    [
     "A",
     "Itabidi umwulize",
     "You'll have to ask him."
    ]
   ],
   "qs": [
    {
     "q": "Does B describe Jimmy's capability without qualification?",
     "a": [
      "No, only to some extent.",
      "No."
     ]
    },
    {
     "q": "Is Brooke's honesty presented as an impression or an established fact?",
     "a": [
      "An impression."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Keeping a referent in view",
  "goal": "Track sets, entities and omitted repeated material across connected explanatory sentences.",
  "can": [
   "Resolve mojawapo by finding the previously introduced set.",
   "Connect vitu hivyo and lugha zote mbili to their antecedents.",
   "Interpret repeated possessive phrases and recover material omitted in a parallel clause."
  ],
  "words": [
   [
    "mojawapo",
    "one of them",
    "phrase"
   ],
   [
    "vitu hivyo",
    "those things",
    "phrase"
   ],
   [
    "mchanganyiko",
    "mixture",
    "n"
   ],
   [
    "dhana",
    "concept; proposition",
    "n"
   ],
   [
    "uhamaji",
    "migration",
    "n"
   ],
   [
    "msamiati",
    "vocabulary",
    "n"
   ],
   [
    "hati",
    "script; writing system",
    "n"
   ],
   [
    "wazungumzaji",
    "speakers",
    "n"
   ],
   [
    "kuelewana",
    "to understand each other",
    "v"
   ],
   [
    "kuikusanya",
    "to collect it",
    "v"
   ],
   [
    "pekee",
    "only; alone",
    "adv"
   ],
   [
    "haiba",
    "charm",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reference, set membership and economical repetition",
   "summary": "Vitu hivyo ni ardhi, maji, hewa na moto. identifies the four things introduced in the preceding sentence.",
   "body": [
    "**Kuna nadharia nyingi kuhusu vile Sanskrit ilikuja kuwepo. Mojawapo ni kuhusu uhamaji wa Aryan kutoka magharibi hadi India waliokuja na lugha yao.** first establishes a set of theories, then selects one with **mojawapo**. Resolve that expression before continuing: it refers to one theory, not one migrant or one language.",
    "In **Aristotle, mwanafalsafa, alitoa dhana kuwa kila kitu kimetengenezwa kwa mchanganyiko wa kitu kimoja au zaidi kati ya vitu vinne. Vitu hivyo ni ardhi, maji, hewa na moto.**, the second sentence resumes **vitu vinne** with **vitu hivyo**. The list supplies the identities of the four items. This allows the writer to separate a dense proposition from its explanation.",
    "**Kihindi na Kiurdu zinafanana kwa msamiati lakini tofauti katika hati; katika mazungumzo ya kila siku, wazungumzaji wa lugha zote mbili wanaweza kuelewana.** keeps the same pair of languages in view. The phrase **lugha zote mbili** refers back to Hindi and Urdu. The compact contrast **lakini tofauti katika hati** leaves the reader to recover that same topic rather than naming both languages again.",
    "**Kazi yake ni ya ubora na undani wa kutambulika sana hadi yeye ni mmoja wa wachache katika “majina ya kinyumbani” kati ya wanastempu. Watu wengine hushughulika na kuikusanya kazi yake pekee.** repeats **kazi yake** to maintain the topic across sentences. The extract still needs earlier context to identify whose work is discussed; cohesion can maintain a referent without naming it in every paragraph.",
    "**Sehemu ya haiba yake ni ukosefu wa maendeleo ya shirika yanayoonekana. Njia, treni na maboti huunganisha vijiji, na magari hayawezi kuvifikia kutoka nje.** also starts with a referent supplied by wider context. Inside the second sentence, **kuvifikia** points back to **vijiji**. Distinguish references you can resolve locally from those requiring a preceding passage."
   ],
   "ex": [
    [
     "Kuna nadharia nyingi kuhusu vile Sanskrit ilikuja kuwepo. Mojawapo ni kuhusu uhamaji wa Aryan kutoka magharibi hadi India waliokuja na lugha yao.",
     "There are many theories about how Sanskrit came into existence. One concerns the migration of Aryans from the west to India, bringing their language with them."
    ],
    [
     "Aristotle, mwanafalsafa, alitoa dhana kuwa kila kitu kimetengenezwa kwa mchanganyiko wa kitu kimoja au zaidi kati ya vitu vinne. Vitu hivyo ni ardhi, maji, hewa na moto.",
     "Aristotle, a philosopher, proposed that everything is made from a mixture of one or more of four things. Those things are earth, water, air and fire."
    ],
    [
     "Kihindi na Kiurdu zinafanana kwa msamiati lakini tofauti katika hati; katika mazungumzo ya kila siku, wazungumzaji wa lugha zote mbili wanaweza kuelewana.",
     "Hindi and Urdu are similar in vocabulary but different in script; in everyday conversation, speakers of both languages can understand each other."
    ],
    [
     "Kazi yake ni ya ubora na undani wa kutambulika sana hadi yeye ni mmoja wa wachache katika “majina ya kinyumbani” kati ya wanastempu. Watu wengine hushughulika na kuikusanya kazi yake pekee.",
     "His work has such recognised quality and detail that he is one of the few household names among stamp collectors. Some people specialise in collecting only his work."
    ],
    [
     "Sehemu ya haiba yake ni ukosefu wa maendeleo ya shirika yanayoonekana. Njia, treni na maboti huunganisha vijiji, na magari hayawezi kuvifikia kutoka nje.",
     "Part of its charm is the lack of visible corporate development. Paths, trains and boats connect the villages, and cars cannot reach them from outside."
    ]
   ],
   "drills": [
    [
     "Reproduce the two-sentence Sanskrit extract that introduces many theories and then selects one with mojawapo.",
     [
      "Kuna nadharia nyingi kuhusu vile Sanskrit ilikuja kuwepo. Mojawapo ni kuhusu uhamaji wa Aryan kutoka magharibi hadi India waliokuja na lugha yao."
     ]
    ],
    [
     "Reproduce the Aristotle extract that introduces four things and then identifies them with vitu hivyo.",
     [
      "Aristotle, mwanafalsafa, alitoa dhana kuwa kila kitu kimetengenezwa kwa mchanganyiko wa kitu kimoja au zaidi kati ya vitu vinne. Vitu hivyo ni ardhi, maji, hewa na moto."
     ]
    ],
    [
     "Reproduce the Hindi and Urdu comparison, preserving the reference to both languages and the script contrast.",
     [
      "Kihindi na Kiurdu zinafanana kwa msamiati lakini tofauti katika hati; katika mazungumzo ya kila siku, wazungumzaji wa lugha zote mbili wanaweza kuelewana."
     ]
    ],
    [
     "Reproduce the stamp-collector extract, retaining the repeated phrase kazi yake across its two sentences.",
     [
      "Kazi yake ni ya ubora na undani wa kutambulika sana hadi yeye ni mmoja wa wachache katika “majina ya kinyumbani” kati ya wanastempu. Watu wengine hushughulika na kuikusanya kazi yake pekee."
     ]
    ],
    [
     "Reproduce the village-access extract, preserving the reference back to the villages in kuvifikia.",
     [
      "Sehemu ya haiba yake ni ukosefu wa maendeleo ya shirika yanayoonekana. Njia, treni na maboti huunganisha vijiji, na magari hayawezi kuvifikia kutoka nje."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Following a theory through an explanation",
   "lines": [
    [
     "A",
     "Kuna nadharia nyingi kuhusu vile Sanskrit ilikuja kuwepo.",
     "There are many theories about how Sanskrit came into existence."
    ],
    [
     "B",
     "Mojawapo ni kuhusu uhamaji wa Aryan?",
     "Does one concern the Aryan migration?"
    ],
    [
     "A",
     "Mojawapo ni kuhusu uhamaji wa Aryan kutoka magharibi hadi India waliokuja na lugha yao.",
     "One concerns the migration of Aryans from the west to India, bringing their language with them."
    ],
    [
     "B",
     "Kihindi na Kiurdu zinafanana kwa msamiati?",
     "Are Hindi and Urdu similar in vocabulary?"
    ],
    [
     "A",
     "Kihindi na Kiurdu zinafanana kwa msamiati lakini tofauti katika hati; katika mazungumzo ya kila siku, wazungumzaji wa lugha zote mbili wanaweza kuelewana.",
     "Hindi and Urdu are similar in vocabulary but different in script; in everyday conversation, speakers of both languages can understand each other."
    ],
    [
     "B",
     "Wazungumzaji wa lugha zote mbili wanaweza kuelewana.",
     "Speakers of both languages can understand each other."
    ]
   ],
   "qs": [
    {
     "q": "What set does mojawapo select from?",
     "a": [
      "The theories about the origin of Sanskrit.",
      "The theories."
     ]
    },
    {
     "q": "Which two languages does lugha zote mbili refer to?",
     "a": [
      "Hindi and Urdu."
     ]
    }
   ]
  },
  "text": {
   "title": "Three explanatory extracts: tracing the references",
   "kind": "Article",
   "paras": [
    [
     "Kuna nadharia nyingi kuhusu vile Sanskrit ilikuja kuwepo. Mojawapo ni kuhusu uhamaji wa Aryan kutoka magharibi hadi India waliokuja na lugha yao.",
     "There are many theories about how Sanskrit came into existence. One concerns the migration of Aryans from the west to India, bringing their language with them."
    ],
    [
     "Aristotle, mwanafalsafa, alitoa dhana kuwa kila kitu kimetengenezwa kwa mchanganyiko wa kitu kimoja au zaidi kati ya vitu vinne. Vitu hivyo ni ardhi, maji, hewa na moto.",
     "Aristotle, a philosopher, proposed that everything is made from a mixture of one or more of four things. Those things are earth, water, air and fire."
    ],
    [
     "Kazi yake ni ya ubora na undani wa kutambulika sana hadi yeye ni mmoja wa wachache katika “majina ya kinyumbani” kati ya wanastempu. Watu wengine hushughulika na kuikusanya kazi yake pekee.",
     "His work has such recognised quality and detail that he is one of the few household names among stamp collectors. Some people specialise in collecting only his work."
    ]
   ],
   "qs": [
    {
     "q": "In the first extract, is the migration account presented as the only theory?",
     "a": [
      "No, it is one of several theories."
     ]
    },
    {
     "q": "What does vitu hivyo refer back to in the second extract?",
     "a": [
      "The four things in Aristotle's proposition.",
      "The four things."
     ]
    },
    {
     "q": "What do some collectors collect exclusively in the third extract?",
     "a": [
      "The work of the person being discussed.",
      "His work."
     ]
    },
    {
     "q": "Can the third extract alone tell you the artist's name?",
     "a": [
      "No, earlier context is needed.",
      "No."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Narrative time and perspective",
  "goal": "Reconstruct a narrative timeline while distinguishing earlier background, a turning point and simultaneous detail.",
  "can": [
   "Interpret walikuwa wameshinda and walikuwa wameoana as earlier background to a past event.",
   "Use alipoamka and tangu siku hiyo kuendelea to locate a turning point and its aftermath.",
   "Read akikimbia huku macho yaking'aa as overlapping details rather than successive events."
  ],
  "words": [
   [
    "alipoamka",
    "when he or she woke up",
    "v"
   ],
   [
    "alikumbuka",
    "he or she remembered",
    "v"
   ],
   [
    "ndoto",
    "dream",
    "n"
   ],
   [
    "kisa",
    "experience; incident; story",
    "n"
   ],
   [
    "tangu siku hiyo kuendelea",
    "from that day onward",
    "phrase"
   ],
   [
    "kusahau",
    "to forget",
    "v"
   ],
   [
    "walikuwa wameshinda",
    "they had won",
    "phrase"
   ],
   [
    "zilizopita",
    "previous; past",
    "adj"
   ],
   [
    "walikuwa wameoana",
    "they had married",
    "phrase"
   ],
   [
    "wakaja",
    "and they came",
    "v"
   ],
   [
    "akikimbia",
    "running; while running",
    "v"
   ],
   [
    "yaking'aa",
    "shining; while shining",
    "v"
   ]
  ],
  "grammar": {
   "title": "Separating story order from event order",
   "summary": "Wanandoa hao walikuwa wameoana katika Texas mwaka mmoja uliopita na wakaja Buffalo kusherehekea na marafiki na jamaa. places the wedding before the later visit.",
   "body": [
    "**Ilikuwa mechi ya mwisho kwa All Blacks, ambao tayari walikuwa wameshinda kombe wiki mbili zilizopita.** opens with a match and then looks backward to an earlier victory. **Tayari walikuwa wameshinda** marks that victory as already achieved at the narrative reference point. The order of mention is therefore not the order of events.",
    "**Wanandoa hao walikuwa wameoana katika Texas mwaka mmoja uliopita na wakaja Buffalo kusherehekea na marafiki na jamaa.** gives earlier background before moving into the visit. Pair **walikuwa wameoana** with the earlier wedding and **wakaja** with the subsequent arrival. These attested forms let you distinguish a background event from the main movement of the account.",
    "**Alipoamka, alikumbuka ndoto hiyo kama kisa kibaya, na tangu siku hiyo kuendelea, alianza kusahau idadi kubwa ya maelezo muhimu sana ya maisha yake.** contains a turning point and an aftermath. **Alipoamka** anchors the recollection at waking; **tangu siku hiyo kuendelea** shifts the account toward the period beginning that day. Remembering the dream and beginning to forget life details are different developments.",
    "**Alikuja akikimbia huku macho yaking'aa.** presents arrival, running and shining eyes together. The phrases **akikimbia** and **huku macho yaking'aa** add simultaneous detail; they do not require three consecutive events. This is useful when reconstructing a scene from a witness's perspective.",
    "**Il-76 imekuwa sehemu kuu ya wanajeshi wa Urusi na Sovieti tangu miaka ya 1970, na tayari walikuwa wameona ajali mbaya huko Urusi mwezi uliopita.** combines a broad historical span with an earlier accident. Treat **mwezi uliopita**, like **wiki mbili zilizopita** in the match example, as relative to the source account's time frame. An archived account does not automatically refer to the reader's current month or week."
   ],
   "ex": [
    [
     "Alipoamka, alikumbuka ndoto hiyo kama kisa kibaya, na tangu siku hiyo kuendelea, alianza kusahau idadi kubwa ya maelezo muhimu sana ya maisha yake.",
     "When he woke up, he remembered that dream as a terrible experience, and from that day onward he began forgetting many very important details of his life."
    ],
    [
     "Ilikuwa mechi ya mwisho kwa All Blacks, ambao tayari walikuwa wameshinda kombe wiki mbili zilizopita.",
     "It was the final match for the All Blacks, who had already won the cup two weeks earlier."
    ],
    [
     "Wanandoa hao walikuwa wameoana katika Texas mwaka mmoja uliopita na wakaja Buffalo kusherehekea na marafiki na jamaa.",
     "The couple had married in Texas a year earlier and came to Buffalo to celebrate with friends and relatives."
    ],
    [
     "Il-76 imekuwa sehemu kuu ya wanajeshi wa Urusi na Sovieti tangu miaka ya 1970, na tayari walikuwa wameona ajali mbaya huko Urusi mwezi uliopita.",
     "The Il-76 has been a major component of the Russian and Soviet military since the 1970s, and they had already seen a serious accident in Russia the previous month."
    ],
    [
     "Alikuja akikimbia huku macho yaking'aa.",
     "She came running with her eyes shining."
    ]
   ],
   "drills": [
    [
     "Translate: When he woke up, he remembered that dream as a terrible experience, and from that day onward he began forgetting many very important details of his life.",
     [
      "Alipoamka, alikumbuka ndoto hiyo kama kisa kibaya, na tangu siku hiyo kuendelea, alianza kusahau idadi kubwa ya maelezo muhimu sana ya maisha yake."
     ]
    ],
    [
     "Translate: It was the final match for the All Blacks, who had already won the cup two weeks earlier.",
     [
      "Ilikuwa mechi ya mwisho kwa All Blacks, ambao tayari walikuwa wameshinda kombe wiki mbili zilizopita."
     ]
    ],
    [
     "Translate: The couple had married in Texas a year earlier and came to Buffalo to celebrate with friends and relatives.",
     [
      "Wanandoa hao walikuwa wameoana katika Texas mwaka mmoja uliopita na wakaja Buffalo kusherehekea na marafiki na jamaa."
     ]
    ],
    [
     "Translate: The Il-76 has been a major component of the Russian and Soviet military since the 1970s, and they had already seen a serious accident in Russia the previous month.",
     [
      "Il-76 imekuwa sehemu kuu ya wanajeshi wa Urusi na Sovieti tangu miaka ya 1970, na tayari walikuwa wameona ajali mbaya huko Urusi mwezi uliopita."
     ]
    ],
    [
     "Describe her arrival with running and shining eyes as simultaneous details: She came running with her eyes shining.",
     [
      "Alikuja akikimbia huku macho yaking'aa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reconstructing a remembered scene",
   "lines": [
    [
     "A",
     "Alipoamka, alikumbuka nini?",
     "When he woke up, what did he remember?"
    ],
    [
     "B",
     "Alikumbuka ndoto hiyo kama kisa kibaya.",
     "He remembered that dream as a terrible experience."
    ],
    [
     "A",
     "Alianza kusahau nini?",
     "What did he begin to forget?"
    ],
    [
     "B",
     "Alianza kusahau idadi kubwa ya maelezo muhimu sana ya maisha yake.",
     "He began to forget many very important details of his life."
    ],
    [
     "A",
     "Katika ndoto hiyo, msichana huyo alikuja akikimbia?",
     "In that dream, did that girl come running?"
    ],
    [
     "B",
     "Alikuja akikimbia huku macho yaking'aa.",
     "She came running with her eyes shining."
    ]
   ],
   "qs": [
    {
     "q": "What event anchors the man's recollection?",
     "a": [
      "Waking up.",
      "He woke up."
     ]
    },
    {
     "q": "What was happening as the girl arrived?",
     "a": [
      "She was running and her eyes were shining."
     ]
    },
    {
     "q": "Does the dialogue identify the girl's arrival as part of the dream?",
     "a": [
      "Yes."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word reconstruction of a dream and its aftermath. Begin at waking, look back to events inside the dream, and distinguish earlier background from simultaneous detail. Use the supplied words and attested patterns.",
   "sub": "Give the reader a clear reference point, an earlier event with walikuwa wameoana or walikuwa wameshinda, and simultaneous detail with akikimbia or yaking'aa. Make any change of viewpoint explicit.",
   "use": [
    "alipoamka",
    "walikuwa wameoana",
    "akikimbia"
   ],
   "model": [
    "Alipoamka, alikumbuka ndoto hiyo kama kisa kibaya. Chumba kilikuwa kimya, na jua lilikuwa bado halijachomoza. Katika ndoto hiyo, wanandoa wawili walikuwa wameoana Texas mwaka mmoja kabla, kisha wakaja Buffalo kusherehekea na marafiki na jamaa. Yeye alikuwa mmoja wa wageni, akiwatazama wote kutoka nyuma ya ukumbi. Wageni walikuwa wakicheka, lakini bwana harusi alikuwa akisitasita mlangoni. Ghafla, mlango ulifungwa kwa kishindo, na msichana mmoja akaja akikimbia huku macho yake yaking'aa. Kwa mtazamo wa msichana huyo, ilikuwa siku ya furaha, kwa sababu alikuwa amewatafuta wanandoa hao kwa muda mrefu. Kwa mtazamo wa bwana harusi, ilikuwa aibu, kwa sababu alikuwa amesahau jina la msichana huyo. Hapo ndipo ndoto ilipoisha. Tangu siku hiyo, mwotaji alianza kusahau maelezo muhimu ya maisha yake mwenyewe, lakini hakuisahau ndoto hiyo.",
    "The model establishes waking as the reference point, moves into the dream with earlier background (walikuwa wameoana) and simultaneous detail (akikimbia, yaking'aa), marks each change of viewpoint with kwa mtazamo wa, and returns to the aftermath with tangu siku hiyo."
   ]
  }
 }
]);
