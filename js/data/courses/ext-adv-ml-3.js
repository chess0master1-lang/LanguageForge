import { advBlock } from './_adv.js';

// Malayalam B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ML_3 = advBlock('ml', 35, [
 {
  "level": "A1",
  "title": "നീല, പച്ച, ചുവന്ന: colours and describing things",
  "goal": "Describe people, animals and things with a colour or size word.",
  "can": [
   "Put a colour before a noun: ഒരു പച്ച കുപ്പായം",
   "Say what colour something is: കടല്‍ നീലയാണ്",
   "Read and write a short description of yourself and your things"
  ],
  "words": [
   [
    "നീല",
    "blue",
    "adj",
    "nīla"
   ],
   [
    "പച്ച",
    "green",
    "adj",
    "pacca"
   ],
   [
    "ചുവന്ന",
    "red (before a noun)",
    "adj",
    "cuvanna"
   ],
   [
    "കറുത്ത",
    "black (before a noun)",
    "adj",
    "kaṟutta"
   ],
   [
    "മഞ്ഞ",
    "yellow",
    "adj",
    "mañña"
   ],
   [
    "വെള്ള",
    "white",
    "adj",
    "veḷḷa"
   ],
   [
    "നിറം",
    "colour",
    "n",
    "niṟaṁ"
   ],
   [
    "കുപ്പായം",
    "shirt, garment",
    "n",
    "kuppāyaṁ"
   ],
   [
    "പട്ടി",
    "dog",
    "n",
    "paṭṭi"
   ],
   [
    "പൂച്ച",
    "cat",
    "n",
    "pūcca"
   ],
   [
    "മുടി",
    "hair",
    "n",
    "muṭi"
   ],
   [
    "ആകാശം",
    "sky",
    "n",
    "ākāśaṁ"
   ],
   [
    "സഹോദരി",
    "sister",
    "n",
    "sahōdari"
   ],
   [
    "മേശ",
    "table",
    "n",
    "mēśa"
   ]
  ],
  "grammar": {
   "title": "Colour words before and after the noun",
   "summary": "A colour goes straight before the noun and does not change: ഒരു പച്ച കുപ്പായം (a green shirt).",
   "body": [
    "The describing word comes **before** the noun, as in English: **പച്ച കുപ്പായം** (green shirt), **ചുവന്ന പേന** (red pen). See എനിക്ക് ഒരു പച്ച കുപ്പായം ഉണ്ട്.",
    "You can put two describing words together: **ചെറിയ കറുത്ത പട്ടി** (small black dog), as in അവള്‍ക്കൊരു ചെറിയ കറുത്ത പട്ടിയുണ്ട്.",
    "To say “is blue”, put **ആണ്** after the colour. The two join with a y-sound: നീല + ആണ് → **നീലയാണ്**: കടല്‍ നീലയാണ്."
   ],
   "ex": [
    [
     "എനിക്ക് ഒരു പച്ച കുപ്പായം ഉണ്ട്.",
     "enikk oru pacca kuppāyaṁ uṇṭ. — I have a green shirt."
    ],
    [
     "കടല്‍ നീലയാണ്.",
     "kaṭal nīlayāṇ. — The sea is blue."
    ],
    [
     "അവള്‍ക്കൊരു ചെറിയ കറുത്ത പട്ടിയുണ്ട്.",
     "avaḷkkoru ceṟiya kaṟutta paṭṭiyuṇṭ. — She has a small black dog."
    ],
    [
     "അതൊരു ചുവന്ന പേനയാണോ?",
     "atoru cuvanna pēnayāṇō? — Is that a red pen?"
    ],
    [
     "അമ്മ എനിക്ക് ഒരു നീല തൊപ്പി മേടിച്ചു തന്നു.",
     "amma enikk oru nīla toppi mēṭiccu tannu. — Mother bought me a blue cap."
    ],
    [
     "അവളുടെ മുടി നീണ്ടതാണ്.",
     "avaḷuṭe muṭi nīṇṭatāṇ. — Her hair is long."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: The sea is blue.",
     [
      "കടല്‍ നീലയാണ്."
     ]
    ],
    [
     "Say in Malayalam: I have a green shirt.",
     [
      "എനിക്ക് ഒരു പച്ച കുപ്പായം ഉണ്ട്."
     ]
    ],
    [
     "Say in Malayalam: Is that a red pen?",
     [
      "അതൊരു ചുവന്ന പേനയാണോ?"
     ]
    ],
    [
     "Say in Malayalam: Her hair is long.",
     [
      "അവളുടെ മുടി നീണ്ടതാണ്."
     ]
    ],
    [
     "Say in Malayalam: a green shirt",
     [
      "പച്ച കുപ്പായം",
      "ഒരു പച്ച കുപ്പായം"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who is that girl?",
   "lines": [
    [
     "A",
     "ആരാണ് ആ പെൺകുട്ടി?",
     "ārāṇ ā peṇkuṭṭi? — Who's that girl?"
    ],
    [
     "B",
     "അവൾ എന്റെ സഹോദരിയാണ്.",
     "avaḷ enṟe sahōdariyāṇ. — She is my sister."
    ],
    [
     "A",
     "അവളുടെ മുടി നീണ്ടതാണ്.",
     "avaḷuṭe muṭi nīṇṭatāṇ. — Her hair is long."
    ],
    [
     "B",
     "അതെ. അവള്‍ക്കൊരു ചെറിയ കറുത്ത പട്ടിയുണ്ട്.",
     "ate. avaḷkkoru ceṟiya kaṟutta paṭṭiyuṇṭ. — Yes. She has a small black dog."
    ],
    [
     "A",
     "അവൾക്ക് പച്ച നിറം ഇഷ്ടമാണോ?",
     "avaḷkk pacca niṟaṁ iṣṭamāṇō? — Does she like the colour green?"
    ],
    [
     "B",
     "അതെ, അവൾക്ക് ഒരു പച്ച കുപ്പായം ഉണ്ട്.",
     "ate, avaḷkk oru pacca kuppāyaṁ uṇṭ. — Yes, she has a green shirt."
    ]
   ],
   "qs": [
    {
     "q": "Who is the girl?",
     "a": [
      "B’s sister",
      "his sister",
      "her sister"
     ]
    },
    {
     "q": "What animal does she have?",
     "a": [
      "a small black dog",
      "a dog",
      "a black dog"
     ]
    }
   ]
  },
  "text": {
   "title": "Emily’s things",
   "kind": "Story",
   "paras": [
    [
     "എന്റെ പേര് എമിലി. എനിക്ക് രണ്ട് സഹോദരന്മാരും ഒരു സഹോദരിയും ഉണ്ട്.",
     "enṟe pēr emili. enikk raṇṭ sahōdaranmāruṁ oru sahōdariyuṁ uṇṭ. — My name is Emily. I have two brothers and a sister."
    ],
    [
     "അമ്മ എനിക്ക് ഒരു നീല തൊപ്പി മേടിച്ചു തന്നു. എനിക്ക് ഒരു പച്ച കുപ്പായം ഉണ്ട്.",
     "amma enikk oru nīla toppi mēṭiccu tannu. enikk oru pacca kuppāyaṁ uṇṭ. — Mother bought me a blue cap. I have a green shirt."
    ],
    [
     "എനിക്ക് കടൽ ഇഷ്ടമാണ്. കടല്‍ നീലയാണ്. ആകാശവും നീലയാണ്.",
     "enikk kaṭal iṣṭamāṇ. kaṭal nīlayāṇ. ākāśavuṁ nīlayāṇ. — I like the sea. The sea is blue. The sky is blue too."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the cap?",
     "a": [
      "blue"
     ]
    },
    {
     "q": "How many brothers does Emily have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What else is blue, like the sea?",
     "a": [
      "the sky",
      "sky"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4–5 short sentences about yourself: your name, your family, and two things you have with their colours.",
   "sub": "A name sentence, one family sentence with ഉണ്ട്, two things with a colour before the noun.",
   "use": [
    "പച്ച",
    "പൂച്ച"
   ],
   "model": [
    "എന്റെ പേര് ജാക്ക് എന്നാണ്. എനിക്ക് ഒരു സഹോദരി ഉണ്ട്. എനിക്ക് ഒരു പച്ച കുപ്പായം ഉണ്ട്. എനിക്ക് ഒരു കറുത്ത പൂച്ച ഉണ്ട്. എനിക്ക് കടൽ ഇഷ്ടമാണ്.",
    "Short, complete sentences; each colour stands before its noun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "വരാൻ പറ്റുമോ? Invitations and arrangements",
  "goal": "Invite a friend, accept or turn down an invitation, and fix a time.",
  "can": [
   "Invite with -ആൻ പറ്റുമോ? and വരില്ലേ?",
   "Suggest something with -ആലോ?",
   "Accept with -ആം and thank someone for an invitation"
  ],
  "words": [
   [
    "വിരുന്നിലേക്ക്",
    "to the party, to the feast",
    "n",
    "virunnilēkk"
   ],
   [
    "ക്ഷണിച്ചതിന്",
    "for having invited",
    "phrase",
    "kṣaṇiccatin"
   ],
   [
    "സമ്മാനം",
    "present, gift",
    "n",
    "sammānaṁ"
   ],
   [
    "അവധിദിവസമാണ്",
    "it is a holiday",
    "phrase",
    "avadhidivasamāṇ"
   ],
   [
    "പിറന്നാൾ",
    "birthday",
    "n",
    "piṟannāḷ"
   ],
   [
    "ഞായറാഴ്ച",
    "Sunday",
    "n",
    "ñāyaṟāḻca"
   ],
   [
    "വ്യാഴാഴ്ച",
    "Thursday",
    "n",
    "vyāḻāḻca"
   ],
   [
    "വൈകുന്നേരം",
    "evening",
    "n",
    "vaikunnēraṁ"
   ],
   [
    "പറ്റുമോ",
    "is it possible? can (you)?",
    "v",
    "paṟṟumō"
   ],
   [
    "വരില്ലേ",
    "won’t (you) come?",
    "v",
    "varillē"
   ],
   [
    "എപ്പോഴെങ്കിലും",
    "some time, at any time",
    "adv",
    "eppōḻeṅkiluṁ"
   ],
   [
    "വിളിക്കാം",
    "(I) will call",
    "v",
    "viḷikkāṁ"
   ],
   [
    "സമയമില്ല",
    "there is no time",
    "phrase",
    "samayamilla"
   ],
   [
    "തീർച്ചയായും",
    "certainly, of course",
    "adv",
    "tīrccayāyuṁ"
   ]
  ],
  "grammar": {
   "title": "Inviting and suggesting: -ആൻ പറ്റുമോ, -ഇല്ലേ, -ആലോ",
   "summary": "ഞായറാഴ്ച വൈകുന്നേരം നിനക്ക് വരാൻ പറ്റുമോ? means “Can you come on Sunday evening?”",
   "body": [
    "**-ആൻ പറ്റുമോ?** asks whether something is possible. The person is in the “to” form: **നിനക്ക് വരാൻ പറ്റുമോ?** (can you come?).",
    "**വരില്ലേ?** (“won’t you come?”) is a warm invitation that hopes for yes: അടുത്ത ഞായറാഴ്ച നീ എന്റെ വീട്ടിലേക്ക് **വരില്ലേ?**",
    "**-ആലോ?** after a verb means “how about …?”: ഒരു കാപ്പി **കുടിച്ചാലോ?** (how about a coffee?).",
    "Answer with **-ആം** to offer or agree: ഞങ്ങൾ നാളെ **വരാം** (we’ll come tomorrow). To thank someone, use **ക്ഷണിച്ചതിന് നന്ദി**, as in എന്നെ വിരുന്നിലേക്ക് ക്ഷണിച്ചതിന് നന്ദി."
   ],
   "ex": [
    [
     "ഞായറാഴ്ച വൈകുന്നേരം നിനക്ക് വരാൻ പറ്റുമോ?",
     "ñāyaṟāḻca vaikunnēraṁ ninakk varān paṟṟumō? — Can you come on Sunday evening?"
    ],
    [
     "അടുത്ത ഞായറാഴ്ച നീ എന്റെ വീട്ടിലേക്ക് വരില്ലേ?",
     "aṭutta ñāyaṟāḻca nī enṟe vīṭṭilēkk varillē? — Won't you come to my house next Sunday?"
    ],
    [
     "ഒരു കാപ്പി കുടിച്ചാലോ?",
     "oru kāppi kuṭiccālō? — How about a coffee?"
    ],
    [
     "എന്നെ വിരുന്നിലേക്ക് ക്ഷണിച്ചതിന് നന്ദി.",
     "enne virunnilēkk kṣaṇiccatin nandi. — Thank you for inviting me to the party."
    ],
    [
     "ഞാൻ നിന്നെ പിന്നെ എപ്പോഴെങ്കിലും വിളിക്കാം.",
     "ñān ninne pinne eppōḻeṅkiluṁ viḷikkāṁ. — I'll call you some other time."
    ],
    [
     "അടുത്ത വ്യാഴാഴ്ച ഒരു അവധിദിവസമാണ്.",
     "aṭutta vyāḻāḻca oru avadhidivasamāṇ. — Next Thursday is a holiday."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: Can you come on Sunday evening? (to a friend)",
     [
      "ഞായറാഴ്ച വൈകുന്നേരം നിനക്ക് വരാൻ പറ്റുമോ?"
     ]
    ],
    [
     "Say in Malayalam: How about a coffee?",
     [
      "ഒരു കാപ്പി കുടിച്ചാലോ?"
     ]
    ],
    [
     "Say in Malayalam: Thank you for inviting me to the party.",
     [
      "എന്നെ വിരുന്നിലേക്ക് ക്ഷണിച്ചതിന് നന്ദി."
     ]
    ],
    [
     "Say in Malayalam: Won't you come to my house next Sunday? (to a friend)",
     [
      "അടുത്ത ഞായറാഴ്ച നീ എന്റെ വീട്ടിലേക്ക് വരില്ലേ?"
     ]
    ],
    [
     "Say in Malayalam: Next Thursday is a holiday.",
     [
      "അടുത്ത വ്യാഴാഴ്ച ഒരു അവധിദിവസമാണ്."
     ]
    ],
    [
     "Say in Malayalam: We will come tomorrow. (agreeing; “we” without the listener)",
     [
      "ഞങ്ങൾ നാളെ വരാം",
      "നാളെ ഞങ്ങൾ വരാം"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "When can you come?",
   "lines": [
    [
     "A",
     "അടുത്ത ഞായറാഴ്ച നീ എന്റെ വീട്ടിലേക്ക് വരില്ലേ?",
     "aṭutta ñāyaṟāḻca nī enṟe vīṭṭilēkk varillē? — Won't you come to my house next Sunday?"
    ],
    [
     "B",
     "ക്ഷമിക്കണം, ഞായറാഴ്ച എനിക്ക് സമയമില്ല.",
     "kṣamikkaṇaṁ, ñāyaṟāḻca enikk samayamilla. — Sorry, I have no time on Sunday."
    ],
    [
     "A",
     "തിങ്കളാഴ്ച വൈകുന്നേരം നിനക്ക് വരാൻ പറ്റുമോ?",
     "tiṅkaḷāḻca vaikunnēraṁ ninakk varān paṟṟumō? — Can you come on Monday evening?"
    ],
    [
     "B",
     "തീർച്ചയായും വരാം. എത്ര മണിക്ക്?",
     "tīrccayāyuṁ varāṁ. etra maṇikk? — Of course I’ll come. At what time?"
    ],
    [
     "A",
     "അഞ്ച് മണിക്ക്. നമുക്ക് ഒരു കാപ്പി കുടിക്കാം.",
     "añc maṇikk. namukk oru kāppi kuṭikkāṁ. — At five. Let’s have a coffee."
    ],
    [
     "B",
     "ശരി. എന്നെ ക്ഷണിച്ചതിന് നന്ദി.",
     "śari. enne kṣaṇiccatin nandi. — All right. Thank you for inviting me."
    ]
   ],
   "qs": [
    {
     "q": "Why can’t B come on Sunday?",
     "a": [
      "no time",
      "B has no time",
      "busy"
     ]
    },
    {
     "q": "When will they meet?",
     "a": [
      "Monday evening at five",
      "Monday at five",
      "Monday evening"
     ]
    }
   ]
  },
  "text": {
   "title": "A birthday message",
   "kind": "Letter",
   "paras": [
    [
     "അടുത്ത വ്യാഴാഴ്ച ഒരു അവധിദിവസമാണ്. അന്ന് എന്റെ പിറന്നാൾ ആണ്.",
     "aṭutta vyāḻāḻca oru avadhidivasamāṇ. ann enṟe piṟannāḷ āṇ. — Next Thursday is a holiday. It is my birthday that day."
    ],
    [
     "വൈകുന്നേരം ഞങ്ങളുടെ വീട്ടിൽ ഒരു വിരുന്ന് ഉണ്ട്. നിനക്ക് വരാൻ പറ്റുമോ?",
     "vaikunnēraṁ ñaṅṅaḷuṭe vīṭṭil oru virunn uṇṭ. ninakk varān paṟṟumō? — In the evening there is a party at our house. Can you come?"
    ],
    [
     "അമ്മ നന്നായി പാചകം ചെയ്യും. എന്നെ വിളിക്കാൻ മറക്കരുത്.",
     "amma nannāyi pācakaṁ ceyyuṁ. enne viḷikkān maṟakkarut. — Mother cooks well. Don’t forget to call me."
    ]
   ],
   "qs": [
    {
     "q": "What day is the party?",
     "a": [
      "Thursday",
      "next Thursday"
     ]
    },
    {
     "q": "What is being celebrated?",
     "a": [
      "a birthday",
      "the writer’s birthday",
      "birthday"
     ]
    },
    {
     "q": "What must the reader not forget?",
     "a": [
      "to call",
      "to call the writer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Your friend has invited you to a birthday party on Thursday evening. Write a reply of 4–6 sentences: thank your friend, say whether you can come and when, and suggest something.",
   "sub": "Thanks for the invitation, a clear yes or no, a time, and one suggestion.",
   "use": [
    "ക്ഷണിച്ചതിന്",
    "വൈകുന്നേരം",
    "സമ്മാനം"
   ],
   "model": [
    "എന്നെ വിരുന്നിലേക്ക് ക്ഷണിച്ചതിന് നന്ദി. തീർച്ചയായും ഞാൻ വരാം. വ്യാഴാഴ്ച വൈകുന്നേരം അഞ്ച് മണിക്ക് ഞാൻ എത്തും. ഞാൻ നിനക്ക് ഒരു നല്ല സമ്മാനം തരാം. ഞായറാഴ്ച നമുക്ക് ഒരു സിനിമ കണ്ടാലോ?",
    "Thanks first, a clear yes with a time, then a suggestion with -ആലോ."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and informal requests: പറയാമോ? and പറ, നോക്ക്",
  "goal": "Ask a stranger politely and a friend informally, and hear the difference.",
  "can": [
   "Ask a stranger politely with ദയവിട്ട് … -ആമോ?",
   "Soften a request with ഒന്ന് or ഒന്നുകൂടി",
   "Recognise the informal commands വാ, നോക്ക് and പറ"
  ],
  "words": [
   [
    "ക്ഷമിക്കണം",
    "sorry, excuse me (polite)",
    "phrase",
    "kṣamikkaṇaṁ"
   ],
   [
    "ദയവിട്ട്",
    "kindly, please",
    "adv",
    "dayaviṭṭ"
   ],
   [
    "ഒന്നുകൂടി",
    "once more",
    "adv",
    "onnukūṭi"
   ],
   [
    "വിശദമായി",
    "in detail",
    "adv",
    "viśadamāyi"
   ],
   [
    "പറയാമോ",
    "could (you) say? (polite)",
    "v",
    "paṟayāmō"
   ],
   [
    "പറ",
    "say! tell! (informal)",
    "v",
    "paṟa"
   ],
   [
    "നോക്ക്",
    "look! (informal)",
    "v",
    "nōkk"
   ],
   [
    "വാ",
    "come! (informal)",
    "v",
    "vā"
   ],
   [
    "മനസ്സിലാകുന്നില്ല",
    "(I) don’t understand",
    "v",
    "manassilākunnilla"
   ],
   [
    "ചിത്രത്തില്‍",
    "in the picture",
    "n",
    "citrattil"
   ],
   [
    "ചന്തയില്‍",
    "in the market",
    "n",
    "cantayil"
   ],
   [
    "കടക്കാരന്‍",
    "shopkeeper",
    "n",
    "kaṭakkāran"
   ],
   [
    "ഉറക്കെ",
    "loudly",
    "adv",
    "uṟakke"
   ]
  ],
  "grammar": {
   "title": "Polite -ആമോ? and the informal bare verb",
   "summary": "To a stranger: ദയവിട്ട് അത് ഒന്നുകൂടി പറയാമോ? (Can you please say that again?)",
   "body": [
    "**-ആമോ?** turns a command into a polite question: **പറയാമോ?** (could you say?). With ദയവിട്ട് it suits strangers: ദയവിട്ട് അത് ഒന്നുകൂടി **പറയാമോ?**",
    "**ഒന്ന്** (“once, a little”) makes a request softer: **ഒന്ന്‍** വിശദമായി പറയാമോ? (could you explain a little?).",
    "Friends and family use the short verb with no ending: **വാ** (come), **നോക്ക്** (look), **പറ** (tell). In the corpus a mother says “**വാ**. നമുക്കു ചന്തയില്‍ പോയി നിനക്കെന്തെങ്കിലും വാങ്ങാം” to her son.",
    "Match the word for “you” to the verb: polite **നിങ്ങളുടെ** കൈയ്യിൽ ഒരു ഇംഗ്ലീഷ് നിഘണ്ടുവുണ്ടോ?, informal വേറെ എന്തൊക്കെയുണ്ട് **നിന്‍റെ** കൈയില്‍?"
   ],
   "ex": [
    [
     "ദയവിട്ട് അത് ഒന്നുകൂടി പറയാമോ?",
     "dayaviṭṭ at onnukūṭi paṟayāmō? — Can you please say that again?"
    ],
    [
     "നിങ്ങള്‍ പറയുന്നത് എനിക്ക് മനസ്സിലാകുന്നില്ല. ഒന്ന്‍ വിശദമായി പറയാമോ?",
     "niṅṅaḷ paṟayunnat enikk manassilākunnilla. onn viśadamāyi paṟayāmō? — I don’t understand what you are saying. Could you explain it in detail?"
    ],
    [
     "നിങ്ങളുടെ കൈയ്യിൽ ഒരു ഇംഗ്ലീഷ് നിഘണ്ടുവുണ്ടോ?",
     "niṅṅaḷuṭe kaiyyil oru iṁglīṣ nighaṇṭuvuṇṭō? — Do you have an English dictionary?"
    ],
    [
     "വേറെ എന്തൊക്കെയുണ്ട് നിന്‍റെ കൈയില്‍?",
     "vēṟe entokkeyuṇṭ ninṟe kaiyil? — What else do you have?"
    ],
    [
     "നീ ആ ചിത്രത്തില്‍ എന്താണ് കാണുന്നത്?",
     "nī ā citrattil entāṇ kāṇunnat? — What do you see in the picture?"
    ],
    [
     "\"വാ. നമുക്കു ചന്തയില്‍ പോയി നിനക്കെന്തെങ്കിലും വാങ്ങാം,\" അമ്മ പറഞ്ഞു.",
     "\"vā. namukku cantayil pōyi ninakkenteṅkiluṁ vāṅṅāṁ,\" amma paṟaññu. — “Come, let's go to the market and get you something,” said Amma."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: Can you please say that again? (polite, to a stranger)",
     [
      "ദയവിട്ട് അത് ഒന്നുകൂടി പറയാമോ?"
     ]
    ],
    [
     "Say in Malayalam: Do you have an English dictionary? (polite)",
     [
      "നിങ്ങളുടെ കൈയ്യിൽ ഒരു ഇംഗ്ലീഷ് നിഘണ്ടുവുണ്ടോ?"
     ]
    ],
    [
     "Say in Malayalam: What else do you have? (informal)",
     [
      "വേറെ എന്തൊക്കെയുണ്ട് നിന്‍റെ കൈയില്‍?"
     ]
    ],
    [
     "Say in Malayalam, politely: Could you explain in detail?",
     [
      "ഒന്ന്‍ വിശദമായി പറയാമോ?",
      "വിശദമായി പറയാമോ?",
      "ഒന്ന് വിശദമായി പറയാമോ?"
     ]
    ],
    [
     "Say “Come!” to your little brother. (one word, informal)",
     [
      "വാ",
      "വാ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the bookshop",
   "lines": [
    [
     "A",
     "ക്ഷമിക്കണം, നിങ്ങളുടെ കൈയ്യിൽ ഒരു മലയാളം നിഘണ്ടുവുണ്ടോ?",
     "kṣamikkaṇaṁ, niṅṅaḷuṭe kaiyyil oru malayāḷaṁ nighaṇṭuvuṇṭō? — Excuse me, do you have a Malayalam dictionary?"
    ],
    [
     "B",
     "ഉണ്ട്. ഇവിടെ വരൂ.",
     "uṇṭ. iviṭe varū. — Yes. Please come here."
    ],
    [
     "A",
     "നോക്ക്, അനിൽ! ഈ നിഘണ്ടു വളരെ ചെറുതാണ്.",
     "nōkk, anil! ī nighaṇṭu vaḷare ceṟutāṇ. — Look, Anil! This dictionary is very small."
    ],
    [
     "C",
     "എനിക്ക് ഈ പുസ്തകം വേണം!",
     "enikk ī pustakaṁ vēṇaṁ! — I want this book!"
    ],
    [
     "A",
     "ദയവിട്ട് വില ഒന്നുകൂടി പറയാമോ?",
     "dayaviṭṭ vila onnukūṭi paṟayāmō? — Could you please say the price once more?"
    ],
    [
     "B",
     "നൂറ് രൂപ.",
     "nūṟ rūpa. — A hundred rupees."
    ],
    [
     "A",
     "ശരി, നന്ദി. വാ അനിൽ, നമുക്ക് പോകാം.",
     "śari, nandi. vā anil, namukk pōkāṁ. — All right, thank you. Come, Anil, let’s go."
    ]
   ],
   "qs": [
    {
     "q": "What does A want to buy?",
     "a": [
      "a Malayalam dictionary",
      "a dictionary"
     ]
    },
    {
     "q": "Who does A speak to informally?",
     "a": [
      "Anil",
      "his friend Anil"
     ]
    },
    {
     "q": "How much is it?",
     "a": [
      "100 rupees",
      "a hundred rupees",
      "one hundred rupees"
     ]
    }
   ]
  },
  "text": {
   "title": "Anil at the market",
   "kind": "Story",
   "paras": [
    [
     "അനിലിനു ദേഷ്യം വന്നു. \"വാ. നമുക്കു ചന്തയില്‍ പോയി നിനക്കെന്തെങ്കിലും വാങ്ങാം,\" അമ്മ പറഞ്ഞു.",
     "anilinu dēṣyaṁ vannu. \"vā. namukku cantayil pōyi ninakkenteṅkiluṁ vāṅṅāṁ,\" amma paṟaññu. — Anil got angry. “Come. Let’s go to the market and buy you something,” said Mother."
    ],
    [
     "ചന്തയിലെത്തിയിട്ടും അനിലിന്റെ ദേഷ്യം മാറിയില്ല. \"എനിക്ക് ആ പുസ്തകം വേണം!\" അനില്‍ പറഞ്ഞു. \"അതല്ല. ഇതെടുത്തോളൂ.\" കടക്കാരന്‍ പറഞ്ഞു.",
     "cantayilettiyiṭṭuṁ anilinṟe dēṣyaṁ māṟiyilla. \"enikk ā pustakaṁ vēṇaṁ!\" anil paṟaññu. \"atalla. iteṭuttōḷū.\" kaṭakkāran paṟaññu. — Even when they reached the market, Anil was still angry. “I want that book!” said Anil. “Not that one. Take this,” said the shopkeeper."
    ],
    [
     "അത്രയായപ്പോഴേക്കും അനില്‍ ഉറക്കെ കരയാന്‍ തുടങ്ങി. ആളുകളൊക്കെ അവനെ നോക്കുന്നുണ്ടായിരുന്നു.",
     "atrayāyappōḻēkkuṁ anil uṟakke karayān tuṭaṅṅi. āḷukaḷokke avane nōkkunnuṇṭāyirunnu. — By then Anil had begun to cry loudly. Everyone was looking at him."
    ]
   ],
   "qs": [
    {
     "q": "Where do Anil and his mother go?",
     "a": [
      "to the market",
      "the market"
     ]
    },
    {
     "q": "What does Anil want?",
     "a": [
      "a book",
      "that book"
     ]
    },
    {
     "q": "What does Anil do in the end?",
     "a": [
      "he cries loudly",
      "he cries",
      "cries"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A stranger at the bus stop answers your question, but too fast. Ask her politely to say it once more.",
    "criteria": [
     "Uses ദയവിട്ട് or ക്ഷമിക്കണം",
     "Uses the polite question പറയാമോ?, not the bare പറ"
    ],
    "model": [
     "ദയവിട്ട് അത് ഒന്നുകൂടി പറയാമോ?",
     "dayaviṭṭ at onnukūṭi paṟayāmō? — Can you please say that again?"
    ],
    "evidence": [
     "നിങ്ങള്‍ പറയുന്നത് എനിക്ക് മനസ്സിലാകുന്നില്ല. ഒന്ന്‍ വിശദമായി പറയാമോ?",
     "niṅṅaḷ paṟayunnat enikk manassilākunnilla. onn viśadamāyi paṟayāmō? — I don’t understand what you are saying. Could you explain it in detail?"
    ]
   },
   {
    "prompt": "You and a close friend of your own age are looking at a photo. Ask informally what your friend sees in it.",
    "criteria": [
     "Uses the informal നീ",
     "Keeps the question short and friendly"
    ],
    "model": [
     "നീ എന്താണ് കാണുന്നത്?",
     "nī entāṇ kāṇunnat? — What do you see?"
    ],
    "evidence": [
     "നീ ആ ചിത്രത്തില്‍ എന്താണ് കാണുന്നത്?",
     "nī ā citrattil entāṇ kāṇunnat? — What do you see in the picture?"
    ]
   },
   {
    "prompt": "In a library, first ask the librarian, whom you do not know, whether she has a Malayalam dictionary. Then call your little brother over to look.",
    "criteria": [
     "Uses നിങ്ങളുടെ with the librarian",
     "Switches to the bare verb (വാ or നോക്ക്) with the brother"
    ],
    "model": [
     "ക്ഷമിക്കണം, നിങ്ങളുടെ കൈയ്യിൽ ഒരു മലയാളം നിഘണ്ടുവുണ്ടോ? ... വാ, നോക്ക്!",
     "kṣamikkaṇaṁ, niṅṅaḷuṭe kaiyyil oru malayāḷaṁ nighaṇṭuvuṇṭō? ... vā, nōkk! — Excuse me, do you have a Malayalam dictionary? … Come, look!"
    ],
    "evidence": [
     "നിങ്ങളുടെ കൈയ്യിൽ ഒരു ഇംഗ്ലീഷ് നിഘണ്ടുവുണ്ടോ?",
     "niṅṅaḷuṭe kaiyyil oru iṁglīṣ nighaṇṭuvuṇṭō? — Do you have an English dictionary?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "വരാറുണ്ട്, വരാറില്ല: habits now and then",
  "goal": "Say what you usually do, never do and used to do.",
  "can": [
   "Describe a habit with -ആറുണ്ട് and its negative -ആറില്ല",
   "Say how often: എന്നും, ചിലപ്പോൾ, മാസത്തിലൊരിക്കൽ",
   "Say what used to happen with -ഉമായിരുന്നു"
  ],
  "words": [
   [
    "ശീലം",
    "habit",
    "n",
    "śīlaṁ"
   ],
   [
    "വ്യായാമം",
    "exercise",
    "n",
    "vyāyāmaṁ"
   ],
   [
    "പ്രാതലിനു",
    "breakfast (in പ്രാതലിനു മുമ്പ്, before breakfast)",
    "n",
    "prātalinu"
   ],
   [
    "അത്താഴം",
    "dinner, supper",
    "n",
    "attāḻaṁ"
   ],
   [
    "എന്നും",
    "every day, always",
    "adv",
    "ennuṁ"
   ],
   [
    "ചിലപ്പോൾ",
    "sometimes",
    "adv",
    "cilappōḷ"
   ],
   [
    "എപ്പോഴും",
    "always",
    "adv",
    "eppōḻuṁ"
   ],
   [
    "മാസത്തിലൊരിക്കൽ",
    "once a month",
    "adv",
    "māsattilorikkal"
   ],
   [
    "തവണ",
    "time, occasion",
    "n",
    "tavaṇa"
   ],
   [
    "സംസാരിക്കാറുണ്ട്",
    "usually talks",
    "v",
    "saṁsārikkāṟuṇṭ"
   ],
   [
    "വരാറില്ല",
    "does not usually come",
    "v",
    "varāṟilla"
   ],
   [
    "കഴിക്കാറില്ല",
    "does not (as a habit) eat",
    "v",
    "kaḻikkāṟilla"
   ],
   [
    "കളിക്കുമായിരുന്നു",
    "used to play",
    "v",
    "kaḷikkumāyirunnu"
   ],
   [
    "എഴുന്നേൽക്കും",
    "gets up; will get up",
    "v",
    "eḻunnēlkkuṁ"
   ]
  ],
  "grammar": {
   "title": "Habits: -ആറുണ്ട്, -ആറില്ല and “used to” -ഉമായിരുന്നു",
   "summary": "ടോം മാംസവും മുട്ടയും കഴിക്കാറില്ല means “Tom doesn’t eat meat or eggs (as a habit)”.",
   "body": [
    "Verb + **-ആറുണ്ട്** says that something happens regularly: അവന്‍ ധാരാളം **സംസാരിക്കാറുണ്ട്** (he talks a lot).",
    "The negative is **-ആറില്ല**: അവന്‍ എല്ലാദിവസവും ഇവിടെ **വരാറില്ല** (he does not come here every day).",
    "The plain **-ഉം** form can also describe a routine when a time word is present: അവൾ **എന്നും** രാവിലെ നേരത്തെ **എഴുന്നേൽക്കും** (she gets up early every morning).",
    "For a past habit, use **-ഉമായിരുന്നു**: ടോം കോളേജില്‍ വോളിബോള്‍ **കളിക്കുമായിരുന്നു** (Tom used to play volleyball in college)."
   ],
   "ex": [
    [
     "അവന്‍ ധാരാളം സംസാരിക്കാറുണ്ട്.",
     "avan dhārāḷaṁ saṁsārikkāṟuṇṭ. — He talks a lot."
    ],
    [
     "അവന്‍ എല്ലാദിവസവും ഇവിടെ വരാറില്ല.",
     "avan ellādivasavuṁ iviṭe varāṟilla. — He does not come here every day."
    ],
    [
     "ടോം മാംസവും മുട്ടയും കഴിക്കാറില്ല.",
     "ṭōṁ māṁsavuṁ muṭṭayuṁ kaḻikkāṟilla. — Tom doesn't eat meat or eggs."
    ],
    [
     "അവൾ എന്നും രാവിലെ നേരത്തെ എഴുന്നേൽക്കും.",
     "avaḷ ennuṁ rāvile nēratte eḻunnēlkkuṁ. — She gets up early every morning."
    ],
    [
     "പ്രാതലിനു മുമ്പ് കുറച്ച് വ്യായാമം ചെയ്യുന്നത് എന്റെ ശീലമാണ്.",
     "prātalinu mump kuṟacc vyāyāmaṁ ceyyunnat enṟe śīlamāṇ. — I am in the habit of taking some exercise before breakfast."
    ],
    [
     "ടോം കോളേജില്‍ വോളിബോള്‍ കളിക്കുമായിരുന്നു.",
     "ṭōṁ kōḷējil vōḷibōḷ kaḷikkumāyirunnu. — Tom used to play volleyball in college."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: He talks a lot. (use -ആറുണ്ട്)",
     [
      "അവന്‍ ധാരാളം സംസാരിക്കാറുണ്ട്."
     ]
    ],
    [
     "Say in Malayalam: Tom doesn't eat meat or eggs. (use -ആറില്ല)",
     [
      "ടോം മാംസവും മുട്ടയും കഴിക്കാറില്ല."
     ]
    ],
    [
     "Say in Malayalam: He does not come here every day. (use -ആറില്ല)",
     [
      "അവന്‍ എല്ലാദിവസവും ഇവിടെ വരാറില്ല."
     ]
    ],
    [
     "Say in Malayalam: She gets up early every morning.",
     [
      "അവൾ എന്നും രാവിലെ നേരത്തെ എഴുന്നേൽക്കും."
     ]
    ],
    [
     "Say in Malayalam: He comes here once a month.",
     [
      "അവൻ ഇവിടെ മാസത്തിലൊരിക്കൽ വരും."
     ]
    ],
    [
     "Say in Malayalam: Tom used to play volleyball in college. (a past habit)",
     [
      "ടോം കോളേജില്‍ വോളിബോള്‍ കളിക്കുമായിരുന്നു."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Early mornings",
   "lines": [
    [
     "A",
     "നീ എന്നും നേരത്തെ എഴുന്നേൽക്കാറുണ്ടോ?",
     "nī ennuṁ nēratte eḻunnēlkkāṟuṇṭō? — Do you usually get up early every day?"
    ],
    [
     "B",
     "ഞാൻ എന്നും രാവിലെ ആറ് മണിക്ക് എഴുന്നേൽക്കും.",
     "ñān ennuṁ rāvile āṟ maṇikk eḻunnēlkkuṁ. — I get up at six every morning."
    ],
    [
     "A",
     "പ്രാതലിനു മുമ്പ് എന്തു ചെയ്യും?",
     "prātalinu mump entu ceyyuṁ? — What do you do before breakfast?"
    ],
    [
     "B",
     "കുറച്ച് വ്യായാമം ചെയ്യും. അത് എന്റെ ശീലമാണ്.",
     "kuṟacc vyāyāmaṁ ceyyuṁ. at enṟe śīlamāṇ. — I do a little exercise. It is my habit."
    ],
    [
     "A",
     "ഞാനും കോളേജിൽ വോളിബോൾ കളിക്കുമായിരുന്നു. ഇപ്പോൾ കളിക്കാറില്ല.",
     "ñānuṁ kōḷējil vōḷibōḷ kaḷikkumāyirunnu. ippōḷ kaḷikkāṟilla. — I used to play volleyball in college too. Now I don’t play."
    ],
    [
     "B",
     "എങ്കിൽ നാളെ എന്റെ കൂടെ വാ!",
     "eṅkil nāḷe enṟe kūṭe vā! — Then come with me tomorrow!"
    ]
   ],
   "qs": [
    {
     "q": "What time does B get up?",
     "a": [
      "six",
      "at six",
      "6"
     ]
    },
    {
     "q": "What did A use to do in college?",
     "a": [
      "play volleyball",
      "volleyball"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–120 words about your habits: what you do every day, what you never do, and one thing you used to do but no longer do.",
   "sub": "At least one -ആറുണ്ട് or -ആറില്ല, a frequency word, and one past habit with -ഉമായിരുന്നു.",
   "use": [
    "ശീലം",
    "വ്യായാമം",
    "കളിക്കുമായിരുന്നു"
   ],
   "model": [
    "ഞാൻ എന്നും രാവിലെ ആറ് മണിക്ക് എഴുന്നേൽക്കും. എല്ലാദിവസവും കുറച്ച് വ്യായാമം ചെയ്യും; അത് ഒരു നല്ല ശീലം ആണ്. അതിനു ശേഷം ഞാൻ ഒരു കാപ്പി കുടിച്ച് പത്രം വായിക്കും. എട്ട് മണിക്ക് ഞാൻ ബസ്സിൽ ജോലിക്ക് പോകും. ഞാൻ മാംസവും മുട്ടയും കഴിക്കാറില്ല. സാധാരണയായി ഞാൻ ചോറ്, പച്ചക്കറികൾ, പഴങ്ങൾ എന്നിവ കഴിക്കും. വൈകുന്നേരം ഞാൻ കുട്ടികളുടെ കൂടെ നടക്കാൻ പോകാറുണ്ട്. ഞാൻ ചിലപ്പോൾ അത്താഴം പാകം ചെയ്യും. രാത്രി പത്ത് മണിക്ക് ശേഷം ഞാൻ ഒരിക്കലും ഫോൺ ഉപയോഗിക്കാറില്ല. കോളേജിൽ ഞാൻ എല്ലാ ആഴ്ചയും വോളിബോൾ കളിക്കുമായിരുന്നു. കളി കഴിഞ്ഞ് ഞങ്ങൾ ഒരുമിച്ച് സിനിമ കാണാൻ പോകുമായിരുന്നു. പക്ഷേ ഇപ്പോൾ സമയമില്ല, അതുകൊണ്ട് ഞാൻ കളിക്കാറില്ല. മാസത്തിലൊരിക്കൽ ഞാൻ എന്റെ അമ്മൂമ്മയെ സന്ദർശിക്കാറുണ്ട്. അമ്മൂമ്മ എപ്പോഴും എനിക്ക് പഴയ കഥകൾ പറഞ്ഞു തരും. രാത്രി ഉറങ്ങുന്നതിന് മുമ്പ് ഞാൻ ഒരു പുസ്തകം വായിക്കും.",
    "Moves from daily routine to what is never done and then to a past habit, with a different form for each."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ഇന്നലെയാണ് വാങ്ങിച്ചത്: putting the focus on one part",
  "goal": "Highlight who, when, where or why with a focus sentence.",
  "can": [
   "Focus a word with -ആണ് and end the verb in -അത്: ഇന്നലെയാണ് വാങ്ങിച്ചത്",
   "Ask focused questions: ആരാണിത് പൊട്ടിച്ചത്?",
   "Name a cause with മൂലമാണ്"
  ],
  "words": [
   [
    "ജനിച്ചത്",
    "was born (focus form)",
    "v",
    "janiccat"
   ],
   [
    "വാങ്ങിച്ചത്",
    "bought (focus form)",
    "v",
    "vāṅṅiccat"
   ],
   [
    "നടന്നത്",
    "took place (focus form)",
    "v",
    "naṭannat"
   ],
   [
    "പൊട്ടിച്ചത്",
    "broke (focus form)",
    "v",
    "poṭṭiccat"
   ],
   [
    "സംഭവിച്ചത്",
    "happened (focus form)",
    "v",
    "saṁbhaviccat"
   ],
   [
    "ഉണ്ടായത്",
    "came about, occurred (focus form)",
    "v",
    "uṇṭāyat"
   ],
   [
    "യുദ്ധം",
    "war, battle",
    "n",
    "yuddhaṁ"
   ],
   [
    "അശ്രദ്ധ",
    "carelessness",
    "n",
    "aśraddha"
   ],
   [
    "മൂലമാണ്",
    "it is because of",
    "phrase",
    "mūlamāṇ"
   ],
   [
    "കാട്ടുതീ",
    "forest fire, wildfire",
    "n",
    "kāṭṭutī"
   ],
   [
    "തെറ്റാണ്",
    "is the fault; is wrong",
    "phrase",
    "teṟṟāṇ"
   ],
   [
    "ഇടയ്ക്കാണ്",
    "it is between",
    "phrase",
    "iṭaykkāṇ"
   ],
   [
    "ഇങ്ങനെയാണ്",
    "this is how",
    "phrase",
    "iṅṅaneyāṇ"
   ],
   [
    "സ്ഥലത്താണ്",
    "it is at the place",
    "phrase",
    "sthalattāṇ"
   ]
  ],
  "grammar": {
   "title": "Focus sentences: X-ആണ് … -അത്",
   "summary": "ഞാൻ ഈ പുസ്തകം ഇന്നലെയാണ് വാങ്ങിച്ചത് means “It was yesterday that I bought this book”.",
   "body": [
    "To stress one part of a sentence, add **-ആണ്** to that part and give the verb the ending **-അത്**. In ഞാൻ ഈ പുസ്തകം **ഇന്നലെയാണ്** **വാങ്ങിച്ചത്**, the news is “yesterday”.",
    "Any part can take the focus: a place in ഈ **സ്ഥലത്താണ്** ആ യുദ്ധം **നടന്നത്**, a person in **അമ്മയാണ്** എന്നെ ഞാനാക്കിയത്.",
    "Questions with a question word often use the same pattern: **ആരാണിത്** **പൊട്ടിച്ചത്**? (who was it that broke this?).",
    "For causes, **മൂലമാണ്** follows the cause: അശ്രദ്ധ **മൂലമാണ്** കാട്ടുതീ **ഉണ്ടായത്** (it was through carelessness that the forest fire started)."
   ],
   "ex": [
    [
     "ഞാൻ ഈ പുസ്തകം ഇന്നലെയാണ് വാങ്ങിച്ചത്.",
     "ñān ī pustakaṁ innaleyāṇ vāṅṅiccat. — It was yesterday that I bought this book."
    ],
    [
     "അവൻ ആഫ്രിക്കയിലാണ് ജനിച്ചത്.",
     "avan āphrikkayilāṇ janiccat. — He was born in Africa. (It was in Africa that he was born.)"
    ],
    [
     "ഈ സ്ഥലത്താണ് ആ യുദ്ധം നടന്നത്.",
     "ī sthalattāṇ ā yuddhaṁ naṭannat. — This is the place where the battle took place."
    ],
    [
     "അശ്രദ്ധ മൂലമാണ് കാട്ടുതീ ഉണ്ടായത്.",
     "aśraddha mūlamāṇ kāṭṭutī uṇṭāyat. — The forest fire occurred through carelessness."
    ],
    [
     "ആരാണിത് പൊട്ടിച്ചത്?",
     "ārāṇit poṭṭiccat? — Who broke this?"
    ],
    [
     "ഇങ്ങനെയാണ് ആ അപകടം നടന്നത്.",
     "iṅṅaneyāṇ ā apakaṭaṁ naṭannat. — This is how the accident happened."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: It was yesterday that I bought this book. (focus on “yesterday”)",
     [
      "ഞാൻ ഈ പുസ്തകം ഇന്നലെയാണ് വാങ്ങിച്ചത്."
     ]
    ],
    [
     "Say in Malayalam: He was born in Africa. (focus on the place)",
     [
      "അവൻ ആഫ്രിക്കയിലാണ് ജനിച്ചത്."
     ]
    ],
    [
     "Say in Malayalam: Who broke this?",
     [
      "ആരാണിത് പൊട്ടിച്ചത്?"
     ]
    ],
    [
     "Say in Malayalam: The forest fire occurred through carelessness. (focus on the cause)",
     [
      "അശ്രദ്ധ മൂലമാണ് കാട്ടുതീ ഉണ്ടായത്."
     ]
    ],
    [
     "Say in Malayalam: This is how the accident happened.",
     [
      "ഇങ്ങനെയാണ് ആ അപകടം നടന്നത്."
     ]
    ],
    [
     "Say in Malayalam: It happened between eight and ten. (focus on the time)",
     [
      "എട്ടിനും പത്തിനുമിടയ്ക്കാണ് അതു സംഭവിച്ചത്."
     ]
    ]
   ],
   "mistake": [
    "ഞാൻ ഈ പുസ്തകം ഇന്നലെയാണ് വാങ്ങിച്ചു.",
    "ഞാൻ ഈ പുസ്തകം ഇന്നലെയാണ് വാങ്ങിച്ചത്.",
    "When a part of the sentence carries the focus -ആണ്, the verb cannot keep its plain past ending; it needs -അത്."
   ]
  },
  "dialogue": {
   "title": "Who broke it?",
   "lines": [
    [
     "A",
     "ആരാണിത് പൊട്ടിച്ചത്?",
     "ārāṇit poṭṭiccat? — Who broke this?"
    ],
    [
     "B",
     "പൂച്ചയാണ് അത് പൊട്ടിച്ചത്.",
     "pūccayāṇ at poṭṭiccat. — It was the cat that broke it."
    ],
    [
     "A",
     "എപ്പോഴാണ് അതു സംഭവിച്ചത്?",
     "eppōḻāṇ atu saṁbhaviccat? — When did it happen?"
    ],
    [
     "B",
     "എട്ടിനും പത്തിനുമിടയ്ക്കാണ് അതു സംഭവിച്ചത്.",
     "eṭṭinuṁ pattinumiṭaykkāṇ atu saṁbhaviccat. — It happened between eight and ten."
    ],
    [
     "A",
     "നീ അപ്പോൾ എവിടെയായിരുന്നു?",
     "nī appōḷ eviṭeyāyirunnu? — Where were you then?"
    ],
    [
     "B",
     "ഞാൻ എന്റെ മുറിയിൽ ഉറങ്ങുകയായിരുന്നു.",
     "ñān enṟe muṟiyil uṟaṅṅukayāyirunnu. — I was sleeping in my room."
    ],
    [
     "A",
     "അപ്പോൾ നീ എങ്ങനെയാണ് പൂച്ചയെ കണ്ടത്?",
     "appōḷ nī eṅṅaneyāṇ pūccaye kaṇṭat? — Then how did you see the cat?"
    ],
    [
     "B",
     "ക്ഷമിക്കണം. എല്ലാം എന്റെ തെറ്റാണ്.",
     "kṣamikkaṇaṁ. ellāṁ enṟe teṟṟāṇ. — Sorry. It's all my fault."
    ]
   ],
   "qs": [
    {
     "q": "Who does B blame first?",
     "a": [
      "the cat",
      "cat"
     ]
    },
    {
     "q": "When did it happen?",
     "a": [
      "between eight and ten",
      "between 8 and 10"
     ]
    },
    {
     "q": "Whose fault was it really?",
     "a": [
      "B’s",
      "B",
      "the second speaker’s"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "ജീവിക്കുന്നത്, എന്നുള്ളത്: turning actions into topics",
  "goal": "Talk about actions and ideas as things: easy, impossible, doubtful, pointless.",
  "can": [
   "Make an action the subject with -ഉന്നത്: വെള്ളമില്ലാതെ ജീവിക്കുന്നത് അസാധ്യമാണ്",
   "Turn a whole question into a topic with എന്നുള്ളത്",
   "Say something is pointless with -ഇട്ട് കാര്യമില്ല"
  ],
  "words": [
   [
    "ജീവിക്കുന്നത്",
    "living, to live (as a topic)",
    "v",
    "jīvikkunnat"
   ],
   [
    "അസാധ്യമാണ്",
    "is impossible",
    "phrase",
    "asādhyamāṇ"
   ],
   [
    "കത്തി",
    "knife",
    "n",
    "katti"
   ],
   [
    "ഉപയോഗിച്ച്",
    "using, with",
    "v",
    "upayōgicc"
   ],
   [
    "മോശം",
    "bad",
    "adj",
    "mōśaṁ"
   ],
   [
    "ലാഭം",
    "gain, saving, profit",
    "n",
    "lābhaṁ"
   ],
   [
    "സംശയമാണ്",
    "is doubtful",
    "phrase",
    "saṁśayamāṇ"
   ],
   [
    "എന്നുള്ളത്",
    "the fact or question that",
    "particle",
    "ennuḷḷat"
   ],
   [
    "സ്വാധീനിക്കുക",
    "to influence, to persuade",
    "v",
    "svādhīnikkuka"
   ],
   [
    "തര്‍ക്കിച്ചിട്ട്",
    "by arguing",
    "v",
    "tarkkicciṭṭ"
   ],
   [
    "ബുദ്ധിമുട്ടാണ്",
    "is difficult",
    "phrase",
    "buddhimuṭṭāṇ"
   ],
   [
    "വിദ്യാഭ്യാസം",
    "education",
    "n",
    "vidyābhyāsaṁ"
   ],
   [
    "നിക്ഷേപമാണ്",
    "is an investment",
    "phrase",
    "nikṣēpamāṇ"
   ],
   [
    "ഉപകാരപ്രദമാണ്",
    "is useful",
    "phrase",
    "upakārapradamāṇ"
   ],
   [
    "തീരുമാനിച്ചു",
    "decided",
    "v",
    "tīrumāniccu"
   ]
  ],
  "grammar": {
   "title": "Actions as nouns: -ഉന്നത്, എന്നുള്ളത്",
   "summary": "വെള്ളമില്ലാതെ ജീവിക്കുന്നത് അസാധ്യമാണ് means “Living without water is impossible”.",
   "body": [
    "The ending **-ഉന്നത്** turns a verb into a noun, like English “-ing”: വെള്ളമില്ലാതെ **ജീവിക്കുന്നത്** അസാധ്യമാണ്. The whole phrase before it belongs to the topic.",
    "It can carry a judgement: കത്തി ഉപയോഗിച്ച് **കഴിക്കുന്നത്** ഒരു മോശം ശീലമാണ് (eating with a knife is a bad habit), or be the focus with ആണ്: ബസ്സില്‍ **പോകുന്നതാണ്** ലാഭം.",
    "**എന്നുള്ളത്** turns a full clause or question into a topic: അവൾ സമയത്ത് വരുമോ **എന്നുള്ളത്** സംശയമാണ് (whether she will come on time is doubtful).",
    "**-ഇട്ട് കാര്യമില്ല** means “there is no point in”: കാത്തിരുന്നിട്ട് **കാര്യമില്ല** (there is no point in waiting)."
   ],
   "ex": [
    [
     "വെള്ളമില്ലാതെ ജീവിക്കുന്നത് അസാധ്യമാണ്.",
     "veḷḷamillāte jīvikkunnat asādhyamāṇ. — It is impossible to live without water."
    ],
    [
     "കത്തി ഉപയോഗിച്ച് കഴിക്കുന്നത് ഒരു മോശം ശീലമാണ്.",
     "katti upayōgicc kaḻikkunnat oru mōśaṁ śīlamāṇ. — Eating with a knife is a bad habit."
    ],
    [
     "ബസ്സില്‍ പോകുന്നതാണ് ലാഭം.",
     "bassil pōkunnatāṇ lābhaṁ. — It is cheaper to go by bus."
    ],
    [
     "അവൾ സമയത്ത് വരുമോ എന്നുള്ളത് സംശയമാണ്.",
     "avaḷ samayatt varumō ennuḷḷat saṁśayamāṇ. — It is doubtful whether she will come on time."
    ],
    [
     "അവനെ സ്വാധീനിക്കുക എന്നുള്ളത് അസാധ്യമാണെന്ന് ഞങ്ങൾ കണ്ടെത്തി.",
     "avane svādhīnikkuka ennuḷḷat asādhyamāṇenn ñaṅṅaḷ kaṇṭetti. — We found it impossible to persuade him."
    ],
    [
     "കാത്തിരുന്നിട്ട് കാര്യമില്ല.",
     "kāttirunniṭṭ kāryamilla. — There's no point in waiting."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: It is impossible to live without water.",
     [
      "വെള്ളമില്ലാതെ ജീവിക്കുന്നത് അസാധ്യമാണ്."
     ]
    ],
    [
     "Say in Malayalam: It is cheaper to go by bus.",
     [
      "ബസ്സില്‍ പോകുന്നതാണ് ലാഭം."
     ]
    ],
    [
     "Say in Malayalam: It is doubtful whether she will come on time.",
     [
      "അവൾ സമയത്ത് വരുമോ എന്നുള്ളത് സംശയമാണ്."
     ]
    ],
    [
     "Say in Malayalam: There's no point in waiting.",
     [
      "കാത്തിരുന്നിട്ട് കാര്യമില്ല."
     ]
    ],
    [
     "Say in Malayalam: Eating with a knife is a bad habit. (say “a bad habit”)",
     [
      "കത്തി ഉപയോഗിച്ച് കഴിക്കുന്നത് ഒരു മോശം ശീലമാണ്."
     ]
    ],
    [
     "Say in Malayalam: It is no use arguing about it.",
     [
      "അതിനെപ്പറ്റി തര്‍ക്കിച്ചിട്ട് ഒരു കാര്യവുമില്ല."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Waiting for Tom",
   "lines": [
    [
     "A",
     "ടോം സമയത്ത് വരുമോ?",
     "ṭōṁ samayatt varumō? — Will Tom come on time?"
    ],
    [
     "B",
     "അവൻ സമയത്ത് വരുമോ എന്നുള്ളത് സംശയമാണ്.",
     "avan samayatt varumō ennuḷḷat saṁśayamāṇ. — Whether he will come on time is doubtful."
    ],
    [
     "A",
     "അപ്പോൾ കാത്തിരുന്നിട്ട് കാര്യമില്ല. നമുക്ക് പോകാം.",
     "appōḷ kāttirunniṭṭ kāryamilla. namukk pōkāṁ. — Then there is no point in waiting. Let’s go."
    ],
    [
     "B",
     "നമുക്ക് കാറിൽ പോകാമോ?",
     "namukk kāṟil pōkāmō? — Can we go by car?"
    ],
    [
     "A",
     "ബസ്സില്‍ പോകുന്നതാണ് ലാഭം.",
     "bassil pōkunnatāṇ lābhaṁ. — It is cheaper to go by bus."
    ],
    [
     "B",
     "ശരി. പക്ഷേ ടോമിനോട് പറയാതെ പോകുന്നത് ശരിയല്ല.",
     "śari. pakṣē ṭōminōṭ paṟayāte pōkunnat śariyalla. — All right. But leaving without telling Tom is not right."
    ],
    [
     "A",
     "എങ്കിൽ അവനെ വിളിക്കാം.",
     "eṅkil avane viḷikkāṁ. — Then let’s call him."
    ]
   ],
   "qs": [
    {
     "q": "What is doubtful?",
     "a": [
      "whether Tom will come on time",
      "Tom coming on time"
     ]
    },
    {
     "q": "Why go by bus?",
     "a": [
      "it is cheaper",
      "cheaper",
      "it saves money"
     ]
    },
    {
     "q": "What does B think is not right?",
     "a": [
      "leaving without telling Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "City life: for and against",
   "kind": "Opinion",
   "paras": [
    [
     "ഒരു വലിയ നഗരത്തിൽ ജീവിക്കാൻ എനിക്ക് ഒരാഗ്രഹവുമില്ല. നഗരത്തിൽ ജീവിക്കുന്നത് എളുപ്പമല്ല.",
     "oru valiya nagarattil jīvikkān enikk orāgrahavumilla. nagarattil jīvikkunnat eḷuppamalla. — I have no wish to live in a large city. Living in a city is not easy."
    ],
    [
     "അവിടെ ഒരു നല്ല വീട് കണ്ടെത്തുന്നത് ബുദ്ധിമുട്ടാണ്. ബസ്സില്‍ പോകുന്നതാണ് ലാഭം, പക്ഷേ ബസ്സിൽ എപ്പോഴും തിരക്കാണ്.",
     "aviṭe oru nalla vīṭ kaṇṭettunnat buddhimuṭṭāṇ. bassil pōkunnatāṇ lābhaṁ, pakṣē bassil eppōḻuṁ tirakkāṇ. — Finding a good house there is difficult. It is cheaper to go by bus, but the bus is always crowded."
    ],
    [
     "എന്നാൽ നഗരത്തിൽ ജോലി കണ്ടെത്തുന്നത് എളുപ്പമാണ്. അതിനാൽ എന്റെ സഹോദരൻ നഗരത്തിലേക്ക് പോകാൻ തീരുമാനിച്ചു. അതിനെപ്പറ്റി തര്‍ക്കിച്ചിട്ട് ഒരു കാര്യവുമില്ല.",
     "ennāl nagarattil jōli kaṇṭettunnat eḷuppamāṇ. atināl enṟe sahōdaran nagarattilēkk pōkān tīrumāniccu. atineppaṟṟi tarkkicciṭṭ oru kāryavumilla. — However, finding work in the city is easy. So my brother has decided to go to the city. It is no use arguing about it."
    ]
   ],
   "qs": [
    {
     "q": "What is difficult to find in the city?",
     "a": [
      "a good house",
      "a house"
     ]
    },
    {
     "q": "What is wrong with the bus?",
     "a": [
      "it is always crowded",
      "crowded"
     ]
    },
    {
     "q": "Why is the writer’s brother going to the city?",
     "a": [
      "it is easy to find work there",
      "work",
      "for work"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Is learning a new language worth the effort? Give your opinion with two or three reasons (80–150 words).",
   "sub": "An opening claim, at least two actions used as topics (-ഉന്നത്), one concession and a conclusion.",
   "use": [
    "വിദ്യാഭ്യാസം",
    "ബുദ്ധിമുട്ടാണ്",
    "ഉപകാരപ്രദമാണ്"
   ],
   "model": [
    "വിദ്യാഭ്യാസം ഭാവിയിലേക്കുള്ള ഒരു നിക്ഷേപമാണ്, ഭാഷ പഠിക്കുന്നത് അതിന്റെ ഒരു പ്രധാന ഭാഗമാണ്. എന്റെ അഭിപ്രായത്തിൽ, ഈ പരിശ്രമം വെറുതെയല്ല.\n\nഒന്നാമതായി, ഒരു പുതിയ ഭാഷ സംസാരിക്കുന്നത് ജോലി കിട്ടാൻ സഹായിക്കും. പല കമ്പനികൾക്കും രണ്ട് ഭാഷകൾ അറിയാവുന്ന ആളുകളെ ആവശ്യമുണ്ട്. രണ്ടാമതായി, മറ്റൊരു ഭാഷയിൽ പുസ്തകങ്ങൾ വായിക്കുന്നത് ആ നാട്ടിലെ ജനങ്ങളെ മനസ്സിലാക്കാൻ സഹായിക്കും. യാത്ര ചെയ്യുമ്പോൾ ആളുകളോട് അവരുടെ ഭാഷയിൽ സംസാരിക്കുന്നത് വലിയ സന്തോഷം നൽകും.\n\nഒരു പുതിയ ഭാഷ പഠിക്കുന്നത് അത്ര എളുപ്പമല്ല എന്നുള്ളത് ശരിയാണ്. തെറ്റ് വരുത്താതെ സംസാരിക്കുന്നത് ബുദ്ധിമുട്ടാണ്, അതിന് വളരെ സമയം വേണം. എന്നാൽ എല്ലാവർക്കും തെറ്റുപറ്റും. തെറ്റുകളിൽ നിന്ന് പഠിക്കുന്നത് ആണ് പ്രധാനം. എന്നും കുറച്ച് വായിക്കുന്നത് ഒരു നല്ല ശീലമാണ്; അതിന് പതിനഞ്ച് മിനിറ്റ് മതി.\n\nഅതുകൊണ്ട്, ബുദ്ധിമുട്ട് ഉണ്ടെങ്കിലും, ഒരു പുതിയ ഭാഷ പഠിക്കുന്നത് എല്ലാവർക്കും ഉപകാരപ്രദമാണ് എന്ന് ഞാൻ വിശ്വസിക്കുന്നു.",
    "Opens with a general claim, gives two reasons, admits the difficulty, answers it and closes with an opinion; several actions are used as topics with -ഉന്നത്."
   ]
  }
 },
 {
  "level": "B2",
  "title": "ഉറപ്പ് വരുത്തുക: instructions, safety and procedures",
  "goal": "Follow and give step-by-step instructions, spoken and written.",
  "can": [
   "Order steps with ആദ്യം and -ഉന്നതിനു മുമ്പ്",
   "Give written instructions in -ഉക and spoken ones in -ഊ",
   "Say what is enough with -ആൽ മതിയാകും"
  ],
  "words": [
   [
    "ഉറപ്പ്",
    "certainty; (with വരുത്തുക) to make sure",
    "n",
    "uṟappŭ"
   ],
   [
    "വരുത്തുക",
    "to bring about",
    "v",
    "varuttuka"
   ],
   [
    "അണച്ചു",
    "switched off, put out",
    "v",
    "aṇaccu"
   ],
   [
    "കടക്കുമ്പോൾ",
    "when crossing",
    "v",
    "kaṭakkumpōḷ"
   ],
   [
    "സൂക്ഷിക്കുക",
    "take care, beware",
    "v",
    "sūkṣikkuka"
   ],
   [
    "ഉയര്‍ത്തുക",
    "raise (written instruction)",
    "v",
    "uyarttuka"
   ],
   [
    "ആദ്യം",
    "first",
    "adv",
    "ādyaṁ"
   ],
   [
    "തിളപ്പിച്ചാൽ",
    "if (you) boil",
    "v",
    "tiḷappiccāl"
   ],
   [
    "മതിയാകും",
    "will be enough",
    "v",
    "matiyākuṁ"
   ],
   [
    "മിനിറ്റ്",
    "minute",
    "n",
    "miniṟṟŭ"
   ],
   [
    "അളക്കൂ",
    "measure!",
    "v",
    "aḷakkū"
   ],
   [
    "മുറിക്കൂ",
    "cut!",
    "v",
    "muṟikkū"
   ],
   [
    "പ്രവേശിക്കരുത്",
    "do not enter",
    "v",
    "pravēśikkarut"
   ],
   [
    "അനുവാദമില്ലാതെ",
    "without permission",
    "adv",
    "anuvādamillāte"
   ]
  ],
  "grammar": {
   "title": "Steps and safety: -ഉന്നതിനു മുമ്പ്, -ഉമ്പോൾ, -ആൽ മതിയാകും",
   "summary": "പുറത്ത് പോകുന്നതിനു മുമ്പ് ഗ്യാസ് അണച്ചു എന്നുറപ്പ് വരുത്തുക means “Make sure the gas is off before you go out”.",
   "body": [
    "**-ഉന്നതിനു മുമ്പ്** (“before doing”) puts the earlier step in its place: പുറത്ത് **പോകുന്നതിനു മുമ്പ്** ഗ്യാസ് അണച്ചു എന്നുറപ്പ് വരുത്തുക.",
    "**-ഉമ്പോൾ** (“while doing”) names the moment for care: റോഡ് മുറിച്ചു **കടക്കുമ്പോൾ** സൂക്ഷിക്കുക (take care when crossing the road).",
    "Signs and manuals use the **-ഉക** form (**സൂക്ഷിക്കുക**, **ഉയര്‍ത്തുക**). Spoken advice often has **-ഊ**: രണ്ടു തവണ **അളക്കൂ**, ഒരു തവണ **മുറിക്കൂ**.",
    "**-ആൽ മതിയാകും** means “it is enough to”: in ചില മേഖലകളിൽ വെള്ളം ഒരു മിനിറ്റ് **തിളപ്പിച്ചാൽ മതിയാകും**, boiling for one minute is enough."
   ],
   "ex": [
    [
     "പുറത്ത് പോകുന്നതിനു മുമ്പ് ഗ്യാസ് അണച്ചു എന്നുറപ്പ് വരുത്തുക.",
     "puṟatt pōkunnatinu mump gyās aṇaccu ennuṟapp varuttuka. — Before going out, make sure the gas is off."
    ],
    [
     "റോഡ് മുറിച്ചു കടക്കുമ്പോൾ സൂക്ഷിക്കുക.",
     "ṟōḍ muṟiccu kaṭakkumpōḷ sūkṣikkuka. — Take care when crossing the road."
    ],
    [
     "ദയവായി നിങ്ങള്‍ സംസാരിക്കുന്നതിന് മുമ്പ് നിങ്ങളുടെ കൈ ഉയര്‍ത്തുക.",
     "dayavāyi niṅṅaḷ saṁsārikkunnatin mump niṅṅaḷuṭe kai uyarttuka. — Please raise your hand before you speak."
    ],
    [
     "രണ്ടു തവണ അളക്കൂ, ഒരു തവണ മുറിക്കൂ.",
     "raṇṭu tavaṇa aḷakkū, oru tavaṇa muṟikkū. — Measure twice, cut once."
    ],
    [
     "അനുവാദമില്ലാതെ മുറിയിൽ പ്രവേശിക്കരുത്.",
     "anuvādamillāte muṟiyil pravēśikkarut. — Don't enter the room without permission."
    ],
    [
     "ചില മേഖലകളിൽ വെള്ളം ഒരു മിനിറ്റ് തിളപ്പിച്ചാൽ മതിയാകും, മറ്റു സ്ഥലങ്ങളിൽ ഒരുപാട് മിനിറ്റുകൾ ആവശ്യമാണ്.",
     "cila mēkhalakaḷil veḷḷaṁ oru miniṟṟ tiḷappiccāl matiyākuṁ, maṟṟu sthalaṅṅaḷil orupāṭ miniṟṟukaḷ āvaśyamāṇ. — In some areas boiling water for a minute is enough, in others several minutes are needed."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: Before going out, make sure the gas is off. (written style)",
     [
      "പുറത്ത് പോകുന്നതിനു മുമ്പ് ഗ്യാസ് അണച്ചു എന്നുറപ്പ് വരുത്തുക."
     ]
    ],
    [
     "Say in Malayalam: Take care when crossing the road. (written style)",
     [
      "റോഡ് മുറിച്ചു കടക്കുമ്പോൾ സൂക്ഷിക്കുക."
     ]
    ],
    [
     "Say in Malayalam: Measure twice, cut once. (spoken style)",
     [
      "രണ്ടു തവണ അളക്കൂ, ഒരു തവണ മുറിക്കൂ."
     ]
    ],
    [
     "Say in Malayalam: Don't enter the room without permission.",
     [
      "അനുവാദമില്ലാതെ മുറിയിൽ പ്രവേശിക്കരുത്."
     ]
    ],
    [
     "Say in Malayalam: Please raise your hand before you speak. (written style)",
     [
      "ദയവായി നിങ്ങള്‍ സംസാരിക്കുന്നതിന് മുമ്പ് നിങ്ങളുടെ കൈ ഉയര്‍ത്തുക."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before we go out",
   "lines": [
    [
     "A",
     "വാ, നമുക്ക് പോകാം.",
     "vā, namukk pōkāṁ. — Come on, let’s go."
    ],
    [
     "B",
     "ആദ്യം ഗ്യാസ് അണച്ചു എന്നുറപ്പ് വരുത്തണം.",
     "ādyaṁ gyās aṇaccu ennuṟapp varuttaṇaṁ. — First we must make sure the gas is off."
    ],
    [
     "A",
     "ഗ്യാസ് ഞാൻ അണച്ചു.",
     "gyās ñān aṇaccu. — I turned the gas off."
    ],
    [
     "B",
     "നീ ജനാല തുറന്നിട്ടിരുന്നോ?",
     "nī janāla tuṟanniṭṭirunnō? — Did you leave the window open?"
    ],
    [
     "A",
     "ക്ഷമിക്കണം, ഞാൻ മറന്നു. ഇപ്പോൾ തന്നെ അടയ്ക്കാം.",
     "kṣamikkaṇaṁ, ñān maṟannu. ippōḷ tanne aṭaykkāṁ. — Sorry, I forgot. I’ll close it right away."
    ],
    [
     "B",
     "ശരി. റോഡ് മുറിച്ചു കടക്കുമ്പോൾ സൂക്ഷിക്കണം.",
     "śari. ṟōḍ muṟiccu kaṭakkumpōḷ sūkṣikkaṇaṁ. — All right. Take care when crossing the road."
    ]
   ],
   "qs": [
    {
     "q": "What has already been switched off?",
     "a": [
      "the gas",
      "gas"
     ]
    },
    {
     "q": "What did A forget?",
     "a": [
      "the window",
      "to close the window",
      "closing the window"
     ]
    },
    {
     "q": "What warning does B give at the end?",
     "a": [
      "to take care crossing the road",
      "be careful crossing the road"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Formal താങ്കൾ, polite നിങ്ങൾ, informal നീ: register at work",
  "goal": "Choose the right form of address and request for clients, colleagues and friends at work.",
  "can": [
   "Use formal താങ്കൾ and താങ്കളുടെ in letters and with clients",
   "Soften a work request with -ആൻ പറ്റുമെന്ന് തോന്നുന്നുണ്ടോ?",
   "Switch to നീ and a short question with a close friend"
  ],
  "words": [
   [
    "താങ്കൾ",
    "you (formal, respectful)",
    "pron",
    "tāṅkaḷ"
   ],
   [
    "താങ്കളുടെ",
    "your (formal, respectful)",
    "pron",
    "tāṅkaḷuṭe"
   ],
   [
    "സ്വന്തം",
    "own",
    "adj",
    "svantaṁ"
   ],
   [
    "മേലധികാരിയോട്",
    "to the boss, to one’s superior",
    "n",
    "mēladhikāriyōṭ"
   ],
   [
    "സഹകരിച്ചാല്‍",
    "if (you) cooperate",
    "v",
    "sahakariccāl"
   ],
   [
    "താല്പര്യമുണ്ട്",
    "(I) am interested",
    "phrase",
    "tālparyamuṇṭ"
   ],
   [
    "തുക",
    "amount of money, sum",
    "n",
    "tuka"
   ],
   [
    "മുമ്പായി",
    "by, before (a date)",
    "adv",
    "mumpāyi"
   ],
   [
    "അടയ്ക്കാം",
    "(we) will pay; (I) will close",
    "v",
    "aṭaykkāṁ"
   ],
   [
    "പറ്റുമെന്ന്",
    "that it is possible",
    "v",
    "paṟṟumenn"
   ],
   [
    "മാറ്റം",
    "change",
    "n",
    "māṟṟaṁ"
   ],
   [
    "റിപ്പോർട്ട്",
    "report",
    "n",
    "ṟippōṟṭṭŭ"
   ],
   [
    "ചുമ്മാതെ",
    "just, for no reason (colloquial)",
    "adv",
    "cummāte"
   ],
   [
    "ചര്‍ച്ച",
    "discussion",
    "n",
    "carcca"
   ]
  ],
  "grammar": {
   "title": "Three levels of “you” and softened requests at work",
   "summary": "ഇത് താങ്കളുടെ സ്വന്തം പേജ് ആണ് (“This is your own page”) addresses a reader formally.",
   "body": [
    "**താങ്കൾ** is a respectful “you”, at home in letters, official messages and talk with clients: ഇത് **താങ്കളുടെ** സ്വന്തം പേജ് ആണ്. It is more formal than **നിങ്ങൾ**, the form you already know for strangers.",
    "A question about what someone thinks is possible is softer than a command: ഇന്ന് വീട്ടിൽ പോകുന്നതിനു മുമ്പ് ചെയ്യാൻ **പറ്റുമെന്ന് തോന്നുന്നുണ്ടോ**? No command is given at all.",
    "To commit yourself professionally, use **-ആം** with a deadline: ഞങ്ങൾ ഈ തുക ജൂൺ മുപ്പതിന് **മുമ്പായി അടയ്ക്കാം**.",
    "With close friends, speech is shorter and looser: നീ എന്നെ **ചുമ്മാതെ** പേടിപ്പിക്കാൻ **നോക്കുകയാ**. The final **-ആ** is a spoken form of -ആണ്; keep it out of formal letters."
   ],
   "ex": [
    [
     "ഇത് താങ്കളുടെ സ്വന്തം പേജ് ആണ്‌.",
     "it tāṅkaḷuṭe svantaṁ pēj āṇ. — This is your own page."
    ],
    [
     "ഇന്ന് വീട്ടിൽ പോകുന്നതിനു മുമ്പ് ചെയ്യാൻ പറ്റുമെന്ന് തോന്നുന്നുണ്ടോ?",
     "inn vīṭṭil pōkunnatinu mump ceyyān paṟṟumenn tōnnunnuṇṭō? — Do you think you'd be able to do that before you go home today?"
    ],
    [
     "ഞങ്ങൾ ഈ തുക ജൂൺ മുപ്പതിന് മുമ്പായി അടയ്ക്കാം.",
     "ñaṅṅaḷ ī tuka jūṇ muppatin mumpāyi aṭaykkāṁ. — We will pay this amount by June 30."
    ],
    [
     "നിങ്ങള്‍ സഹകരിച്ചാല്‍ ഈ ജോലി ചെയ്യാന്‍ എനിക്ക് താല്പര്യമുണ്ട്.",
     "niṅṅaḷ sahakariccāl ī jōli ceyyān enikk tālparyamuṇṭ. — I'm willing to do the job if you cooperate."
    ],
    [
     "ഞാൻ എന്റെ മേലധികാരിയോട് ശമ്പളം കൂട്ടി ചോദിച്ചു.",
     "ñān enṟe mēladhikāriyōṭ śampaḷaṁ kūṭṭi cōdiccu. — I asked my boss for a pay increase."
    ],
    [
     "നീ എന്നെ ചുമ്മാതെ പേടിപ്പിക്കാൻ നോക്കുകയാ.",
     "nī enne cummāte pēṭippikkān nōkkukayā. — You're just trying to scare me."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: This is your own page. (formal “your”)",
     [
      "ഇത് താങ്കളുടെ സ്വന്തം പേജ് ആണ്‌."
     ]
    ],
    [
     "Say in Malayalam: We will pay this amount by June 30. (“we” without the listener)",
     [
      "ഞങ്ങൾ ഈ തുക ജൂൺ മുപ്പതിന് മുമ്പായി അടയ്ക്കാം."
     ]
    ],
    [
     "Say in Malayalam: I'm willing to do the job if you cooperate.",
     [
      "നിങ്ങള്‍ സഹകരിച്ചാല്‍ ഈ ജോലി ചെയ്യാന്‍ എനിക്ക് താല്പര്യമുണ്ട്."
     ]
    ],
    [
     "Say in Malayalam: We will discuss that later. (use നമുക്ക്)",
     [
      "നമുക്ക് അത് പിന്നെ ചര്‍ച്ച ചെയ്യാം.",
      "നമുക്ക് അത് പിന്നെ ചർച്ച ചെയ്യാം."
     ]
    ],
    [
     "Say in Malayalam: You're just trying to scare me. (informal, spoken)",
     [
      "നീ എന്നെ ചുമ്മാതെ പേടിപ്പിക്കാൻ നോക്കുകയാ."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A report before the evening",
   "lines": [
    [
     "A",
     "നമസ്കാരം. താങ്കളുടെ റിപ്പോർട്ട് ഞാൻ വായിച്ചു.",
     "namaskāraṁ. tāṅkaḷuṭe ṟippōrṭṭ ñān vāyiccu. — Good day. I have read your report."
    ],
    [
     "B",
     "നന്ദി. താങ്കളുടെ അഭിപ്രായം എന്താണ്?",
     "nandi. tāṅkaḷuṭe abhiprāyaṁ entāṇ? — Thank you. What is your opinion?"
    ],
    [
     "A",
     "വളരെ നല്ലതാണ്. ഒരു ചെറിയ മാറ്റം മാത്രം വേണം. ഇന്ന് വീട്ടിൽ പോകുന്നതിനു മുമ്പ് ചെയ്യാൻ പറ്റുമെന്ന് തോന്നുന്നുണ്ടോ?",
     "vaḷare nallatāṇ. oru ceṟiya māṟṟaṁ mātraṁ vēṇaṁ. inn vīṭṭil pōkunnatinu mump ceyyān paṟṟumenn tōnnunnuṇṭō? — It is very good. Only one small change is needed. Do you think you could do it before you go home today?"
    ],
    [
     "B",
     "തീർച്ചയായും ചെയ്യാം.",
     "tīrccayāyuṁ ceyyāṁ. — I will certainly do it."
    ],
    [
     "C",
     "നീ എപ്പോഴാണ് വീട്ടിൽ പോകുന്നത്?",
     "nī eppōḻāṇ vīṭṭil pōkunnat? — When are you going home?"
    ],
    [
     "B",
     "ഇപ്പോൾ ഇല്ല. ഞാൻ നിന്നെ പിന്നെ വിളിക്കാം.",
     "ippōḷ illa. ñān ninne pinne viḷikkāṁ. — Not now. I’ll call you later."
    ]
   ],
   "qs": [
    {
     "q": "What does A want changed?",
     "a": [
      "one small thing",
      "a small change",
      "something small"
     ]
    },
    {
     "q": "Which speaker talks to B as a friend, A or C?",
     "a": [
      "C"
     ]
    },
    {
     "q": "When does A want the change?",
     "a": [
      "before B goes home today",
      "today",
      "before going home"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Write one line to a client you have never met: your company will pay the amount before 30 June.",
    "criteria": [
     "Uses a formal greeting or താങ്കൾ, never നീ",
     "Commits with അടയ്ക്കാം and gives the deadline"
    ],
    "model": [
     "നമസ്കാരം. ഞങ്ങൾ താങ്കളുടെ തുക ജൂൺ മുപ്പതിന് മുമ്പായി അടയ്ക്കാം.",
     "namaskāraṁ. ñaṅṅaḷ tāṅkaḷuṭe tuka jūṇ muppatin mumpāyi aṭaykkāṁ. — Good day. We will pay your amount by June 30."
    ],
    "evidence": [
     "ഞങ്ങൾ ഈ തുക ജൂൺ മുപ്പതിന് മുമ്പായി അടയ്ക്കാം.",
     "ñaṅṅaḷ ī tuka jūṇ muppatin mumpāyi aṭaykkāṁ. — We will pay this amount by June 30."
    ]
   },
   {
    "prompt": "You are interviewing an older applicant at your office. Ask politely where they worked before.",
    "criteria": [
     "Uses a polite “you” (താങ്കൾ or നിങ്ങൾ) or leaves the pronoun out",
     "Asks a full question with എവിടെയാണ്"
    ],
    "model": [
     "താങ്കൾ മുമ്പ് എവിടെയാണ് ജോലി ചെയ്തുകൊണ്ടിരുന്നത്?",
     "tāṅkaḷ mump eviṭeyāṇ jōli ceytukoṇṭirunnat? — Where were you working before?"
    ],
    "evidence": [
     "ഇവിടെ ജോലി തുടങ്ങുന്നതിനു മുമ്പ് എവിടെയാണ് ജോലി ചെയ്തുകൊണ്ടിരുന്നത്?",
     "iviṭe jōli tuṭaṅṅunnatinu mump eviṭeyāṇ jōli ceytukoṇṭirunnat? — Where did you work before you started working here?"
    ]
   },
   {
    "prompt": "It is four o’clock. First ask a senior colleague whether a small change can be made today; then ask your close friend at the next desk whether he is coming for a coffee.",
    "criteria": [
     "Asks the senior colleague with -ആൻ പറ്റുമെന്ന് തോന്നുന്നുണ്ടോ? or another indirect question",
     "Switches to നീ with the friend",
     "Does not give the senior colleague a command"
    ],
    "model": [
     "ഇത് ഇന്ന് ചെയ്യാൻ പറ്റുമെന്ന് തോന്നുന്നുണ്ടോ? ... നീ കാപ്പി കുടിക്കാൻ വരുമോ?",
     "it inn ceyyān paṟṟumenn tōnnunnuṇṭō? ... nī kāppi kuṭikkān varumō? — Do you think this could be done today? … Are you coming for a coffee?"
    ],
    "evidence": [
     "ഇന്ന് വീട്ടിൽ പോകുന്നതിനു മുമ്പ് ചെയ്യാൻ പറ്റുമെന്ന് തോന്നുന്നുണ്ടോ?",
     "inn vīṭṭil pōkunnatinu mump ceyyān paṟṟumenn tōnnunnuṇṭō? — Do you think you'd be able to do that before you go home today?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "അറിയിക്കേണ്ടതാണ്: formal rules and complaints",
  "goal": "Understand official rules and write a firm, courteous complaint.",
  "can": [
   "Recognise and use the impersonal obligation -ഏണ്ടതാണ്",
   "Reject an explanation politely: തൃപ്തികരമല്ല",
   "Write a formal complaint that states facts, then a demand"
  ],
  "words": [
   [
    "അറിയിക്കേണ്ടതാണ്",
    "must be notified, should be reported",
    "v",
    "aṟiyikkēṇṭatāṇ"
   ],
   [
    "ധരിക്കേണ്ടതാണ്",
    "must be worn",
    "v",
    "dharikkēṇṭatāṇ"
   ],
   [
    "അഭ്യർത്ഥന",
    "request",
    "n",
    "abhyaṟtthana"
   ],
   [
    "മാറ്റങ്ങളോ",
    "or changes",
    "n",
    "māṟṟaṅṅaḷō"
   ],
   [
    "മുഖേന",
    "through, by way of",
    "prep",
    "mukhēna"
   ],
   [
    "നേരിട്ടല്ലാതെ",
    "not directly",
    "adv",
    "nēriṭṭallāte"
   ],
   [
    "പരാതി",
    "complaint",
    "n",
    "parāti"
   ],
   [
    "വിശദീകരണം",
    "explanation",
    "n",
    "viśadīkaraṇaṁ"
   ],
   [
    "തൃപ്തികരമല്ലായിരുന്നു",
    "was not satisfactory",
    "phrase",
    "tr̥ptikaramallāyirunnu"
   ],
   [
    "ദൗര്‍ഭാഗ്യവശാല്‍",
    "unfortunately",
    "adv",
    "daurbhāgyavaśāl"
   ],
   [
    "മറുപടി",
    "reply",
    "n",
    "maṟupaṭi"
   ],
   [
    "വിവരങ്ങൾക്ക്",
    "for information",
    "n",
    "vivaraṅṅaḷkk"
   ],
   [
    "അതുപോലെ തന്നെ",
    "likewise",
    "adv",
    "atupōle tanne"
   ],
   [
    "പുരുഷന്മാർ",
    "men",
    "n",
    "puruṣanmār"
   ]
  ],
  "grammar": {
   "title": "Impersonal obligation: -ഏണ്ടതാണ്",
   "summary": "പുരുഷന്മാർ മുട്ട് വരെ മറയ്ക്കുന്ന ട്രൗസറുകൾ ധരിക്കേണ്ടതാണ് states a rule: “Men are required to wear trousers covering the knees”.",
   "body": [
    "Official texts state duties with **-ഏണ്ടതാണ്** (“is to be done”). It names the duty without giving an order: അതുപോലെ തന്നെ, പുരുഷന്മാർ മുട്ട് വരെ മറയ്ക്കുന്ന ട്രൗസറുകൾ **ധരിക്കേണ്ടതാണ്**.",
    "The same form works for procedures: changes must be notified **മുഖേന** (through) the agent in ഏതെങ്കിലും മാറ്റങ്ങളോ അഭ്യർത്ഥനകളോ … ട്രാവൽ ഏജന്റ് **മുഖേന അറിയിക്കേണ്ടതാണ്**.",
    "A complaint judges the matter, not the person: അവന്റെ വിശദീകരണം **തൃപ്തികരമല്ലായിരുന്നു** (his explanation was not satisfactory).",
    "**ദൗര്‍ഭാഗ്യവശാല്‍** opens an unwelcome fact or refusal: **ദൗര്‍ഭാഗ്യവശാല്‍** എനിക്കവരെ സഹായിക്കാന്‍ കഴിയില്ല."
   ],
   "ex": [
    [
     "അതുപോലെ തന്നെ, പുരുഷന്മാർ മുട്ട് വരെ മറയ്ക്കുന്ന ട്രൗസറുകൾ ധരിക്കേണ്ടതാണ്.",
     "atupōle tanne, puruṣanmār muṭṭ vare maṟaykkunna ṭrausaṟukaḷ dharikkēṇṭatāṇ. — Along the same line, men are required to wear trousers covering the knees."
    ],
    [
     "എന്നിരുന്നാലും, ഏതെങ്കിലും മാറ്റങ്ങളോ അഭ്യർത്ഥനകളോ ഹോട്ടലിൽ നേരിട്ടല്ലാതെ ആദ്യം ട്രാവൽ ഏജന്റ് മുഖേന അറിയിക്കേണ്ടതാണ്.",
     "ennirunnāluṁ, ēteṅkiluṁ māṟṟaṅṅaḷō abhyartthanakaḷō hōṭṭalil nēriṭṭallāte ādyaṁ ṭrāval ējanṟ mukhēna aṟiyikkēṇṭatāṇ. — However, any changes or requests should first be notified through the travel agent, not directly to the hotel."
    ],
    [
     "അവന്റെ വിശദീകരണം തൃപ്തികരമല്ലായിരുന്നു.",
     "avanṟe viśadīkaraṇaṁ tr̥ptikaramallāyirunnu. — His explanation was not satisfactory."
    ],
    [
     "ദൗര്‍ഭാഗ്യവശാല്‍ എനിക്കവരെ സഹായിക്കാന്‍ കഴിയില്ല.",
     "daurbhāgyavaśāl enikkavare sahāyikkān kaḻiyilla. — Unfortunately, I cannot help them."
    ],
    [
     "കൂടുതൽ വിവരങ്ങൾക്ക് ഈ ചർച്ച കാണുക.",
     "kūṭutal vivaraṅṅaḷkk ī carcca kāṇuka. — For more information, see this discussion."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: His explanation was not satisfactory.",
     [
      "അവന്റെ വിശദീകരണം തൃപ്തികരമല്ലായിരുന്നു."
     ]
    ],
    [
     "Say in Malayalam: Unfortunately, I cannot help them.",
     [
      "ദൗര്‍ഭാഗ്യവശാല്‍ എനിക്കവരെ സഹായിക്കാന്‍ കഴിയില്ല."
     ]
    ],
    [
     "Say in Malayalam: For more information, see this discussion. (written style)",
     [
      "കൂടുതൽ വിവരങ്ങൾക്ക് ഈ ചർച്ച കാണുക."
     ]
    ],
    [
     "Give one word for the rule: “must be worn” (from ധരിക്കുക)",
     [
      "ധരിക്കേണ്ടതാണ്"
     ]
    ],
    [
     "Give one word for the rule: “must be notified” (from അറിയിക്കുക)",
     [
      "അറിയിക്കേണ്ടതാണ്"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A complaint at the hotel desk",
   "lines": [
    [
     "A",
     "എനിക്ക് ഒരു പരാതി ഉണ്ട്. മുറിയിൽ വെള്ളമില്ല.",
     "enikk oru parāti uṇṭ. muṟiyil veḷḷamilla. — I have a complaint. There is no water in the room."
    ],
    [
     "B",
     "ക്ഷമിക്കണം. ദൗര്‍ഭാഗ്യവശാല്‍ ഇന്ന് വേറെ മുറി ഇല്ല.",
     "kṣamikkaṇaṁ. daurbhāgyavaśāl inn vēṟe muṟi illa. — I am sorry. Unfortunately there is no other room today."
    ],
    [
     "A",
     "ഈ വിശദീകരണം തൃപ്തികരമല്ല. ഇത്തരം കാര്യങ്ങൾ നേരത്തെ അറിയിക്കേണ്ടതാണ്.",
     "ī viśadīkaraṇaṁ tr̥ptikaramalla. ittaraṁ kāryaṅṅaḷ nēratte aṟiyikkēṇṭatāṇ. — This explanation is not satisfactory. Such things should be notified in advance."
    ],
    [
     "B",
     "താങ്കൾ പറയുന്നത് ശരിയാണ്. ഞങ്ങൾ ഈ പ്രശ്നം ഇന്ന് തന്നെ പരിഹരിക്കാം.",
     "tāṅkaḷ paṟayunnat śariyāṇ. ñaṅṅaḷ ī praśnaṁ inn tanne pariharikkāṁ. — What you say is right. We will solve this problem today."
    ],
    [
     "A",
     "എത്ര സമയം വേണം?",
     "etra samayaṁ vēṇaṁ? — How much time do you need?"
    ],
    [
     "B",
     "ഒരു മണിക്കൂർ മതിയാകും. ദയവായി ഇവിടെ കാത്തിരിക്കൂ.",
     "oru maṇikkūr matiyākuṁ. dayavāyi iviṭe kāttirikkū. — One hour will be enough. Please wait here."
    ]
   ],
   "qs": [
    {
     "q": "What is the problem?",
     "a": [
      "no water in the room",
      "there is no water",
      "no water"
     ]
    },
    {
     "q": "What does the guest say about the explanation?",
     "a": [
      "it is not satisfactory",
      "not satisfactory",
      "unsatisfactory"
     ]
    },
    {
     "q": "How long will it take?",
     "a": [
      "one hour",
      "an hour"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You bought a camera that does not work, and the shop’s explanation did not satisfy you. Write a formal letter of complaint (100–150 words).",
   "sub": "A formal greeting, the facts in order, why the explanation is not enough, a clear demand with a date, formal താങ്കൾ throughout.",
   "use": [
    "പരാതി",
    "ദൗര്‍ഭാഗ്യവശാല്‍",
    "മറുപടി"
   ],
   "model": [
    "ബഹുമാനപ്പെട്ട മാനേജർ,\n\nനമസ്കാരം. ഇത് ഒരു ക്യാമറയെ കുറിച്ചുള്ള പരാതി ആണ്. കഴിഞ്ഞ തിങ്കളാഴ്ച ഞാൻ താങ്കളുടെ കടയിൽ നിന്ന് ഒരു പുതിയ ക്യാമറ വാങ്ങിച്ചു. അതിന്റെ വില പതിനായിരം രൂപ ആയിരുന്നു. ദൗര്‍ഭാഗ്യവശാല്‍ ആ ക്യാമറ പ്രവർത്തിക്കുന്നില്ല. ആദ്യ ദിവസം തന്നെ അതിന്റെ സ്ക്രീൻ കേടായി. എനിക്ക് ഒരു ചിത്രം പോലും എടുക്കാൻ കഴിഞ്ഞില്ല.\n\nബുധനാഴ്ച ഞാൻ കടയിൽ വന്ന് കാര്യം പറഞ്ഞു. ഞാൻ ക്യാമറ തെറ്റായി ഉപയോഗിച്ചു എന്നാണ് അവിടെ നിന്ന് ലഭിച്ച വിശദീകരണം. ഈ വിശദീകരണം രണ്ട് കാരണങ്ങളാൽ തൃപ്തികരമല്ലായിരുന്നു. ഒന്ന്, ഞാൻ എല്ലാ നിർദ്ദേശങ്ങളും വായിച്ചതിനു ശേഷം മാത്രമാണ് ക്യാമറ ഉപയോഗിച്ചത്. രണ്ട്, കടയിൽ ആരും ആ ക്യാമറ പരിശോധിച്ചില്ല.\n\nഅതിനാൽ താങ്കൾ എനിക്ക് ഒരു പുതിയ ക്യാമറ തരണം, അല്ലെങ്കിൽ മുഴുവൻ പണം തിരിച്ചു നൽകണം. ബില്ലിന്റെ ഒരു പകർപ്പ് ഈ കത്തിന്റെ കൂടെ ഉണ്ട്. താങ്കളുടെ തീരുമാനം എന്നെ കത്തിലൂടെ അറിയിക്കേണ്ടതാണ്. ജൂൺ മുപ്പതിന് മുമ്പായി ഒരു മറുപടി പ്രതീക്ഷിക്കുന്നു. അതിനു മുമ്പ് മറുപടി ലഭിച്ചില്ലെങ്കിൽ, ഞാൻ ഉപഭോക്തൃ കോടതിയിൽ പരാതി നൽകും.\n\nവിശ്വസ്തതയോടെ,\nഅനിത",
    "States the facts in order, gives two reasons why the explanation is not enough, and ends with two options, a deadline and the next step. The purchase and the price are invented for the exercise."
   ]
  }
 },
 {
  "level": "C1",
  "title": "-ഉകയും … -ഉകയും ചെയ്തു: building long sentences",
  "goal": "Link several actions in one well-built written sentence.",
  "can": [
   "Join actions of one subject with -ഉകയും … -ഉകയും ചെയ്യുക",
   "Offer alternatives with -ഉകയോ … -ഉകയോ ചെയ്യുക",
   "Put tense and negation on the final ചെയ്യുക only"
  ],
  "words": [
   [
    "ചിരിക്കുകയും",
    "laughing and …",
    "v",
    "cirikkukayuṁ"
   ],
   [
    "കരയുകയും",
    "crying and …",
    "v",
    "karayukayuṁ"
   ],
   [
    "നീന്തുകയും",
    "swimming and …",
    "v",
    "nīntukayuṁ"
   ],
   [
    "പറക്കുകയും",
    "flying and …",
    "v",
    "paṟakkukayuṁ"
   ],
   [
    "നിർമ്മിക്കുകയും",
    "making and …",
    "v",
    "nirmmikkukayuṁ"
   ],
   [
    "ഉപയോഗിക്കുകയും",
    "using and …",
    "v",
    "upayōgikkukayuṁ"
   ],
   [
    "ചെയ്തുവരുന്നു",
    "has been doing",
    "v",
    "ceytuvarunnu"
   ],
   [
    "ചേരുകയും",
    "joining and …",
    "v",
    "cērukayuṁ"
   ],
   [
    "ഭയം",
    "fear",
    "n",
    "bhayaṁ"
   ],
   [
    "കുറയ്ക്കുകയും",
    "reducing and …",
    "v",
    "kuṟaykkukayuṁ"
   ],
   [
    "അനുകൂലമായ",
    "favourable",
    "adj",
    "anukūlamāya"
   ],
   [
    "പ്രവണത",
    "tendency",
    "n",
    "pravaṇata"
   ],
   [
    "ആയിരക്കണക്കിന്",
    "thousands of",
    "adj",
    "āyirakkaṇakkin"
   ],
   [
    "ഒരേ സമയം",
    "at the same time",
    "adv",
    "orē samayaṁ"
   ],
   [
    "സമുദ്രങ്ങളിൽ",
    "in the oceans",
    "n",
    "samudraṅṅaḷil"
   ]
  ],
  "grammar": {
   "title": "Linking actions with -ഉകയും and -ഉകയോ",
   "summary": "അവർ ഒരേ സമയം ചിരിക്കുകയും കരയുകയും ചെയ്തു means “They laughed and cried at the same time”.",
   "body": [
    "In careful prose, each action of one subject takes **-ഉകയും** and **ചെയ്യുക** closes the chain: അവർ ഒരേ സമയം **ചിരിക്കുകയും കരയുകയും ചെയ്തു**.",
    "Only the final verb shows the tense: past **ചെയ്തു** in അദ്ദേഹം അവരോടൊപ്പം **ചേരുകയും** 1958 വരെ **കഴിയുകയും ചെയ്തു**, present **ചെയ്യുന്നു** in ആകാശത്ത് **പറക്കുകയും ചെയ്യുന്നു**.",
    "**ചെയ്തുവരുന്നു** adds “has been doing over a long time”: … ലെൻസുകൾ **നിർമ്മിക്കുകയും ഉപയോഗിക്കുകയും ചെയ്തുവരുന്നു**.",
    "For alternatives, change -ഉം to **-ഓ**: സ്വിച്ച് **ഓഫാക്കുകയോ** കേബിൾ **വിച്ഛേദിക്കുകയോ** ചെയ്യേണ്ടതുണ്ട് (switch off or disconnect)."
   ],
   "ex": [
    [
     "അവർ ഒരേ സമയം ചിരിക്കുകയും കരയുകയും ചെയ്തു.",
     "avar orē samayaṁ cirikkukayuṁ karayukayuṁ ceytu. — They laughed and cried at the same time."
    ],
    [
     "ഭൂമിയിലെമ്പാടും മൃഗങ്ങളെ കാണാവുന്നതാണ്. അവർ നിലത്ത് കുഴിക്കുകയും സമുദ്രങ്ങളിൽ നീന്തുകയും ആകാശത്ത് പറക്കുകയും ചെയ്യുന്നു.",
     "bhūmiyilempāṭuṁ mr̥gaṅṅaḷe kāṇāvunnatāṇ. avar nilatt kuḻikkukayuṁ samudraṅṅaḷil nīntukayuṁ ākāśatt paṟakkukayuṁ ceyyunnu. — Animals are found all over the earth. They dig in the ground, swim in the oceans, and fly in the sky."
    ],
    [
     "ആയിരക്കണക്കിന് വർഷങ്ങളായി മനുഷ്യർ വസ്തുക്കളെ അടുത്തുകാണുന്നതിനായി ലെൻസുകൾ നിർമ്മിക്കുകയും ഉപയോഗിക്കുകയും ചെയ്തുവരുന്നു.",
     "āyirakkaṇakkin varṣaṅṅaḷāyi manuṣyar vastukkaḷe aṭuttukāṇunnatināyi lensukaḷ nirmmikkukayuṁ upayōgikkukayuṁ ceytuvarunnu. — For thousands of years humans have been making and using lenses to see things close up."
    ],
    [
     "1945-ൽ അദ്ദേഹം അവരോടൊപ്പം ചേരുകയും 1958 വരെ കഴിയുകയും ചെയ്തു.",
     "1945-l addēhaṁ avarōṭoppaṁ cērukayuṁ 1958 vare kaḻiyukayuṁ ceytu. — He joined them in 1945 and stayed until 1958."
    ],
    [
     "അത്തരം വിജയഗാഥകൾ മാറ്റത്തിനുള്ള ഭയം കുറയ്ക്കുകയും ഭാവിയിൽ മാറ്റത്തിന് അനുകൂലമായ പ്രവണത ഉണ്ടാക്കുകയും ചെയ്തു.",
     "attaraṁ vijayagāthakaḷ māṟṟattinuḷḷa bhayaṁ kuṟaykkukayuṁ bhāviyil māṟṟattin anukūlamāya pravaṇata uṇṭākkukayuṁ ceytu. — Such success stories lessened the fears of change, while creating positive inclinations toward change in the future."
    ],
    [
     "ആദ്യം, ലൈറ്റ് ഫിക്‌ചറിനായുള്ള സ്വിച്ച് ഓഫാക്കുകയോ കേബിൾ വിച്ഛേദിക്കുകയോ ചെയ്യേണ്ടതുണ്ട്.",
     "ādyaṁ, laiṟṟ phikcaṟināyuḷḷa svicc ōphākkukayō kēbiḷ vicchēdikkukayō ceyyēṇṭatuṇṭ. — First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: They laughed and cried at the same time.",
     [
      "അവർ ഒരേ സമയം ചിരിക്കുകയും കരയുകയും ചെയ്തു."
     ]
    ],
    [
     "Say in Malayalam: They laughed and cried. (people; use -ഉകയും)",
     [
      "അവർ ചിരിക്കുകയും കരയുകയും ചെയ്തു."
     ]
    ],
    [
     "Say in Malayalam: They swim and fly. (use അവർ and -ഉകയും … ചെയ്യുന്നു)",
     [
      "അവർ നീന്തുകയും പറക്കുകയും ചെയ്യുന്നു."
     ]
    ],
    [
     "Say in Malayalam: He joined them in 1945 and stayed until 1958. (formal “he”; begin with the year)",
     [
      "1945-ൽ അദ്ദേഹം അവരോടൊപ്പം ചേരുകയും 1958 വരെ കഴിയുകയും ചെയ്തു."
     ]
    ],
    [
     "Give the verb form: “has been doing (for a long time)” (from ചെയ്യുക)",
     [
      "ചെയ്തുവരുന്നു"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A day by the sea",
   "lines": [
    [
     "A",
     "ഇന്നലെ നിങ്ങൾ എന്തു ചെയ്തു?",
     "innale niṅṅaḷ entu ceytu? — What did you all do yesterday?"
    ],
    [
     "B",
     "ഞങ്ങൾ കടലിൽ നീന്തുകയും മീൻ പിടിക്കുകയും ചെയ്തു.",
     "ñaṅṅaḷ kaṭalil nīntukayuṁ mīn piṭikkukayuṁ ceytu. — We swam in the sea and caught fish."
    ],
    [
     "A",
     "കുട്ടികൾ എന്തു ചെയ്തു?",
     "kuṭṭikaḷ entu ceytu? — What did the children do?"
    ],
    [
     "B",
     "അവർ പാടുകയും നൃത്തം ചെയ്യുകയും ചെയ്തു.",
     "avar pāṭukayuṁ nr̥ttaṁ ceyyukayuṁ ceytu. — They sang and danced."
    ],
    [
     "A",
     "അപ്പോൾ മഴ പെയ്തില്ലേ?",
     "appōḷ maḻa peytillē? — Didn’t it rain then?"
    ],
    [
     "B",
     "മഴ പെയ്തു. എന്നാൽ ആരും കരയുകയോ പരാതി പറയുകയോ ചെയ്തില്ല.",
     "maḻa peytu. ennāl āruṁ karayukayō parāti paṟayukayō ceytilla. — It did rain. But nobody cried or complained."
    ],
    [
     "A",
     "കൊള്ളാം! അടുത്ത തവണ ഞാനും വരാം.",
     "koḷḷāṁ! aṭutta tavaṇa ñānuṁ varāṁ. — Great! Next time I’ll come too."
    ]
   ],
   "qs": [
    {
     "q": "What two things did B’s group do?",
     "a": [
      "swam and caught fish",
      "swimming and fishing"
     ]
    },
    {
     "q": "What did the children do?",
     "a": [
      "sang and danced"
     ]
    },
    {
     "q": "How did people react to the rain?",
     "a": [
      "nobody cried or complained",
      "nobody complained",
      "no one complained"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "അതായത്, എന്നിരുന്നാലും: holding a text together",
  "goal": "Guide a reader through an argument with precise linking words.",
  "can": [
   "Restate with അതായത് and add with മാത്രമല്ല",
   "Contrast with എന്നിരുന്നാലും and അതേസമയം",
   "Give an example with ഉദാഹരണത്തിന്"
  ],
  "words": [
   [
    "അതായത്",
    "that is, in other words",
    "conj",
    "atāyat"
   ],
   [
    "മാത്രമല്ല",
    "not only that, moreover",
    "conj",
    "mātramalla"
   ],
   [
    "ഉദാഹരണത്തിന്",
    "for example",
    "phrase",
    "udāharaṇattin"
   ],
   [
    "എന്നിരുന്നാലും",
    "nevertheless",
    "conj",
    "ennirunnāluṁ"
   ],
   [
    "അതേസമയം",
    "at the same time, meanwhile",
    "conj",
    "atēsamayaṁ"
   ],
   [
    "ജനസംഖ്യ",
    "population",
    "n",
    "janasaṅkhya"
   ],
   [
    "കൂടിയിരിക്കുന്നു",
    "has increased",
    "v",
    "kūṭiyirikkunnu"
   ],
   [
    "ലോകമെമ്പാടും",
    "all over the world",
    "adv",
    "lōkamempāṭuṁ"
   ],
   [
    "സവിശേഷമായ",
    "distinctive",
    "adj",
    "saviśēṣamāya"
   ],
   [
    "മാർഗങ്ങളുണ്ട്",
    "there are ways",
    "phrase",
    "mārgaṅṅaḷuṇṭ"
   ],
   [
    "സന്നദ്ധസേവനം",
    "volunteering",
    "n",
    "sannaddhasēvanaṁ"
   ],
   [
    "മികച്ച",
    "excellent",
    "adj",
    "mikacca"
   ],
   [
    "ജീവിത നിലവാരം",
    "standard of living",
    "n",
    "jīvita nilavāraṁ"
   ],
   [
    "ഉള്ളടക്കം",
    "content",
    "n",
    "uḷḷaṭakkaṁ"
   ],
   [
    "പരിഹരിക്കാൻ",
    "to solve",
    "v",
    "pariharikkān"
   ]
  ],
  "grammar": {
   "title": "Text connectors: restating, adding, contrasting",
   "summary": "അതായത് ആനകളുടെ ജനസംഖ്യ കൂടിയിരിക്കുന്നു means “That is, the elephant population has increased”.",
   "body": [
    "**അതായത്** repeats an idea in clearer words or draws out what it means: **അതായത്** ആനകളുടെ ജനസംഖ്യ കൂടിയിരിക്കുന്നു.",
    "**എന്നിരുന്നാലും** grants the sentence before it and then turns: **എന്നിരുന്നാലും**, ലോകമെമ്പാടും കാപ്പി കുടിക്കുന്നതിൽ … നിരവധി മാർഗങ്ങളുണ്ട്. It opens a new sentence.",
    "**അതുകൊണ്ടു തന്നെ** (“for that very reason”) is stronger than അതുകൊണ്ട്: **അതുകൊണ്ടു തന്നെ** മുംബൈ വളരെ ഉയര്‍ന്ന ജീവിത നിലവാരം പുലര്‍ത്തുന്ന നഗരങ്ങളില്‍ ഒന്നാണ്‌.",
    "**മാത്രമല്ല** at the end of a clause means “not only”: നമ്മുടെ പ്രശ്നം അത് **മാത്രമല്ല**. At the start of a sentence it means “moreover”."
   ],
   "ex": [
    [
     "അതായത് ആനകളുടെ ജനസംഖ്യ കൂടിയിരിക്കുന്നു.",
     "atāyat ānakaḷuṭe janasaṁkhya kūṭiyirikkunnu. — That is, the elephant population has increased."
    ],
    [
     "എന്നിരുന്നാലും, ലോകമെമ്പാടും കാപ്പി കുടിക്കുന്നതിൽ അനുഭവിച്ചറിയേണ്ട സവിശേഷമായ നിരവധി മാർഗങ്ങളുണ്ട്.",
     "ennirunnāluṁ, lōkamempāṭuṁ kāppi kuṭikkunnatil anubhaviccaṟiyēṇṭa saviśēṣamāya niravadhi mārgaṅṅaḷuṇṭ. — Nevertheless, there are many distinctive ways of drinking coffee around the world that are worth experiencing."
    ],
    [
     "അതുകൊണ്ടു തന്നെ മുംബൈ വളരെ ഉയര്‍ന്ന ജീവിത നിലവാരം പുലര്‍ത്തുന്ന നഗരങ്ങളില്‍ ഒന്നാണ്‌.",
     "atukoṇṭu tanne muṁbai vaḷare uyarnna jīvita nilavāraṁ pularttunna nagaraṅṅaḷil onnāṇ. — For that very reason Mumbai is one of the cities that maintain a very high standard of living."
    ],
    [
     "യാത്ര ചെയ്യുമ്പോൾ സന്നദ്ധസേവനം ഒരു മാറ്റത്തിനുള്ള മികച്ച മാർഗമാണ്. എന്നാൽ അത് വെറും നൽകൽ മാത്രമല്ല.",
     "yātra ceyyumpōḷ sannaddhasēvanaṁ oru māṟṟattinuḷḷa mikacca mārgamāṇ. ennāl at veṟuṁ nalkal mātramalla. — Volunteering while travelling is a great way to make a difference but it's not just about giving."
    ],
    [
     "നമ്മുടെ പ്രശ്നം അത് മാത്രമല്ല.",
     "nammuṭe praśnaṁ at mātramalla. — That's not our only problem."
    ],
    [
     "എന്നിരുന്നാലും, ആദ്യത്തെ യഥാർത്ഥ ദൂരദർശിനി 16 നൂറ്റാണ്ടിന്റെ അവസാനത്തിൽ യൂറോപ്പിൽ നിർമ്മിക്കപ്പെട്ടു.",
     "ennirunnāluṁ, ādyatte yathārttha dūradarśini 16 nūṟṟāṇṭinṟe avasānattil yūṟōppil nirmmikkappeṭṭu. — However, the first true telescopes were made in Europe in the late 16th century."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: That is, the elephant population has increased.",
     [
      "അതായത് ആനകളുടെ ജനസംഖ്യ കൂടിയിരിക്കുന്നു."
     ]
    ],
    [
     "Say in Malayalam: That's not our only problem.",
     [
      "നമ്മുടെ പ്രശ്നം അത് മാത്രമല്ല."
     ]
    ],
    [
     "Give the linking word: “nevertheless” (it begins with എന്നി…)",
     [
      "എന്നിരുന്നാലും"
     ]
    ],
    [
     "Give the linking word: “for example”",
     [
      "ഉദാഹരണത്തിന്"
     ]
    ],
    [
     "Say in Malayalam: There are many ways all over the world. (use നിരവധി)",
     [
      "ലോകമെമ്പാടും നിരവധി മാർഗങ്ങളുണ്ട്."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Editing an article",
   "lines": [
    [
     "A",
     "നിന്റെ ലേഖനം ഞാൻ വായിച്ചു. ഉള്ളടക്കം വളരെ നല്ലതാണ്.",
     "ninṟe lēkhanaṁ ñān vāyiccu. uḷḷaṭakkaṁ vaḷare nallatāṇ. — I read your article. The content is very good."
    ],
    [
     "B",
     "നന്ദി. എന്നാൽ എന്തോ ശരിയല്ല എന്ന് എനിക്ക് തോന്നുന്നു.",
     "nandi. ennāl entō śariyalla enn enikk tōnnunnu. — Thanks. But I feel that something is not right."
    ],
    [
     "A",
     "വാക്യങ്ങൾ തമ്മിൽ ബന്ധമില്ല. ഉദാഹരണത്തിന്, ഇവിടെ \"എന്നിരുന്നാലും\" എന്ന് എഴുതണം.",
     "vākyaṅṅaḷ tammil bandhamilla. udāharaṇattin, iviṭe \"ennirunnāluṁ\" enn eḻutaṇaṁ. — There is no connection between the sentences. For example, here you should write “nevertheless”."
    ],
    [
     "B",
     "അതായത്, രണ്ടു കാര്യങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം കാണിക്കണം, അല്ലേ?",
     "atāyat, raṇṭu kāryaṅṅaḷ tammiluḷḷa vyatyāsaṁ kāṇikkaṇaṁ, allē? — That is, I should show the difference between the two things, right?"
    ],
    [
     "A",
     "അതെ. മാത്രമല്ല, അവസാനം നിന്റെ അഭിപ്രായം വ്യക്തമായി പറയണം.",
     "ate. mātramalla, avasānaṁ ninṟe abhiprāyaṁ vyaktamāyi paṟayaṇaṁ. — Yes. Moreover, at the end you should state your opinion clearly."
    ],
    [
     "B",
     "ശരി, ഞാൻ ഒന്നുകൂടി എഴുതാം.",
     "śari, ñān onnukūṭi eḻutāṁ. — All right, I’ll write it once more."
    ]
   ],
   "qs": [
    {
     "q": "What is good about the article?",
     "a": [
      "the content",
      "content"
     ]
    },
    {
     "q": "What is missing between the sentences?",
     "a": [
      "a connection",
      "connection",
      "links"
     ]
    },
    {
     "q": "What should come at the end?",
     "a": [
      "a clear opinion",
      "the writer’s opinion",
      "his opinion",
      "her opinion"
     ]
    }
   ]
  },
  "text": {
   "title": "Elephants and people",
   "kind": "Article",
   "paras": [
    [
     "ആനകൾക്ക് വളരെ അധികം സ്ഥലം വേണം ജീവിക്കാൻ. മാത്രമല്ല, അവയ്ക്ക് ധാരാളം വെള്ളവും ഭക്ഷണവും വേണം.",
     "ānakaḷkk vaḷare adhikaṁ sthalaṁ vēṇaṁ jīvikkān. mātramalla, avaykk dhārāḷaṁ veḷḷavuṁ bhakṣaṇavuṁ vēṇaṁ. — Elephants need a great deal of space to live. Moreover, they need plenty of water and food."
    ],
    [
     "അതേസമയം, മനുഷ്യർക്കും സ്ഥലം ആവശ്യമാണ്. ഉദാഹരണത്തിന്, പുതിയ വീടുകളും റോഡുകളും നിർമ്മിക്കുമ്പോൾ മൃഗങ്ങൾക്ക് അവരുടെ സ്ഥലം നഷ്ടപ്പെടുന്നു.",
     "atēsamayaṁ, manuṣyarkkuṁ sthalaṁ āvaśyamāṇ. udāharaṇattin, putiya vīṭukaḷuṁ ṟōḍukaḷuṁ nirmmikkumpōḷ mr̥gaṅṅaḷkk avaruṭe sthalaṁ naṣṭappeṭunnu. — At the same time, people need space too. For example, when new houses and roads are built, animals lose their place."
    ],
    [
     "എന്നിരുന്നാലും, ഈ പ്രശ്നം പരിഹരിക്കാൻ സാധിക്കും. അതായത്, മനുഷ്യരും മൃഗങ്ങളും ഒരുമിച്ച് ജീവിക്കുന്നത് അസാധ്യമല്ല.",
     "ennirunnāluṁ, ī praśnaṁ pariharikkān sādhikkuṁ. atāyat, manuṣyaruṁ mr̥gaṅṅaḷuṁ orumicc jīvikkunnat asādhyamalla. — Nevertheless, this problem can be solved. That is, it is not impossible for people and animals to live together."
    ]
   ],
   "qs": [
    {
     "q": "What else do elephants need besides space?",
     "a": [
      "water and food",
      "food and water"
     ]
    },
    {
     "q": "What makes animals lose their place?",
     "a": [
      "new houses and roads",
      "building houses and roads"
     ]
    },
    {
     "q": "What does the writer conclude?",
     "a": [
      "people and animals can live together",
      "the problem can be solved"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "കാട്ടുതീ പോലെ: comparisons and figurative language",
  "goal": "Understand and use comparisons and images in speech and writing.",
  "can": [
   "Build a comparison with പോലെ: കാട്ടുതീ പോലെ പടര്‍ന്നു",
   "Build a metaphor with -ആണ്: കണ്ണ് ആത്മാവിന്റെ കണ്ണാടിയാണ്",
   "Use the images of footsteps and the current"
  ],
  "words": [
   [
    "വാര്‍ത്ത",
    "news",
    "n",
    "vārtta"
   ],
   [
    "പടര്‍ന്നു",
    "spread",
    "v",
    "paṭarnnu"
   ],
   [
    "ധനം",
    "wealth, money",
    "n",
    "dhanaṁ"
   ],
   [
    "ഭൃത്യനാണ്",
    "is a servant",
    "phrase",
    "bhr̥tyanāṇ"
   ],
   [
    "യജമാനനും",
    "and a master",
    "n",
    "yajamānanuṁ"
   ],
   [
    "ആത്മാവിന്റെ",
    "of the soul",
    "n",
    "ātmāvinṟe"
   ],
   [
    "കണ്ണാടിയാണ്",
    "is a mirror",
    "phrase",
    "kaṇṇāṭiyāṇ"
   ],
   [
    "കാൽപ്പാടുകൾ",
    "footprints, footsteps",
    "n",
    "kālppāṭukaḷ"
   ],
   [
    "പിന്തുടർന്നു",
    "followed",
    "v",
    "pintuṭarnnu"
   ],
   [
    "ഒഴുക്കിനെതിരെ",
    "against the current",
    "adv",
    "oḻukkinetire"
   ],
   [
    "നിശ്ചലമായി",
    "motionless",
    "adv",
    "niścalamāyi"
   ],
   [
    "ഒഴുകുന്നു",
    "flows",
    "v",
    "oḻukunnu"
   ],
   [
    "സ്വപ്നങ്ങളുണ്ട്",
    "(I) have dreams",
    "phrase",
    "svapnaṅṅaḷuṇṭ"
   ],
   [
    "ഉപേക്ഷിച്ചു",
    "gave up, abandoned",
    "v",
    "upēkṣiccu"
   ]
  ],
  "grammar": {
   "title": "Similes with പോലെ and metaphors with -ആണ്",
   "summary": "ആ വാര്‍ത്ത കാട്ടുതീ പോലെ പടര്‍ന്നു means “The news spread like wildfire”.",
   "body": [
    "A simile puts **പോലെ** (“like”) after the thing compared: ആ വാര്‍ത്ത **കാട്ടുതീ പോലെ** പടര്‍ന്നു.",
    "A metaphor drops പോലെ and says that one thing is the other: കണ്ണ് ആത്മാവിന്റെ **കണ്ണാടിയാണ്**; ധനം ഒരു നല്ല **ഭൃത്യനാണ്**, പക്ഷേ ഒരു മോശം **യജമാനനും**.",
    "Some images live in the verb phrase: അവന്റെ അച്ഛന്റെ **കാൽപ്പാടുകൾ പിന്തുടർന്നു** (followed in his father’s footsteps), **ഒഴുക്കിനെതിരെ നീന്താം** (let’s swim against the current).",
    "These images also exist in English, so you can guess them. Do not assume that every English idiom can be carried over word for word."
   ],
   "ex": [
    [
     "ആ വാര്‍ത്ത കാട്ടുതീ പോലെ പടര്‍ന്നു.",
     "ā vārtta kāṭṭutī pōle paṭarnnu. — The news spread like wildfire."
    ],
    [
     "ധനം ഒരു നല്ല ഭൃത്യനാണ്, പക്ഷേ ഒരു മോശം യജമാനനും.",
     "dhanaṁ oru nalla bhr̥tyanāṇ, pakṣē oru mōśaṁ yajamānanuṁ. — Money is a good servant, but a bad master."
    ],
    [
     "കണ്ണ് ആത്മാവിന്റെ കണ്ണാടിയാണ്.",
     "kaṇṇ ātmāvinṟe kaṇṇāṭiyāṇ. — The eye is the mirror of the soul."
    ],
    [
     "അവൻ അവന്റെ അച്ഛന്റെ കാൽപ്പാടുകൾ പിന്തുടർന്നു.",
     "avan avanṟe acchanṟe kālppāṭukaḷ pintuṭarnnu. — He followed in his father's footsteps."
    ],
    [
     "നമുക്ക് ഒഴുക്കിനെതിരെ നീന്താം.",
     "namukk oḻukkinetire nīntāṁ. — Let’s swim against the current."
    ],
    [
     "എല്ലാം ഒഴുകുന്നു, ഒന്നും നിശ്ചലമായി നില്ക്കുന്നില്ല.",
     "ellāṁ oḻukunnu, onnuṁ niścalamāyi nilkkunnilla. — Everything flows, nothing stands still."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: The news spread like wildfire.",
     [
      "ആ വാര്‍ത്ത കാട്ടുതീ പോലെ പടര്‍ന്നു."
     ]
    ],
    [
     "Say in Malayalam: The eye is the mirror of the soul.",
     [
      "കണ്ണ് ആത്മാവിന്റെ കണ്ണാടിയാണ്."
     ]
    ],
    [
     "Say in Malayalam: He followed in his father's footsteps.",
     [
      "അവൻ അവന്റെ അച്ഛന്റെ കാൽപ്പാടുകൾ പിന്തുടർന്നു."
     ]
    ],
    [
     "Say in Malayalam: Money is a good servant, but a bad master.",
     [
      "ധനം ഒരു നല്ല ഭൃത്യനാണ്, പക്ഷേ ഒരു മോശം യജമാനനും."
     ]
    ],
    [
     "Say in Malayalam: Let’s swim against the current. (“we” with the listener)",
     [
      "നമുക്ക് ഒഴുക്കിനെതിരെ നീന്താം."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tom’s plan",
   "lines": [
    [
     "A",
     "ടോം ജോലി ഉപേക്ഷിച്ചു. നീ അറിഞ്ഞോ?",
     "ṭōṁ jōli upēkṣiccu. nī aṟiññō? — Tom has given up his job. Did you hear?"
    ],
    [
     "B",
     "അറിഞ്ഞു. ആ വാര്‍ത്ത കാട്ടുതീ പോലെ പടര്‍ന്നു.",
     "aṟiññu. ā vārtta kāṭṭutī pōle paṭarnnu. — I did. The news spread like wildfire."
    ],
    [
     "A",
     "അവൻ അച്ഛനെ പോലെ ഒരു കട തുടങ്ങാൻ പോകുകയാണ്.",
     "avan acchane pōle oru kaṭa tuṭaṅṅān pōkukayāṇ. — He is going to start a shop like his father."
    ],
    [
     "B",
     "അപ്പോൾ അവനും അച്ഛന്റെ കാൽപ്പാടുകൾ പിന്തുടർന്നു!",
     "appōḷ avanuṁ acchanṟe kālppāṭukaḷ pintuṭarnnu! — So he too has followed in his father’s footsteps!"
    ],
    [
     "A",
     "പക്ഷേ അവന് പണമില്ല.",
     "pakṣē avan paṇamilla. — But he has no money."
    ],
    [
     "B",
     "പണമില്ല, പക്ഷേ സ്വപ്നങ്ങളുണ്ട്.",
     "paṇamilla, pakṣē svapnaṅṅaḷuṇṭ. — No money, but he has dreams."
    ],
    [
     "A",
     "ഒഴുക്കിനെതിരെ നീന്താൻ എളുപ്പമല്ല.",
     "oḻukkinetire nīntān eḷuppamalla. — It is not easy to swim against the current."
    ],
    [
     "B",
     "ശരിയാണ്. എന്നാൽ ധനം ഒരു നല്ല ഭൃത്യനാണ്, പക്ഷേ ഒരു മോശം യജമാനനും.",
     "śariyāṇ. ennāl dhanaṁ oru nalla bhr̥tyanāṇ, pakṣē oru mōśaṁ yajamānanuṁ. — True. But money is a good servant and a bad master."
    ]
   ],
   "qs": [
    {
     "q": "How did the news spread?",
     "a": [
      "like wildfire",
      "very fast"
     ]
    },
    {
     "q": "Whose footsteps is Tom following in?",
     "a": [
      "his father’s",
      "his father"
     ]
    },
    {
     "q": "What does Tom have instead of money?",
     "a": [
      "dreams"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "വർദ്ധിച്ചു, കുറഞ്ഞുവരികയാണ്: data and trends",
  "goal": "Describe figures, proportions and changes precisely.",
  "can": [
   "Report a rise or fall: വർദ്ധിച്ചു, കുറഞ്ഞു, കൂടും",
   "Describe a continuing trend with കുറഞ്ഞുവരികയാണ്",
   "Express proportions: പകുതി, ഇരട്ടി, പത്തിലൊന്ന്, ശതമാനം"
  ],
  "words": [
   [
    "എണ്ണം",
    "number, count",
    "n",
    "eṇṇaṁ"
   ],
   [
    "കുറഞ്ഞുവരികയാണ്",
    "is steadily falling",
    "v",
    "kuṟaññuvarikayāṇ"
   ],
   [
    "കൂടും",
    "will go up",
    "v",
    "kūṭuṁ"
   ],
   [
    "വരുമാനം",
    "income, revenue",
    "n",
    "varumānaṁ"
   ],
   [
    "വർദ്ധിച്ചു",
    "increased",
    "v",
    "varddhiccu"
   ],
   [
    "ശതമാനം",
    "per cent",
    "n",
    "śatamānaṁ"
   ],
   [
    "പത്തിലൊന്ന്",
    "one tenth",
    "n",
    "pattilonn"
   ],
   [
    "മാത്രമേയുള്ളൂ",
    "there is only",
    "phrase",
    "mātramēyuḷḷū"
   ],
   [
    "പകുതി",
    "half",
    "n",
    "pakuti"
   ],
   [
    "ഇരട്ടി",
    "double",
    "n",
    "iraṭṭi"
   ],
   [
    "പ്രായമുണ്ട്",
    "is (so many years) old",
    "phrase",
    "prāyamuṇṭ"
   ],
   [
    "ഏകദേശം",
    "approximately",
    "adv",
    "ēkadēśaṁ"
   ],
   [
    "ടാക്സി",
    "taxi",
    "n",
    "ṭāksi"
   ],
   [
    "നിരക്ക്",
    "rate, fare",
    "n",
    "nirakkŭ"
   ],
   [
    "യാത്രക്കാർ",
    "passengers, travellers",
    "n",
    "yātrakkār"
   ]
  ],
  "grammar": {
   "title": "Reporting figures and continuing change",
   "summary": "കുട്ടികളുടെ എണ്ണം കുറഞ്ഞുവരികയാണ് means “The number of children is steadily falling”.",
   "body": [
    "A finished change takes the plain past: ഇറച്ചിയുടെ വില **കുറഞ്ഞു** (the price of meat dropped). Add **തുടങ്ങി** for its beginning: അതിൽ നിന്ന് വരുമാനം **വർദ്ധിച്ചു തുടങ്ങി** (income from it began to rise).",
    "A trend that is still going on joins the past form to **വരികയാണ്**: കുട്ടികളുടെ എണ്ണം **കുറഞ്ഞുവരികയാണ്**. An expected change takes the future: ടാക്സി വാടക അടുത്ത മാസം **കൂടും**.",
    "Fractions can be built with “one in”: ജനസംഖ്യയുടെ **പത്തിലൊന്ന്** (one tenth of the population). **മാത്രമേയുള്ളൂ** adds “only”.",
    "**പകുതി** is half and **ഇരട്ടി** is double: എന്റെ ക്ലാസിലെ **പകുതി** പേർക്ക് നായകളെ ഇഷ്ടമാണ്; അവന് എന്റെ **ഇരട്ടി** പ്രായമുണ്ട്."
   ],
   "ex": [
    [
     "കുട്ടികളുടെ എണ്ണം കുറഞ്ഞുവരികയാണ്.",
     "kuṭṭikaḷuṭe eṇṇaṁ kuṟaññuvarikayāṇ. — The number of children is steadily falling."
    ],
    [
     "ടാക്സി വാടക അടുത്ത മാസം കൂടും.",
     "ṭāksi vāṭaka aṭutta māsaṁ kūṭuṁ. — Taxi fares will go up next month."
    ],
    [
     "അതിൽ നിന്ന് വരുമാനം വർദ്ധിച്ചു തുടങ്ങി.",
     "atil ninn varumānaṁ varddhiccu tuṭaṅṅi. — Income from it began to increase."
    ],
    [
     "സാൻ ഫ്രാൻസിസ്കോയ്ക്ക് ന്യൂ യോർക്കിന്റെ ജനസംഖ്യയുടെ പത്തിലൊന്ന് മാത്രമേയുള്ളൂ.",
     "sān phrānsiskōykk nyū yōrkkinṟe janasaṁkhyayuṭe pattilonn mātramēyuḷḷū. — San Francisco is only one-tenth as populous as New York."
    ],
    [
     "എന്റെ ക്ലാസിലെ പകുതി പേർക്ക് നായകളെ ഇഷ്ടമാണ്.",
     "enṟe klāsile pakuti pērkk nāyakaḷe iṣṭamāṇ. — Half of my class like dogs."
    ],
    [
     "അവന് എന്റെ ഇരട്ടി പ്രായമുണ്ട്.",
     "avan enṟe iraṭṭi prāyamuṇṭ. — He is twice as old as I."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: The number of children is steadily falling. (a continuing trend)",
     [
      "കുട്ടികളുടെ എണ്ണം കുറഞ്ഞുവരികയാണ്."
     ]
    ],
    [
     "Say in Malayalam: Taxi fares will go up next month.",
     [
      "ടാക്സി വാടക അടുത്ത മാസം കൂടും."
     ]
    ],
    [
     "Say in Malayalam: The price of meat dropped.",
     [
      "ഇറച്ചിയുടെ വില കുറഞ്ഞു."
     ]
    ],
    [
     "Say in Malayalam: He is twice as old as I. (say “has twice my age”)",
     [
      "അവന് എന്റെ ഇരട്ടി പ്രായമുണ്ട്."
     ]
    ],
    [
     "Say in Malayalam: Half of my class like dogs.",
     [
      "എന്റെ ക്ലാസിലെ പകുതി പേർക്ക് നായകളെ ഇഷ്ടമാണ്."
     ]
    ],
    [
     "Say in Malayalam: Income from it began to increase. (begin with “from it”)",
     [
      "അതിൽ നിന്ന് വരുമാനം വർദ്ധിച്ചു തുടങ്ങി."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "The yearly report",
   "lines": [
    [
     "A",
     "ഈ വർഷം നമ്മുടെ വരുമാനം എങ്ങനെയുണ്ട്?",
     "ī varṣaṁ nammuṭe varumānaṁ eṅṅaneyuṇṭ? — How is our income this year?"
    ],
    [
     "B",
     "വരുമാനം ഏകദേശം ഇരുപത് ശതമാനം വർദ്ധിച്ചു.",
     "varumānaṁ ēkadēśaṁ irupat śatamānaṁ varddhiccu. — Income increased by about twenty per cent."
    ],
    [
     "A",
     "നല്ല വാര്‍ത്ത! യാത്രക്കാരുടെ എണ്ണവും കൂടിയോ?",
     "nalla vārtta! yātrakkāruṭe eṇṇavuṁ kūṭiyō? — Good news! Did the number of passengers go up too?"
    ],
    [
     "B",
     "ഇല്ല, അത് കുറഞ്ഞുവരികയാണ്. കഴിഞ്ഞ മാസം പകുതി യാത്രക്കാർ മാത്രമേ വന്നുള്ളൂ.",
     "illa, at kuṟaññuvarikayāṇ. kaḻiñña māsaṁ pakuti yātrakkār mātramē vannuḷḷū. — No, it is steadily falling. Last month only half the passengers came."
    ],
    [
     "A",
     "അതിന്റെ കാരണം എന്താണ്?",
     "atinṟe kāraṇaṁ entāṇ? — What is the reason for that?"
    ],
    [
     "B",
     "ടിക്കറ്റ് നിരക്ക് ഇരട്ടിയായി. അതാണ് പ്രധാന കാരണം.",
     "ṭikkaṟṟ nirakk iraṭṭiyāyi. atāṇ pradhāna kāraṇaṁ. — The ticket price has doubled. That is the main reason."
    ],
    [
     "A",
     "അപ്പോൾ നിരക്ക് കുറയ്ക്കുന്നതാണ് നല്ലത്.",
     "appōḷ nirakk kuṟaykkunnatāṇ nallat. — Then it is best to reduce the fare."
    ]
   ],
   "qs": [
    {
     "q": "By how much did income rise?",
     "a": [
      "about twenty per cent",
      "20%",
      "twenty per cent",
      "about 20 per cent"
     ]
    },
    {
     "q": "What is falling?",
     "a": [
      "the number of passengers",
      "passengers"
     ]
    },
    {
     "q": "Why?",
     "a": [
      "the ticket price doubled",
      "tickets cost twice as much",
      "the fare doubled"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "പുറപ്പെട്ടു കഴിഞ്ഞിരുന്നു: a story that moves in time",
  "goal": "Tell a story that moves between the scene, what came before and what came next.",
  "can": [
   "Show what had already happened with -ഇരുന്നു and കഴിഞ്ഞിരുന്നു",
   "Set a background scene with -ഉകയായിരുന്നു",
   "Mark “by the time” with -അപ്പോഴേക്കും"
  ],
  "words": [
   [
    "തീവണ്ടി",
    "train",
    "n",
    "tīvaṇṭi"
   ],
   [
    "സ്റ്റേഷനിലെത്തിയപ്പോഴേക്കും",
    "by the time (I) reached the station",
    "v",
    "sṟṟēṣanilettiyappōḻēkkuṁ"
   ],
   [
    "പുറപ്പെട്ടു",
    "set off, departed",
    "v",
    "puṟappeṭṭu"
   ],
   [
    "കഴിഞ്ഞിരുന്നു",
    "had already (done)",
    "v",
    "kaḻiññirunnu"
   ],
   [
    "വായനയില്‍",
    "in reading",
    "n",
    "vāyanayil"
   ],
   [
    "മുഴുകിയിരിക്കുകയായിരുന്നു",
    "was absorbed",
    "v",
    "muḻukiyirikkukayāyirunnu"
   ],
   [
    "ഇരുണ്ടിരുന്നു",
    "had grown dark, was dark",
    "v",
    "iruṇṭirunnu"
   ],
   [
    "തിരിച്ചുവന്നിരുന്നു",
    "had come back",
    "v",
    "tiriccuvannirunnu"
   ],
   [
    "അറിയാമായിരുന്നു",
    "knew",
    "v",
    "aṟiyāmāyirunnu"
   ],
   [
    "അശുഭം",
    "something bad, ill-omened",
    "n",
    "aśubhaṁ"
   ],
   [
    "പെട്ടെന്ന്",
    "suddenly",
    "adv",
    "peṭṭennŭ"
   ],
   [
    "തിരിച്ചറിഞ്ഞു",
    "recognised",
    "v",
    "tiriccaṟiññu"
   ],
   [
    "ആദ്യനോട്ടത്തിൽ",
    "at first glance",
    "adv",
    "ādyanōṭṭattil"
   ],
   [
    "മുമ്പെവിടെയോ",
    "somewhere before",
    "adv",
    "mumpeviṭeyō"
   ]
  ],
  "grammar": {
   "title": "Layers of the past: -ഇരുന്നു, കഴിഞ്ഞിരുന്നു, -ഉകയായിരുന്നു",
   "summary": "ഞാൻ സ്റ്റേഷനിലെത്തിയപ്പോഴേക്കും തീവണ്ടി പുറപ്പെട്ടു കഴിഞ്ഞിരുന്നു means “By the time I reached the station, the train had already left”.",
   "body": [
    "**കഴിഞ്ഞിരുന്നു** after a past form means “had already”. With **-അപ്പോഴേക്കും** (“by the time”) it contrasts two moments: ഞാൻ **സ്റ്റേഷനിലെത്തിയപ്പോഴേക്കും** തീവണ്ടി **പുറപ്പെട്ടു കഴിഞ്ഞിരുന്നു**.",
    "**-ഇരുന്നു** alone can also step back in time or describe a state already reached: അവൻ ചൈനയിൽ നിന്നു **തിരിച്ചുവന്നിരുന്നു** (he had come back), ആകാശം **ഇരുണ്ടിരുന്നു** (the sky was dark).",
    "**-ഉകയായിരുന്നു** paints the background of an event: ഞാന്‍ അവനെ സന്ദര്‍ശിച്ചപ്പോള്‍ അവന്‍ വായനയില്‍ **മുഴുകിയിരിക്കുകയായിരുന്നു**.",
    "To look forward from a past moment, report it with **പോകുകയാണെന്ന്**: എനിക്കപ്പഴേ അറിയാമായിരുന്നു എന്തോ അശുഭം സംഭവിക്കാൻ **പോകുകയാണെന്ന്**. This sentence has a spoken flavour: what was known comes after the verb."
   ],
   "ex": [
    [
     "ഞാൻ സ്റ്റേഷനിലെത്തിയപ്പോഴേക്കും തീവണ്ടി പുറപ്പെട്ടു കഴിഞ്ഞിരുന്നു.",
     "ñān sṟṟēṣanilettiyappōḻēkkuṁ tīvaṇṭi puṟappeṭṭu kaḻiññirunnu. — By the time I arrived at the station, the train had already left."
    ],
    [
     "അവൻ ചൈനയിൽ നിന്നു തിരിച്ചുവന്നിരുന്നു.",
     "avan cainayil ninnu tiriccuvannirunnu. — He had come back from China."
    ],
    [
     "ആകാശം ഇരുണ്ടിരുന്നു.",
     "ākāśaṁ iruṇṭirunnu. — The sky was dark."
    ],
    [
     "ഞാന്‍ അവനെ സന്ദര്‍ശിച്ചപ്പോള്‍ അവന്‍ വായനയില്‍ മുഴുകിയിരിക്കുകയായിരുന്നു.",
     "ñān avane sandarśiccappōḷ avan vāyanayil muḻukiyirikkukayāyirunnu. — He was absorbed in reading when I visited him."
    ],
    [
     "എനിക്കപ്പഴേ അറിയാമായിരുന്നു എന്തോ അശുഭം സംഭവിക്കാൻ പോകുകയാണെന്ന്.",
     "enikkappaḻē aṟiyāmāyirunnu entō aśubhaṁ saṁbhavikkān pōkukayāṇenn. — I knew something bad was about to happen."
    ],
    [
     "ആദ്യനോട്ടത്തിൽ തന്നെ ഞാൻ അവനെ തിരിച്ചറിഞ്ഞു.",
     "ādyanōṭṭattil tanne ñān avane tiriccaṟiññu. — I recognized him at first glance."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: By the time I arrived at the station, the train had already left.",
     [
      "ഞാൻ സ്റ്റേഷനിലെത്തിയപ്പോഴേക്കും തീവണ്ടി പുറപ്പെട്ടു കഴിഞ്ഞിരുന്നു."
     ]
    ],
    [
     "Say in Malayalam: He had come back from China.",
     [
      "അവൻ ചൈനയിൽ നിന്നു തിരിച്ചുവന്നിരുന്നു."
     ]
    ],
    [
     "Say in Malayalam: The sky was dark.",
     [
      "ആകാശം ഇരുണ്ടിരുന്നു."
     ]
    ],
    [
     "Say in Malayalam: I recognized him at first glance.",
     [
      "ആദ്യനോട്ടത്തിൽ തന്നെ ഞാൻ അവനെ തിരിച്ചറിഞ്ഞു."
     ]
    ],
    [
     "Say in Malayalam: He was absorbed in reading when I visited him.",
     [
      "ഞാന്‍ അവനെ സന്ദര്‍ശിച്ചപ്പോള്‍ അവന്‍ വായനയില്‍ മുഴുകിയിരിക്കുകയായിരുന്നു."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "You’re late!",
   "lines": [
    [
     "A",
     "നീ എന്താണ് ഇത്ര വൈകിയത്?",
     "nī entāṇ itra vaikiyat? — Why are you so late?"
    ],
    [
     "B",
     "ഞാൻ സ്റ്റേഷനിലെത്തിയപ്പോഴേക്കും തീവണ്ടി പുറപ്പെട്ടു കഴിഞ്ഞിരുന്നു.",
     "ñān sṟṟēṣanilettiyappōḻēkkuṁ tīvaṇṭi puṟappeṭṭu kaḻiññirunnu. — By the time I reached the station, the train had already left."
    ],
    [
     "A",
     "നീ വീട്ടിൽ നിന്ന് നേരത്തെ പുറപ്പെട്ടില്ലേ?",
     "nī vīṭṭil ninn nēratte puṟappeṭṭillē? — Didn’t you leave home early?"
    ],
    [
     "B",
     "പുറപ്പെട്ടു. എന്നാൽ ടിക്കറ്റ് എടുക്കാൻ ഞാൻ മറന്നിരുന്നു.",
     "puṟappeṭṭu. ennāl ṭikkaṟṟ eṭukkān ñān maṟannirunnu. — I did. But I had forgotten to take my ticket."
    ],
    [
     "A",
     "പിന്നെ എന്തു ചെയ്തു?",
     "pinne entu ceytu? — What did you do then?"
    ],
    [
     "B",
     "വീട്ടിലേക്ക് തിരിച്ചു പോയി. അമ്മ ടിക്കറ്റുമായി വാതിലിൽ നിൽക്കുകയായിരുന്നു!",
     "vīṭṭilēkk tiriccu pōyi. amma ṭikkaṟṟumāyi vātilil nilkkukayāyirunnu! — I went back home. Mother was standing at the door with the ticket!"
    ]
   ],
   "qs": [
    {
     "q": "What had happened when B reached the station?",
     "a": [
      "the train had left",
      "the train had already left"
     ]
    },
    {
     "q": "What had B forgotten?",
     "a": [
      "the ticket",
      "ticket"
     ]
    },
    {
     "q": "Who was standing at the door?",
     "a": [
      "mother",
      "B’s mother",
      "his mother"
     ]
    }
   ]
  },
  "text": {
   "title": "The man at the station",
   "kind": "Story",
   "paras": [
    [
     "ആകാശം ഇരുണ്ടിരുന്നു. ഞാൻ സ്റ്റേഷനിലെത്തിയപ്പോഴേക്കും തീവണ്ടി പുറപ്പെട്ടു കഴിഞ്ഞിരുന്നു.",
     "ākāśaṁ iruṇṭirunnu. ñān sṟṟēṣanilettiyappōḻēkkuṁ tīvaṇṭi puṟappeṭṭu kaḻiññirunnu. — The sky was dark. By the time I reached the station, the train had already left."
    ],
    [
     "അവിടെ ഒരു മനുഷ്യൻ മാത്രം ഉണ്ടായിരുന്നു. അയാൾ വായനയില്‍ മുഴുകിയിരിക്കുകയായിരുന്നു. അയാളെ മുമ്പെവിടെയോ കണ്ടതായി എനിക്ക് തോന്നി.",
     "aviṭe oru manuṣyan mātraṁ uṇṭāyirunnu. ayāḷ vāyanayil muḻukiyirikkukayāyirunnu. ayāḷe mumpeviṭeyō kaṇṭatāyi enikk tōnni. — There was only one man there. He was absorbed in reading. I felt that I had seen him somewhere before."
    ],
    [
     "പെട്ടെന്ന് അയാൾ എന്നെ നോക്കി ചിരിച്ചു. അപ്പോൾ ഞാൻ അവനെ തിരിച്ചറിഞ്ഞു. ഞങ്ങൾ ഒരേ സ്കൂളിൽ പഠിച്ചിരുന്നു. പത്തു വർഷം മുമ്പ് അവൻ ജപ്പാനിലേക്ക് പോയിരുന്നു.",
     "peṭṭenn ayāḷ enne nōkki ciriccu. appōḷ ñān avane tiriccaṟiññu. ñaṅṅaḷ orē skūḷil paṭhiccirunnu. pattu varṣaṁ mump avan jappānilēkk pōyirunnu. — Suddenly he looked at me and laughed. Then I recognised him. We had studied at the same school. Ten years earlier he had gone to Japan."
    ]
   ],
   "qs": [
    {
     "q": "What was the man doing?",
     "a": [
      "reading"
     ]
    },
    {
     "q": "How did the two know each other?",
     "a": [
      "from school",
      "they studied at the same school",
      "same school"
     ]
    },
    {
     "q": "Where had he gone ten years earlier?",
     "a": [
      "Japan",
      "to Japan"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal ഗ്രന്ഥശാല, informal ലൈബ്രറി: shifting register",
  "goal": "Move between written, formal Malayalam and everyday speech within one task.",
  "can": [
   "Match formal words to everyday ones: ചലച്ചിത്രം and സിനിമ",
   "Use the impersonal അറിയപ്പെടുന്നു and പറയപ്പെടുന്നു in formal prose",
   "Switch register when the listener changes"
  ],
  "words": [
   [
    "ഗൃഹങ്ങളില്‍",
    "in houses (formal)",
    "n",
    "gr̥haṅṅaḷil"
   ],
   [
    "പാദരക്ഷകള്‍",
    "footwear (formal)",
    "n",
    "pādarakṣakaḷ"
   ],
   [
    "അഴിക്കുക",
    "to take off, to untie",
    "v",
    "aḻikkuka"
   ],
   [
    "ചെരിപ്പുകള്‍",
    "sandals, shoes (everyday)",
    "n",
    "cerippukaḷ"
   ],
   [
    "ഗ്രന്ഥശാലയിൽ",
    "in the library (formal)",
    "n",
    "granthaśālayil"
   ],
   [
    "ലൈബ്രറിയിലേക്ക്",
    "to the library (everyday)",
    "n",
    "laibraṟiyilēkk"
   ],
   [
    "കലാലയത്തിലെ",
    "of the college (formal)",
    "n",
    "kalālayattile"
   ],
   [
    "കോളേജില്‍",
    "in college (everyday)",
    "n",
    "kōḷējil"
   ],
   [
    "ചലച്ചിത്രമാണ്",
    "is a film (formal)",
    "phrase",
    "calaccitramāṇ"
   ],
   [
    "സിനിമ",
    "film, cinema (everyday)",
    "n",
    "sinima"
   ],
   [
    "അറിയപ്പെടുന്നു",
    "is known (as)",
    "v",
    "aṟiyappeṭunnu"
   ],
   [
    "പറയപ്പെടുന്നു",
    "it is said",
    "v",
    "paṟayappeṭunnu"
   ],
   [
    "കോട്ട",
    "fort",
    "n",
    "kōṭṭa"
   ],
   [
    "നാണയങ്ങൾ",
    "coins",
    "n",
    "nāṇayaṅṅaḷ"
   ]
  ],
  "grammar": {
   "title": "Formal Sanskrit-based words and impersonal verbs",
   "summary": "ജാപനീസ് ഗൃഹങ്ങളില്‍ നിങ്ങളുടെ പാദരക്ഷകള്‍ അഴിക്കുക is a written instruction; in everyday talk a house is വീട് and shoes are ചെരിപ്പ്.",
   "body": [
    "Malayalam often has two words for one thing: a formal, Sanskrit-based one and an everyday one. Compare **പാദരക്ഷകള്‍** അഴിക്കുക in an instruction with a family sentence: എന്റെ സഹോദരി എല്ലാ ഞായറാഴ്ചയും അവളുടെ **ചെരിപ്പുകള്‍** കഴുകും.",
    "The everyday word may come from English: formal **ചലച്ചിത്രം**, **ഗ്രന്ഥശാല** and **കലാലയം** stand beside **സിനിമ**, **ലൈബ്രറി** and **കോളേജ്**. See അതൊരു ഹിന്ദി **ചലച്ചിത്രമാണ്** and ഞാൻ ഈ **സിനിമ** മുമ്പ് കണ്ടതായി ഓർക്കുന്നു.",
    "Formal prose can leave out who knows or says something, with verbs in **-പ്പെടുന്നു**: കണ്ണൂര്‍ കോട്ട എന്നും ഈ കോട്ട **അറിയപ്പെടുന്നു** (is also known as); … ഉള്ളതായി **പറയപ്പെടുന്നു** (it is said that …).",
    "Neither style is better. A guide speaking to an official group uses the first; the same guide talking with a friend afterwards uses the second, with നീ and short verbs."
   ],
   "ex": [
    [
     "ജാപനീസ് ഗൃഹങ്ങളില്‍ നിങ്ങളുടെ പാദരക്ഷകള്‍ അഴിക്കുക.",
     "jāpanīs gr̥haṅṅaḷil niṅṅaḷuṭe pādarakṣakaḷ aḻikkuka. — Remove your shoes in a Japanese house."
    ],
    [
     "എന്റെ സഹോദരി എല്ലാ ഞായറാഴ്ചയും അവളുടെ ചെരിപ്പുകള്‍ കഴുകും.",
     "enṟe sahōdari ellā ñāyaṟāḻcayuṁ avaḷuṭe cerippukaḷ kaḻukuṁ. — My sister washes her shoes every Sunday."
    ],
    [
     "അതൊരു ഹിന്ദി ചലച്ചിത്രമാണ്.",
     "atoru hindi calaccitramāṇ. — It's a Hindi movie."
    ],
    [
     "ഞാൻ ഈ സിനിമ മുമ്പ് കണ്ടതായി ഓർക്കുന്നു.",
     "ñān ī sinima mump kaṇṭatāyi ōrkkunnu. — I remember having seen this movie before."
    ],
    [
     "കണ്ണൂര്‍ കോട്ട എന്നും ഈ കോട്ട അറിയപ്പെടുന്നു.",
     "kaṇṇūr kōṭṭa ennuṁ ī kōṭṭa aṟiyappeṭunnu. — This fort is also known as Kannur Fort."
    ],
    [
     "അവന്റെ കൈയ്യിൽ വളരെയധികം പഴയ നാണയങ്ങൾ ഉള്ളതായി പറയപ്പെടുന്നു.",
     "avanṟe kaiyyil vaḷareyadhikaṁ paḻaya nāṇayaṅṅaḷ uḷḷatāyi paṟayappeṭunnu. — It is said that he has a lot of old coins."
    ]
   ],
   "drills": [
    [
     "Say in Malayalam: Remove your shoes in a Japanese house. (formal instruction)",
     [
      "ജാപനീസ് ഗൃഹങ്ങളില്‍ നിങ്ങളുടെ പാദരക്ഷകള്‍ അഴിക്കുക."
     ]
    ],
    [
     "Say in Malayalam: It's a Hindi movie. (use the formal word)",
     [
      "അതൊരു ഹിന്ദി ചലച്ചിത്രമാണ്."
     ]
    ],
    [
     "Say in Malayalam: This fort is also known as Kannur Fort. (formal; begin with the name)",
     [
      "കണ്ണൂര്‍ കോട്ട എന്നും ഈ കോട്ട അറിയപ്പെടുന്നു."
     ]
    ],
    [
     "Say in Malayalam: It is said that he has a lot of old coins. (formal)",
     [
      "അവന്റെ കൈയ്യിൽ വളരെയധികം പഴയ നാണയങ്ങൾ ഉള്ളതായി പറയപ്പെടുന്നു."
     ]
    ],
    [
     "Say in Malayalam: I remember having seen this movie before. (use the everyday word)",
     [
      "ഞാൻ ഈ സിനിമ മുമ്പ് കണ്ടതായി ഓർക്കുന്നു."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Say it, then write it",
   "lines": [
    [
     "A",
     "നീ ഏത് സിനിമയെ പറ്റിയാണ് എഴുതുന്നത്?",
     "nī ēt sinimaye paṟṟiyāṇ eḻutunnat? — Which film are you writing about?"
    ],
    [
     "B",
     "ഒരു പഴയ ഹിന്ദി സിനിമ.",
     "oru paḻaya hindi sinima. — An old Hindi film."
    ],
    [
     "A",
     "ലേഖനത്തിൽ \"സിനിമ\" എന്നാണോ എഴുതുന്നത്?",
     "lēkhanattil \"sinima\" ennāṇō eḻutunnat? — Are you writing “cinema” in the article?"
    ],
    [
     "B",
     "അല്ല. \"അതൊരു ഹിന്ദി ചലച്ചിത്രമാണ്\" എന്ന് എഴുതും.",
     "alla. \"atoru hindi calaccitramāṇ\" enn eḻutuṁ. — No. I’ll write “It is a Hindi motion picture”."
    ],
    [
     "A",
     "പുസ്തകങ്ങൾ എവിടെ നിന്ന് കിട്ടി?",
     "pustakaṅṅaḷ eviṭe ninn kiṭṭi? — Where did you get the books?"
    ],
    [
     "B",
     "കോളേജിലെ ലൈബ്രറിയിൽ നിന്ന്.",
     "kōḷējile laibraṟiyil ninn. — From the college library."
    ],
    [
     "A",
     "അപ്പോൾ \"കലാലയത്തിലെ ഗ്രന്ഥശാലയിൽ നിന്ന്\" എന്ന് എഴുതണം!",
     "appōḷ \"kalālayattile granthaśālayil ninn\" enn eḻutaṇaṁ! — Then you must write it in the formal words for “from the college library”!"
    ]
   ],
   "qs": [
    {
     "q": "What is B writing about?",
     "a": [
      "an old Hindi film",
      "a Hindi film",
      "a film"
     ]
    },
    {
     "q": "Will B use the everyday or the formal word for “film” in the article?",
     "a": [
      "the formal word",
      "formal",
      "the formal one"
     ]
    },
    {
     "q": "Where do the books come from?",
     "a": [
      "the college library",
      "college library"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing the notice at the entrance of a historic house. Ask all visitors, formally, to take off their shoes.",
    "criteria": [
     "Uses the formal word പാദരക്ഷകള്‍",
     "Uses the written instruction form -ഉക (അഴിക്കുക)"
    ],
    "model": [
     "ദയവായി നിങ്ങളുടെ പാദരക്ഷകള്‍ അഴിക്കുക.",
     "dayavāyi niṅṅaḷuṭe pādarakṣakaḷ aḻikkuka. — Please remove your footwear."
    ],
    "evidence": [
     "ജാപനീസ് ഗൃഹങ്ങളില്‍ നിങ്ങളുടെ പാദരക്ഷകള്‍ അഴിക്കുക.",
     "jāpanīs gr̥haṅṅaḷil niṅṅaḷuṭe pādarakṣakaḷ aḻikkuka. — Remove your shoes in a Japanese house."
    ]
   },
   {
    "prompt": "A close friend suggests a film for tonight. Tell her informally that you have seen it before and ask whether she has.",
    "criteria": [
     "Uses the everyday word സിനിമ",
     "Uses നീ and a short question"
    ],
    "model": [
     "ഞാൻ ഈ സിനിമ മുമ്പ് കണ്ടിട്ടുണ്ട്. നീ കണ്ടോ?",
     "ñān ī sinima mump kaṇṭiṭṭuṇṭ. nī kaṇṭō? — I have seen this film before. Have you seen it?"
    ],
    "evidence": [
     "ഞാൻ ഈ സിനിമ മുമ്പ് കണ്ടതായി ഓർക്കുന്നു.",
     "ñān ī sinima mump kaṇṭatāyi ōrkkunnu. — I remember having seen this movie before."
    ]
   },
   {
    "prompt": "You are guiding an official delegation at Kannur Fort. Tell the group what the fort is also called; then turn to your friend, the driver, and ask him whether he has seen it.",
    "criteria": [
     "Uses the impersonal അറിയപ്പെടുന്നു for the delegation",
     "Switches to നീ and everyday verbs with the friend",
     "Keeps the two styles apart"
    ],
    "model": [
     "കണ്ണൂര്‍ കോട്ട എന്നും ഈ കോട്ട അറിയപ്പെടുന്നു. ... നീ ഈ കോട്ട കണ്ടിട്ടുണ്ടോ?",
     "kaṇṇūr kōṭṭa ennuṁ ī kōṭṭa aṟiyappeṭunnu. ... nī ī kōṭṭa kaṇṭiṭṭuṇṭō? — This fort is also known as Kannur Fort. … Have you seen this fort?"
    ],
    "evidence": [
     "കണ്ണൂര്‍ കോട്ട എന്നും ഈ കോട്ട അറിയപ്പെടുന്നു.",
     "kaṇṇūr kōṭṭa ennuṁ ī kōṭṭa aṟiyappeṭunnu. — This fort is also known as Kannur Fort."
    ]
   }
  ]
 }
]);
