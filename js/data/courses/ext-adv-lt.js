import { advBlock } from './_adv.js';

// Lithuanian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LT = advBlock('lt', 29, [
 {
  "level": "A2",
  "title": "Kaip jis atrodo? Describing people",
  "goal": "Describe what a person looks like, ask about hair and eye colour, and say whom someone resembles.",
  "can": [
   "Say Tomas atrodo jaunas and Man ji atrodo labai graži with the adjective agreeing",
   "Describe features with turi ilgus plaukus, turiu mėlynas akis",
   "Ask Kokios spalvos …? and say Aš panaši į savo motiną"
  ],
  "words": [
   [
    "atrodo",
    "looks, seems",
    "v"
   ],
   [
    "aukštas",
    "tall",
    "adj"
   ],
   [
    "plaukai",
    "hair",
    "n"
   ],
   [
    "ilgus plaukus",
    "long hair (object form)",
    "phrase"
   ],
   [
    "akys",
    "eyes",
    "n"
   ],
   [
    "mėlynas",
    "blue",
    "adj"
   ],
   [
    "graži",
    "pretty, beautiful (feminine)",
    "adj"
   ],
   [
    "jaunas",
    "young",
    "adj"
   ],
   [
    "panaši į",
    "similar to, resembling (feminine)",
    "phrase"
   ],
   [
    "kokios spalvos",
    "what colour",
    "phrase"
   ],
   [
    "toks pat",
    "just as, the same",
    "phrase"
   ],
   [
    "juokiasi",
    "laughs",
    "v"
   ],
   [
    "draugė",
    "friend (female)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing appearance: atrodo, turi, panašus į",
   "summary": "Use atrodo with an adjective to say how someone looks: Tomas atrodo jaunas (Tom looks young).",
   "body": [
    "To say how someone looks, use **atrodo** (looks, seems) followed by an adjective in the ordinary dictionary form: **Tomas atrodo jaunas.** (Tom looks young.) The adjective agrees with the person: a man is **jaunas**, while a woman is described with a feminine form, as in **Man ji atrodo labai graži.** (I find her very pretty.) With two people the adjective is plural: **Tomas ir Merė atrodo laimingi.**",
    "For features such as hair and eyes, use **turi / turiu** (has / have) with the object form, exactly as you learned with turėti at A1: **Ji turi ilgus plaukus.** (She has long hair.) **Aš turiu mėlynas akis.** (I have blue eyes.) Notice that the adjective changes with the noun: **ilgus plaukus**, **mėlynas akis**.",
    "To ask about colour, say **Kokios spalvos …?** (literally ‘of what colour’): **Kokios spalvos yra tavo plaukai?** (What colour is your hair?) To ask what something looks like in general, put **atrodo** after kaip: **Kaip atrodo tavo automobilis?** (What does your car look like?)",
    "To say whom someone resembles, use **panašus / panaši į** + the object form: **Aš panaši į savo motiną.** (I resemble my mother; a woman speaking.) To say ‘as tall as’, use **toks pat … kaip**: **Tu toks pat aukštas kaip ir aš.** (You are as tall as I am.)"
   ],
   "ex": [
    [
     "Tomas atrodo jaunas.",
     "Tom looks young."
    ],
    [
     "Man ji atrodo labai graži.",
     "I find her very pretty."
    ],
    [
     "Ji turi ilgus plaukus.",
     "She has long hair."
    ],
    [
     "Aš turiu mėlynas akis.",
     "I have blue eyes."
    ],
    [
     "Aš panaši į savo motiną.",
     "I resemble my mother."
    ],
    [
     "Tu toks pat aukštas kaip ir aš.",
     "You are as tall as I am."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: Tom looks young.",
     [
      "Tomas atrodo jaunas."
     ]
    ],
    [
     "Say in Lithuanian: She has long hair.",
     [
      "Ji turi ilgus plaukus."
     ]
    ],
    [
     "Say in Lithuanian: I have blue eyes.",
     [
      "Aš turiu mėlynas akis.",
      "Turiu mėlynas akis."
     ]
    ],
    [
     "Ask in Lithuanian: Is he tall?",
     [
      "Ar jis aukštas?"
     ]
    ],
    [
     "Ask a friend in Lithuanian: What does your car look like?",
     [
      "Kaip atrodo tavo automobilis?"
     ]
    ],
    [
     "Say in Lithuanian (a woman speaking): I resemble my mother.",
     [
      "Aš panaši į savo motiną."
     ]
    ]
   ],
   "mistake": [
    "Tomas atrodo jauna.",
    "Tomas atrodo jaunas.",
    "The adjective after atrodo agrees with the person described: Tomas is a man, so jaunas."
   ]
  },
  "dialogue": {
   "title": "Kaip jis atrodo?",
   "lines": [
    [
     "A",
     "Kur tavo brolis?",
     "Where is your brother?"
    ],
    [
     "B",
     "Šiuo metu jo čia nėra.",
     "He's not here right now."
    ],
    [
     "A",
     "Kaip jis atrodo? Ar jis aukštas?",
     "What does he look like? Is he tall?"
    ],
    [
     "B",
     "Taip, jis toks pat aukštas kaip ir aš.",
     "Yes, he is as tall as I am."
    ],
    [
     "A",
     "Kokios spalvos jo plaukai?",
     "What colour is his hair?"
    ],
    [
     "B",
     "Jis turi ilgus plaukus ir mėlynas akis.",
     "He has long hair and blue eyes."
    ],
    [
     "A",
     "Ar jis panašus į tave?",
     "Does he look like you?"
    ],
    [
     "B",
     "Ne. Aš panaši į savo motiną.",
     "No. I resemble my mother."
    ]
   ],
   "qs": [
    {
     "q": "What colour are the brother's eyes?",
     "a": [
      "Blue",
      "They are blue"
     ]
    },
    {
     "q": "Whom does B resemble?",
     "a": [
      "Her mother",
      "Her mother."
     ]
    }
   ]
  },
  "text": {
   "title": "Laiškas iš Bostono",
   "kind": "Letter",
   "paras": [
    [
     "Aš gyvenu Bostone ir turiu čia keletą draugų. Gyvenimas yra gražus.",
     "I live in Boston and I have several friends here. Life is beautiful."
    ],
    [
     "Mano draugė Merė turi ilgus plaukus ir mėlynas akis. Man ji atrodo labai graži. Ji yra geriausia savo klasėje.",
     "My friend Mary has long hair and blue eyes. I find her very pretty. She is the best in her class."
    ],
    [
     "Jos brolis Tomas toks pat aukštas kaip ir aš. Tomas atrodo jaunas, bet jis yra mokytojas. Jis visada juokiasi.",
     "Her brother Tom is as tall as I am. Tom looks young, but he is a teacher. He is always laughing."
    ]
   ],
   "qs": [
    {
     "q": "Where does the writer live?",
     "a": [
      "In Boston",
      "Boston"
     ]
    },
    {
     "q": "What colour are Mary's eyes?",
     "a": [
      "Blue"
     ]
    },
    {
     "q": "What is Tom's job?",
     "a": [
      "He is a teacher",
      "Teacher"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend describing two people in your family: how tall they are, their hair and eyes, how they look, and whom they resemble.",
   "sub": "A good answer uses atrodo with an agreeing adjective, turi + object form for hair and eyes, and panašus / panaši į for resemblance.",
   "use": [
    "atrodo",
    "ilgus plaukus"
   ],
   "model": [
    "Mano sesuo gyvena Paryžiuje. Ji turi ilgus plaukus ir mėlynas akis. Man ji atrodo labai graži. Aš panaši į savo motiną. Mano brolis toks pat aukštas kaip ir aš, ir jis visada juokiasi.",
    "The model combines atrodo, turi + object form and panaši į in a short, natural description."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Turi, reikia, negalima: obligation and permission",
  "goal": "Say what someone must, should, need not and may not do, and give advice.",
  "can": [
   "Use turi / privalai + infinitive for must, and neprivalote for ‘don't have to’",
   "Give advice with turėčiau, turėtum, turėtų",
   "Say what is needed with man reikia and what is allowed with galima / negalima"
  ],
  "words": [
   [
    "privalai",
    "you must, you have to",
    "v"
   ],
   [
    "neprivalote",
    "you don't have to (polite or plural)",
    "v"
   ],
   [
    "turėčiau",
    "I should",
    "v"
   ],
   [
    "turėtum",
    "you should",
    "v"
   ],
   [
    "turėtų",
    "should (he, she, they)",
    "v"
   ],
   [
    "reikia",
    "is needed, has to",
    "v"
   ],
   [
    "nereikėjo",
    "did not need",
    "v"
   ],
   [
    "galima",
    "allowed, possible",
    "adv"
   ],
   [
    "negalima",
    "not allowed",
    "adv"
   ],
   [
    "rūkyti",
    "to smoke",
    "v"
   ],
   [
    "pavėluoti",
    "to be late",
    "v"
   ],
   [
    "skubėti",
    "to hurry",
    "v"
   ],
   [
    "prasideda",
    "starts, begins",
    "v"
   ]
  ],
  "grammar": {
   "title": "Must, should, need and may",
   "summary": "Use turi + infinitive for obligation: Tu turi eiti (You must go).",
   "body": [
    "The everyday way to say ‘must’ or ‘have to’ is **turėti** (the verb you know for ‘have’) followed by an infinitive: **Tu turi eiti.** (You must go.) **Aš turiu mokytis.** (I must study.) A stronger, more formal verb is **privalėti**: **Tu privalai eiti į ligoninę.** (You have to go to the hospital.)",
    "Be careful with the negative. **Neprivalote** means there is no obligation, not that something is forbidden: **Jūs neprivalote man padėti.** (You don't have to help me.) To forbid something, use **negalima** instead (see below).",
    "For advice, use the conditional of turėti, built with the -čiau pattern you met with eičiau and būčiau: **Aš turėčiau eiti.** (I should go.) **Tu turėtum miegoti.** (You should sleep.) **Vyrai turėtų dirbti.** (Men should work.)",
    "To say what someone needs to do, put the person in the dative and use **reikia** + infinitive: **Man reikia eiti.** (I have to go.) In the past it becomes **reikėjo**, and with ne- it means ‘did not need to’: **Mums nereikėjo skubėti.** (We didn't need to hurry.)",
    "Permission and prohibition use **galima / negalima** + infinitive, with the person in the dative if you name one: **Ar čia galima rūkyti?** (Is smoking allowed here?) **Tau negalima iš čia išeiti.** (You are not allowed to leave here.) **Koncertas prasideda septintą. Mums negalima pavėluoti.** (The concert starts at seven. We must not be late.)"
   ],
   "ex": [
    [
     "Tu privalai eiti į ligoninę.",
     "You have to go to the hospital."
    ],
    [
     "Jūs neprivalote man padėti.",
     "You don't have to help me."
    ],
    [
     "Tu turėtum miegoti.",
     "You should sleep."
    ],
    [
     "Mums nereikėjo skubėti.",
     "We didn't need to hurry."
    ],
    [
     "Ar čia galima rūkyti?",
     "Is smoking allowed here?"
    ],
    [
     "Šiame kambaryje negalima rūkyti.",
     "Smoking is not allowed in this room."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: I must study.",
     [
      "Aš turiu mokytis.",
      "Turiu mokytis."
     ]
    ],
    [
     "Say in Lithuanian, using jūs: You don't have to help me.",
     [
      "Jūs neprivalote man padėti."
     ]
    ],
    [
     "Advise a friend in Lithuanian: You should sleep.",
     [
      "Tu turėtum miegoti.",
      "Turėtum miegoti."
     ]
    ],
    [
     "Ask in Lithuanian: Is smoking allowed here?",
     [
      "Ar čia galima rūkyti?"
     ]
    ],
    [
     "Say in Lithuanian: We didn't need to hurry.",
     [
      "Mums nereikėjo skubėti."
     ]
    ],
    [
     "Tell a friend in Lithuanian, with negalima: You are not allowed to leave here.",
     [
      "Tau negalima iš čia išeiti."
     ]
    ]
   ],
   "mistake": [
    "Man turiu eiti.",
    "Man reikia eiti.",
    "reikia takes the person in the dative (man); turiu takes the subject aš: Aš turiu eiti."
   ]
  },
  "dialogue": {
   "title": "Tu turėtum miegoti",
   "lines": [
    [
     "A",
     "Kas atsitiko?",
     "What happened?"
    ],
    [
     "B",
     "Man skauda galvą. Dabar aš esu tikrai pavargęs.",
     "I have a headache. Now I'm really tired."
    ],
    [
     "A",
     "Tu turėtum miegoti.",
     "You should sleep."
    ],
    [
     "B",
     "Negaliu. Aš turiu mokytis.",
     "I can't. I must study."
    ],
    [
     "A",
     "Jei esi pavargęs, eik miegoti.",
     "If you are tired, go to bed."
    ],
    [
     "B",
     "Bet koncertas prasideda septintą. Mums negalima pavėluoti.",
     "But the concert starts at seven. We must not be late."
    ],
    [
     "A",
     "Tu neprivalai eiti.",
     "You don't have to go."
    ],
    [
     "B",
     "Gerai. Aš turėčiau eiti miegoti.",
     "All right. I should go to bed."
    ]
   ],
   "qs": [
    {
     "q": "What does A advise B to do?",
     "a": [
      "Sleep",
      "To sleep",
      "Go to bed"
     ]
    },
    {
     "q": "When does the concert start?",
     "a": [
      "At seven",
      "At 7"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Jis sakė, kad …: reporting what people said and asked",
  "goal": "Report statements and questions with sakė, kad … and paklausė, ar / kodėl ….",
  "can": [
   "Report statements with sako / sakė / pasakė, kad …",
   "Report questions with paklausė, ar … and paklausė, kodėl …",
   "Put the person asked in the genitive: manęs paklausė, paklausė Merės"
  ],
  "words": [
   [
    "sakė",
    "said",
    "v"
   ],
   [
    "sako",
    "says",
    "v"
   ],
   [
    "pasakė",
    "said, told",
    "v"
   ],
   [
    "paklausė",
    "asked (a question)",
    "v"
   ],
   [
    "manęs paklausė",
    "asked me",
    "phrase"
   ],
   [
    "neatsakė",
    "did not answer",
    "v"
   ],
   [
    "girdėjau",
    "I heard",
    "v"
   ],
   [
    "pasiteiraukim",
    "let's ask, let's find out",
    "v"
   ],
   [
    "prancūziškai",
    "(in) French",
    "adv"
   ],
   [
    "laisvas",
    "free",
    "adj"
   ],
   [
    "kitą sekmadienį",
    "next Sunday",
    "phrase"
   ],
   [
    "verkė",
    "was crying",
    "v"
   ],
   [
    "sunkiai",
    "hard (with effort)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reported statements and questions",
   "summary": "Report a statement with kad: Tomas sakė, kad tu kalbi prancūziškai (Tom said you speak French).",
   "body": [
    "To report a statement, use a verb of saying and **kad** (that), with a comma before kad: **Tomas sakė, kad tu kalbi prancūziškai.** (Tom said you speak French.) **Mama sako, kad aš kalbu per tyliai.** (Mum says that I speak too quietly.)",
    "Lithuanian keeps the tense the speaker originally used, where English often shifts it back: **Daktaras apžiūrėjo vaiką ir pasakė kad ji yra sveika.** is translated ‘said she was healthy’, but the Lithuanian keeps the present **yra**.",
    "To report a yes/no question, use **ar** (whether, if), again keeping the original tense: **Ji manęs paklausė, ar aš būsiu laisvas kitą sekmadienį.** (She asked me if I would be free next Sunday; literally ‘will be’.) To report a question with a question word, keep the word: **Ji paklausė jo, kodėl jis verkė, bet jis neatsakė.**",
    "With **paklausti** (to ask) the person asked stands in the genitive: **manęs**, **mūsų**, **jo**, **Merės**. Compare **Klara manęs paklausė, kodėl aš taip sunkiai dirbu.** and **Jie mūsų paklausė, ar mes žinome, kada prasidėjo filmas.**"
   ],
   "ex": [
    [
     "Tomas sakė, kad tu kalbi prancūziškai.",
     "Tom said you speak French."
    ],
    [
     "Mama sako, kad aš kalbu per tyliai.",
     "Mum says that I speak too quietly."
    ],
    [
     "Ji manęs paklausė, ar aš būsiu laisvas kitą sekmadienį.",
     "She asked me if I would be free next Sunday."
    ],
    [
     "Ji paklausė jo, kodėl jis verkė, bet jis neatsakė.",
     "She asked him why he was crying, but he didn't answer."
    ],
    [
     "Aš girdėjau, kad jo tėvas yra kitoje šalyje.",
     "I hear that his father is in another country."
    ]
   ],
   "drills": [
    [
     "Report in Lithuanian: Tom said you speak French.",
     [
      "Tomas sakė, kad tu kalbi prancūziškai."
     ]
    ],
    [
     "Ask in Lithuanian, using jums: Who told you this?",
     [
      "Kas jums tai pasakė?"
     ]
    ],
    [
     "Report in Lithuanian (I = a man): She asked me if I would be free next Sunday.",
     [
      "Ji manęs paklausė, ar aš būsiu laisvas kitą sekmadienį."
     ]
    ],
    [
     "Report in Lithuanian: Clara asked me why I work so hard.",
     [
      "Klara manęs paklausė, kodėl aš taip sunkiai dirbu."
     ]
    ],
    [
     "Say in Lithuanian: Let's ask if it's true.",
     [
      "Pasiteiraukim, ar tai tiesa."
     ]
    ],
    [
     "Say in Lithuanian: I hear that his father is in another country.",
     [
      "Aš girdėjau, kad jo tėvas yra kitoje šalyje."
     ]
    ]
   ],
   "mistake": [
    "Ji paklausė mane, ar aš būsiu laisvas.",
    "Ji manęs paklausė, ar aš būsiu laisvas.",
    "paklausti takes the person asked in the genitive (manęs), not the accusative (mane)."
   ]
  },
  "dialogue": {
   "title": "Ką Tomas pasakė?",
   "lines": [
    [
     "A",
     "Ką Tomas pasakė?",
     "What did Tom say?"
    ],
    [
     "B",
     "Jis sakė, kad tu kalbi prancūziškai.",
     "He said that you speak French."
    ],
    [
     "A",
     "Tai tiesiog netiesa.",
     "It's just not true."
    ],
    [
     "B",
     "Jis taip pat manęs paklausė, ar tu būsi laisvas kitą sekmadienį.",
     "He also asked me if you would be free next Sunday."
    ],
    [
     "A",
     "Ar jis pasakė, kodėl?",
     "Did he say why?"
    ],
    [
     "B",
     "Ne. Aš jo paklausiau, bet jis neatsakė.",
     "No. I asked him, but he didn't answer."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say about A?",
     "a": [
      "That A speaks French",
      "A speaks French"
     ]
    },
    {
     "q": "Did Tom explain why he asked?",
     "a": [
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ar kada nors …? Experiences and results",
  "goal": "Talk about experiences and recent results with jau, ką tik, kada nors, pirmą kartą and nesu buvęs.",
  "can": [
   "Say what has just happened with ką tik and what has not happened yet with dar ne-",
   "Ask Ar kada nors …? and say du kartus, pirmą kartą",
   "Say Aš niekada nesu buvęs … for ‘I have never been …’"
  ],
  "words": [
   [
    "ką tik",
    "just (a moment ago)",
    "adv"
   ],
   [
    "kada nors",
    "ever, some day",
    "adv"
   ],
   [
    "pirmą kartą",
    "for the first time",
    "phrase"
   ],
   [
    "du kartus",
    "twice, two times",
    "phrase"
   ],
   [
    "pirmas kartas",
    "the first time",
    "phrase"
   ],
   [
    "nesu buvęs",
    "I have not been (man speaking)",
    "phrase"
   ],
   [
    "niekada",
    "never",
    "adv"
   ],
   [
    "užsienyje",
    "abroad",
    "adv"
   ],
   [
    "pavalgiau",
    "I ate, I have eaten",
    "v"
   ],
   [
    "nevalgiau",
    "I did not eat, I haven't eaten",
    "v"
   ],
   [
    "alkanas",
    "hungry (masculine)",
    "adj"
   ],
   [
    "apsilankiau",
    "I visited",
    "v"
   ],
   [
    "matėte",
    "you saw, you have seen (polite)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: ką tik, kada nors, nesu buvęs",
   "summary": "Lithuanian uses the past tense for English ‘have done’: Aš jau tai padariau (I have already done it).",
   "body": [
    "Where English uses ‘have done’ for a result, Lithuanian normally uses the ordinary past tense, often with **jau** (already): **Aš jau tai padariau.** (I have already done it.) **Ji jau išėjo į mokyklą.** (She has already gone to school.) For ‘not yet’, combine **dar** with a negative verb: **Dar nevalgiau.** (I haven't eaten yet.)",
    "**Ką tik** (also **tik ką**) means ‘just’: **Jis ką tik grįžo namo.** (He has come home just now.) **Aš ką tik pavalgiau, taigi nesu alkanas.** (I've just eaten so I'm not hungry.)",
    "To ask about experience, use **kada nors** (ever): **Ar kada nors matėte Tokijo bokštą?** (Have you ever seen Tokyo Tower?) Count occasions with **kartą / kartus**: **Aš du kartus buvau Paryžiuje.** **Aš apsilankiau Romoje pirmą kartą savo gyvenime.**",
    "For ‘I have never been’, Lithuanian can use the present of būti with a past participle, **esu buvęs**, negated as **nesu buvęs**: **Aš niekada nesu buvęs Turkijoje.** (I have never been to Turkey.) The plain past works too: **Mano tėvas niekada nebuvo užsienyje.** Note that **niekada** goes with a negative verb (ne-)."
   ],
   "ex": [
    [
     "Aš jau tai padariau.",
     "I have already done it."
    ],
    [
     "Jis ką tik grįžo namo.",
     "He has come home just now."
    ],
    [
     "Aš ką tik pavalgiau, taigi nesu alkanas.",
     "I've just eaten so I'm not hungry."
    ],
    [
     "Ar kada nors matėte Tokijo bokštą?",
     "Have you ever seen Tokyo Tower?"
    ],
    [
     "Aš niekada nesu buvęs Turkijoje.",
     "I have never been to Turkey."
    ],
    [
     "Mano tėvas niekada nebuvo užsienyje.",
     "My father has never been abroad."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: I have already done it.",
     [
      "Aš jau tai padariau.",
      "Jau tai padariau."
     ]
    ],
    [
     "Say in Lithuanian: He has come home just now.",
     [
      "Jis ką tik grįžo namo."
     ]
    ],
    [
     "Say in Lithuanian: I haven't eaten yet.",
     [
      "Dar nevalgiau.",
      "Aš dar nevalgiau."
     ]
    ],
    [
     "Say in Lithuanian: I've been to Paris two times.",
     [
      "Aš du kartus buvau Paryžiuje."
     ]
    ],
    [
     "Say in Lithuanian (a man speaking), using nesu: I have never been to Turkey.",
     [
      "Aš niekada nesu buvęs Turkijoje."
     ]
    ],
    [
     "Ask in Lithuanian, politely: Have you ever seen Tokyo Tower?",
     [
      "Ar kada nors matėte Tokijo bokštą?"
     ]
    ]
   ],
   "mistake": [
    "Aš niekada esu buvęs Turkijoje.",
    "Aš niekada nesu buvęs Turkijoje.",
    "niekada needs a negative verb: nesu, nebuvo."
   ]
  },
  "dialogue": {
   "title": "Ar kada nors čia buvai?",
   "lines": [
    [
     "A",
     "Ar kada nors čia buvai?",
     "Have you ever been here before?"
    ],
    [
     "B",
     "Ne, dabar pirmas kartas.",
     "No, it's my first time here."
    ],
    [
     "A",
     "O Romoje?",
     "And in Rome?"
    ],
    [
     "B",
     "Taip, aš du kartus buvau Romoje. Bet aš niekada nesu buvęs Turkijoje.",
     "Yes, I've been to Rome two times. But I have never been to Turkey."
    ],
    [
     "A",
     "Ar tu alkanas?",
     "Are you hungry?"
    ],
    [
     "B",
     "Ne, aš ką tik pavalgiau, taigi nesu alkanas.",
     "No, I've just eaten so I'm not hungry."
    ],
    [
     "A",
     "Gerai. Mes turime laiko.",
     "Good. We have time."
    ]
   ],
   "qs": [
    {
     "q": "How many times has B been to Rome?",
     "a": [
      "Two times",
      "Twice",
      "2"
     ]
    },
    {
     "q": "Why isn't B hungry?",
     "a": [
      "He has just eaten",
      "He just ate"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 80–100 words about your travel experiences: places you have been, how many times, a place you visited for the first time, a place you have never been, and something you would like to see one day.",
   "sub": "A good answer uses du kartus or pirmą kartą, at least one niekada + negative verb, and kada nors for a wish or a question.",
   "use": [
    "kada nors",
    "pirmą kartą",
    "nesu buvęs"
   ],
   "model": [
    "Aš labai mėgstu keliauti. Du kartus buvau Paryžiuje: pirmą kartą su tėvais, o antrą kartą su draugais. Praėjusią vasarą apsilankiau Romoje. Ten buvau pirmą kartą gyvenime, ir miestas man labai patiko, nes jame daug senovinių pastatų. Kiekvieną dieną daug vaikščiojau, o vakarais valgiau mažuose restoranuose. Tačiau aš niekada nesu buvęs Turkijoje, nors seniai noriu ten nuvažiuoti. Mano tėvas Turkijoje jau buvo ir sako, kad žmonės ten labai malonūs. Viena mano svajonių – kada nors pamatyti Šiaurės pašvaistę. Gal kitą žiemą pagaliau turėsiu laiko ir pinigų tokiai kelionei. O ar tu kada nors ją matei?",
    "The model counts visits, marks a first time, uses niekada with a negative verb, and ends with a wish and a question using kada nors."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kai …, tada …: telling a story in order",
  "goal": "Narrate past events in order using kai, prieš, tada and pagaliau.",
  "can": [
   "Join events with kai … (when) and use the future after kai for future time",
   "Say prieš šeštą (before six) and link steps with tada and pagaliau",
   "Tell a short story in the past tense"
  ],
  "words": [
   [
    "kai",
    "when",
    "conj"
   ],
   [
    "prieš šeštą",
    "before six",
    "phrase"
   ],
   [
    "tada",
    "then",
    "adv"
   ],
   [
    "pagaliau",
    "finally, at last",
    "adv"
   ],
   [
    "atvykome",
    "we arrived",
    "v"
   ],
   [
    "vakar vakare",
    "yesterday evening",
    "phrase"
   ],
   [
    "atidariau",
    "I opened",
    "v"
   ],
   [
    "dėžę",
    "box (object form)",
    "n"
   ],
   [
    "tuščia",
    "empty (feminine)",
    "adj"
   ],
   [
    "nusprendė",
    "decided",
    "v"
   ],
   [
    "grįš",
    "will come back",
    "v"
   ],
   [
    "nuotrauką",
    "photo (object form)",
    "n"
   ],
   [
    "prisimenu",
    "I remember",
    "v"
   ],
   [
    "policijai",
    "(to) the police",
    "n"
   ]
  ],
  "grammar": {
   "title": "Ordering events: kai, prieš, tada, pagaliau",
   "summary": "Use kai for ‘when’: Kai ji grįš, manęs jau čia nebus (I will be gone by the time she comes back).",
   "body": [
    "**Kai** introduces a ‘when’ clause; it often comes first, followed by a comma: **Kai aš žiūriu į šitą nuotrauką, aš prisimenu savo šeimą.** (When I look at this photo I remember my family.) In a story it takes the past: **Kai atvyko pareigūnas, apartamentuose įvyko sprogimas.**",
    "When the time is in the future, Lithuanian uses the future tense after **kai**, where English uses the present: **Kai ji grįš, manęs jau čia nebus.** (I will be gone by the time she comes back; grįš is ‘will come back’.)",
    "**Prieš** + the object form means ‘before’ a time: **Grįžk namo prieš šeštą.** (Come home before six.) Give the time of an event with the object form too: **Mes čia atvykome šeštą vakar vakare.** (We arrived here at six yesterday evening.)",
    "Link steps with **tada** (then) and **pagaliau** (finally), and contrast with **bet**: **Aš atidariau dėžę, bet ji buvo tuščia.** (I opened the box, but it was empty.) **Jis pagaliau nusprendė pabandyti.** (He finally decided to try.)"
   ],
   "ex": [
    [
     "Kai aš žiūriu į šitą nuotrauką, aš prisimenu savo šeimą.",
     "When I look at this photo I remember my family."
    ],
    [
     "Kai ji grįš, manęs jau čia nebus.",
     "I will be gone by the time she comes back."
    ],
    [
     "Grįžk namo prieš šeštą.",
     "Come home before six."
    ],
    [
     "Aš atidariau dėžę, bet ji buvo tuščia.",
     "I opened the box, but it was empty."
    ],
    [
     "Jis pagaliau nusprendė pabandyti.",
     "He finally decided to try."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian: Come home before six.",
     [
      "Grįžk namo prieš šeštą."
     ]
    ],
    [
     "Say in Lithuanian: I opened the box, but it was empty.",
     [
      "Aš atidariau dėžę, bet ji buvo tuščia.",
      "Atidariau dėžę, bet ji buvo tuščia."
     ]
    ],
    [
     "Say in Lithuanian, starting with Kai: I will be gone by the time she comes back.",
     [
      "Kai ji grįš, manęs jau čia nebus."
     ]
    ],
    [
     "Say in Lithuanian: He finally decided to try.",
     [
      "Jis pagaliau nusprendė pabandyti."
     ]
    ],
    [
     "Say in Lithuanian: We arrived here at six yesterday evening.",
     [
      "Mes čia atvykome šeštą vakar vakare."
     ]
    ],
    [
     "Say in Lithuanian: When I look at this photo, I remember my family.",
     [
      "Kai aš žiūriu į šitą nuotrauką, aš prisimenu savo šeimą."
     ]
    ]
   ],
   "mistake": [
    "Kai ji grįžta, manęs jau čia nebus.",
    "Kai ji grįš, manęs jau čia nebus.",
    "For a future event the kai clause takes the future tense (grįš), unlike English ‘comes back’."
   ]
  },
  "dialogue": {
   "title": "Kas atsitiko vakar?",
   "lines": [
    [
     "A",
     "Kas atsitiko vakar?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Mes čia atvykome šeštą vakar vakare.",
     "We arrived here at six yesterday evening."
    ],
    [
     "A",
     "O tada?",
     "And then?"
    ],
    [
     "B",
     "Aš atidariau dėžę, bet ji buvo tuščia.",
     "I opened the box, but it was empty."
    ],
    [
     "A",
     "Ką tu tada padarei?",
     "What did you do then?"
    ],
    [
     "B",
     "Mes paskambinome policijai.",
     "We called the police."
    ],
    [
     "A",
     "Ir kas atsitiko?",
     "And what happened?"
    ],
    [
     "B",
     "Policija atvyko, bet niekas nieko nežinojo.",
     "The police came, but nobody knew anything."
    ]
   ],
   "qs": [
    {
     "q": "When did they arrive?",
     "a": [
      "At six yesterday evening",
      "At six"
     ]
    },
    {
     "q": "What was in the box?",
     "a": [
      "Nothing",
      "It was empty"
     ]
    }
   ]
  },
  "text": {
   "title": "Tuščia dėžė",
   "kind": "Story",
   "paras": [
    [
     "Mes čia atvykome šeštą vakar vakare. Stotis yra miesto centre. Buvau labai pavargęs.",
     "We arrived here at six yesterday evening. The station is in the center of the city. I was very tired."
    ],
    [
     "Namie aš atidariau dėžę, bet ji buvo tuščia. Tomas pavogė mano pinigus!",
     "At home I opened the box, but it was empty. Tom stole my money!"
    ],
    [
     "Mes paskambinome policijai. Kai atvyko policija, Tomo jau nebuvo.",
     "We called the police. When the police arrived, Tom was already gone."
    ]
   ],
   "qs": [
    {
     "q": "When did they arrive?",
     "a": [
      "At six yesterday evening",
      "At six"
     ]
    },
    {
     "q": "Who took the money?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Was Tom there when the police came?",
     "a": [
      "No",
      "No, he was gone"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Paprašyk jos …: reporting requests, advice and permission",
  "goal": "Report requests, advice, orders and permission with paprašė, patarė, įsakė, leido and privertė.",
  "can": [
   "Report requests with paprašė + genitive + infinitive: Tomas paprašė Merės nusiraminti",
   "Report advice and orders with patarė / įsakė + dative: Daktaras jam patarė mesti rūkyti",
   "Talk about permission and force with leisti + dative and priversti + accusative"
  ],
  "words": [
   [
    "paprašė",
    "asked (someone to do something)",
    "v"
   ],
   [
    "paprašyk",
    "ask (imperative)",
    "v"
   ],
   [
    "patarė",
    "advised",
    "v"
   ],
   [
    "įsakė",
    "ordered, told",
    "v"
   ],
   [
    "leisk",
    "let, allow (imperative)",
    "v"
   ],
   [
    "leiskite",
    "let, allow (polite imperative)",
    "v"
   ],
   [
    "neleidžia",
    "does not allow",
    "v"
   ],
   [
    "neleido",
    "did not allow",
    "v"
   ],
   [
    "privertė",
    "made, forced",
    "v"
   ],
   [
    "mesti rūkyti",
    "to give up smoking",
    "phrase"
   ],
   [
    "nusiraminti",
    "to calm down",
    "v"
   ],
   [
    "daktaras",
    "doctor",
    "n"
   ],
   [
    "pagalbos",
    "help (genitive)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reported requests, advice and permission",
   "summary": "Report advice with patarė + dative + infinitive: Daktaras jam patarė mesti rūkyti (The doctor advised him to give up smoking).",
   "body": [
    "To report a request, use **paprašyti** with the person in the genitive and the action as an infinitive: **Tomas paprašė Merės nusiraminti.** (Tom asked Mary to calm down.) **Jis manęs paprašė palaukti ten kol jis grįš.** The imperative works the same way: **Paprašyk jos duoti mums pinigų.** (Ask her to give us some money.)",
    "Advice and orders take the person in the dative: **Daktaras jam patarė mesti rūkyti.** (The doctor advised him to give up smoking.) **Policininkas įsakė man sustabdyti automobilį.** (A police officer told me to stop the car.)",
    "Permission uses **leisti** + dative + infinitive: **Tėvas neleidžia man vairuoti.** (Father doesn't allow me to drive.) After the negative verb the object of the infinitive is in the genitive, as you learned at A2: **Ji man neleido perskaityti laiško.** In the imperative: **Leiskite man su ja pasikalbėti.** (Let me speak to her.)",
    "To say someone made or talked someone into doing something, use **priversti** or **įkalbinti** with the person in the accusative: **Velnias privertė mane tą padaryti.** (The Devil made me do it.) **Aš pagaliau ją įkalbinau paskolinti man tą knygą.**"
   ],
   "ex": [
    [
     "Tomas paprašė Merės nusiraminti.",
     "Tom asked Mary to quiet down."
    ],
    [
     "Daktaras jam patarė mesti rūkyti.",
     "The doctor advised him to give up smoking."
    ],
    [
     "Policininkas įsakė man sustabdyti automobilį.",
     "A police officer told me to stop the car."
    ],
    [
     "Tėvas neleidžia man vairuoti.",
     "Father doesn't allow me to drive."
    ],
    [
     "Velnias privertė mane tą padaryti.",
     "The Devil made me do it."
    ],
    [
     "Paprašyk jos duoti mums pinigų.",
     "Ask her to give us some money."
    ]
   ],
   "drills": [
    [
     "Report in Lithuanian, starting with Daktaras: The doctor advised him to give up smoking.",
     [
      "Daktaras jam patarė mesti rūkyti."
     ]
    ],
    [
     "Report in Lithuanian: Tom asked Mary to calm down.",
     [
      "Tomas paprašė Merės nusiraminti."
     ]
    ],
    [
     "Say in Lithuanian: Father doesn't allow me to drive.",
     [
      "Tėvas neleidžia man vairuoti."
     ]
    ],
    [
     "Say in Lithuanian: The Devil made me do it.",
     [
      "Velnias privertė mane tą padaryti."
     ]
    ],
    [
     "Say in Lithuanian, politely: Let me speak to her.",
     [
      "Leiskite man su ja pasikalbėti."
     ]
    ],
    [
     "Say in Lithuanian: She wouldn't allow me to read the letter.",
     [
      "Ji man neleido perskaityti laiško."
     ]
    ]
   ],
   "mistake": [
    "Daktaras jį patarė mesti rūkyti.",
    "Daktaras jam patarė mesti rūkyti.",
    "patarti takes the person advised in the dative (jam, man), not the accusative."
   ]
  },
  "dialogue": {
   "title": "Ką daktaras pasakė?",
   "lines": [
    [
     "A",
     "Ką daktaras pasakė?",
     "What did the doctor say?"
    ],
    [
     "B",
     "Daktaras man patarė mesti rūkyti.",
     "The doctor advised me to give up smoking."
    ],
    [
     "A",
     "Tu turi pabandyti.",
     "You have to try."
    ],
    [
     "B",
     "Žinau. Mano žmona taip pat neleidžia man rūkyti.",
     "I know. My wife doesn't allow me to smoke either."
    ],
    [
     "A",
     "Tikriausiai ji myli tave.",
     "She must love you."
    ],
    [
     "B",
     "Ji paprašė tavo pagalbos.",
     "She asked for your help."
    ],
    [
     "A",
     "Aš tau padėsiu kiek galiu.",
     "I'll help you as much as I can."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor advise?",
     "a": [
      "To give up smoking",
      "Stop smoking"
     ]
    },
    {
     "q": "Who asked for A's help?",
     "a": [
      "B's wife",
      "His wife"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message of 100–130 words to a friend reporting what other people have asked, advised, allowed or not allowed you to do recently, and ask your friend for help.",
   "sub": "A good answer reports at least one piece of advice (patarė + dative), one permission or prohibition (leidžia / neleidžia + dative) and one request (paprašė + genitive).",
   "use": [
    "patarė",
    "neleidžia",
    "mesti rūkyti"
   ],
   "model": [
    "Labas, Tomai! Seniai tau rašiau, nes paskutinės savaitės buvo sunkios. Praėjusį pirmadienį buvau pas gydytoją. Jis man patarė mesti rūkyti ir daugiau vaikščioti. Žmona su juo visiškai sutinka: ji neleidžia man rūkyti namie ir paprašė manęs išmesti visas cigaretes. Net duktė paklausė, kodėl aš vis dar rūkau. Vadovas taip pat nori man padėti, todėl leido man dirbti trumpiau, kol pasijusiu geriau. Žinau, kad jie visi teisūs, bet vienam man labai sunku. Todėl noriu tavęs kai ko paprašyti. Prieš dvejus metus tu pats metei rūkyti. Ar galėtum man papasakoti, kaip tau pavyko? Gal galėtume vakarais kartu eiti pasivaikščioti? Tu neprivalai man padėti, bet būčiau tau labai dėkingas. Paskambink man, kai turėsi laiko.",
    "The model reports advice, a prohibition, a request and a permission, each with the right case for the person, and then asks a friend for help."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Net, tik, pats: emphasis and focus",
  "goal": "Put emphasis on a word with net, netgi, tik, pats / pati, visai and štai kodėl.",
  "can": [
   "Focus a word with net / netgi (even) and tik (only, not until)",
   "Use pats / pati for ‘by oneself’ and pats svarbiausias for ‘the very most important’",
   "Make emphatic statements with visai ne-, tiesiog and štai kodėl"
  ],
  "words": [
   [
    "net",
    "even",
    "particle"
   ],
   [
    "netgi",
    "even (emphatic)",
    "particle"
   ],
   [
    "tik",
    "only, not until",
    "particle"
   ],
   [
    "pats",
    "oneself, by oneself (masculine)",
    "particle"
   ],
   [
    "pati",
    "oneself, by oneself (feminine)",
    "particle"
   ],
   [
    "pats svarbiausias",
    "the most important",
    "phrase"
   ],
   [
    "tiesiog",
    "simply, just",
    "adv"
   ],
   [
    "visai",
    "at all, quite",
    "adv"
   ],
   [
    "štai kodėl",
    "that's why",
    "phrase"
   ],
   [
    "netiesa",
    "not true, untruth",
    "n"
   ],
   [
    "dalykas",
    "thing, matter",
    "n"
   ],
   [
    "meilė",
    "love",
    "n"
   ],
   [
    "valdo",
    "rules, governs",
    "v"
   ],
   [
    "žinias",
    "news (object form)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus: net, tik, pats, štai kodėl",
   "summary": "Put net before the word you want to stress: Net vaikas gali tą padaryti (Even a child can do it).",
   "body": [
    "**Net** and the stronger **netgi** (even) stand directly before the word they focus on: **Net vaikas gali tą padaryti.** (Even a child can do it.) **Netgi aš nesuprantu.** (Even I don't understand.) They are often joined with ir: **Jis turėjo dirbti net ir sekmadienį.** (He had to work even on Sunday.)",
    "**Tik** (only) also goes before the focused word, and it can do the work of an English cleft sentence: **Aš gavau tas žinias tik vakar.** (It was not until yesterday that I got the news.) Compare **Aš galiu tik laukti.** (I can only wait.)",
    "**Pats / pati** means ‘by oneself’ and agrees with the person: **Aš galiu tai padaryti pats.** (a man) / **Aš galiu tai padaryti pati.** (a woman); **Ji pati perskaitė visas mano knygas.** Before a superlative it strengthens it: **Pats svarbiausias dalykas gyvenime yra būti savimi.** (The most important thing in life is to be yourself.)",
    "Lithuanian also has no articles and fairly free word order, so emphasis is often carried by small words. **Visai** with a negative means ‘not at all’: **Man visai nepatinka mano plaukai.** **Tiesiog** sharpens a statement: **Tai tiesiog netiesa.** (It's just not true.) **Štai kodėl** points back to a reason: **Štai kodėl mes čia esame.** (That's why we are here.)"
   ],
   "ex": [
    [
     "Net vaikas gali tą padaryti.",
     "Even a child can do it."
    ],
    [
     "Netgi aš nesuprantu.",
     "Even I don't understand."
    ],
    [
     "Aš gavau tas žinias tik vakar.",
     "It was not until yesterday that I got the news."
    ],
    [
     "Ji pati perskaitė visas mano knygas.",
     "She read all my books by herself."
    ],
    [
     "Pats svarbiausias dalykas gyvenime yra būti savimi.",
     "The most important thing in life is to be yourself."
    ],
    [
     "Man visai nepatinka mano plaukai.",
     "I don't like my hair at all."
    ]
   ],
   "drills": [
    [
     "Say in Lithuanian, using net: Even a child can do it.",
     [
      "Net vaikas gali tą padaryti."
     ]
    ],
    [
     "Say in Lithuanian, using netgi: Even I don't understand.",
     [
      "Netgi aš nesuprantu."
     ]
    ],
    [
     "Say in Lithuanian (a woman speaking): I can do it by myself.",
     [
      "Aš galiu tai padaryti pati."
     ]
    ],
    [
     "Say in Lithuanian: It was not until yesterday that I got the news.",
     [
      "Aš gavau tas žinias tik vakar."
     ]
    ],
    [
     "Say in Lithuanian: I don't like my hair at all.",
     [
      "Man visai nepatinka mano plaukai."
     ]
    ],
    [
     "Say in Lithuanian: That's why we are here.",
     [
      "Štai kodėl mes čia esame."
     ]
    ]
   ],
   "mistake": [
    "Ji pats perskaitė visas mano knygas.",
    "Ji pati perskaitė visas mano knygas.",
    "pats / pati agrees with the subject: pati for a woman (ji), pats for a man."
   ]
  },
  "dialogue": {
   "title": "Tik vakar",
   "lines": [
    [
     "A",
     "Kodėl tu man dabar tą pasakoji?",
     "Why are you telling this to me now?"
    ],
    [
     "B",
     "Aš gavau tas žinias tik vakar.",
     "It was not until yesterday that I got the news."
    ],
    [
     "A",
     "Net Tomas tai žinojo.",
     "Even Tom knew it."
    ],
    [
     "B",
     "Tai tiesiog netiesa! Netgi aš nesuprantu, kas vyksta.",
     "That's just not true! Even I don't understand what's happening."
    ],
    [
     "A",
     "Štai kodėl mes čia esame. Mums reikia pagalbos.",
     "That's why we are here. We need help."
    ],
    [
     "B",
     "Aš galiu tai padaryti pati.",
     "I can do it by myself."
    ]
   ],
   "qs": [
    {
     "q": "When did B get the news?",
     "a": [
      "Yesterday",
      "Only yesterday"
     ]
    },
    {
     "q": "Does B want help?",
     "a": [
      "No, she can do it herself",
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Pats svarbiausias dalykas",
   "kind": "Opinion",
   "paras": [
    [
     "Pats svarbiausias dalykas gyvenime yra būti savimi. Kuo vyresnis aš tampu, tuo sunkesnis gyvenimas tampa.",
     "The most important thing in life is to be yourself. The older I get, the more difficult life becomes."
    ],
    [
     "Netgi aš ne visada žinau, ką daryti. Kartais tu turi padaryti tą pats.",
     "Even I don't always know what to do. Sometimes you must do it yourself."
    ],
    [
     "Meilė valdo pasaulį. Štai kodėl mes čia esame. Gyvenimas yra gražus.",
     "It is love that rules the world. That's why we are here. Life is beautiful."
    ]
   ],
   "qs": [
    {
     "q": "According to the writer, what is the most important thing in life?",
     "a": [
      "To be yourself",
      "Being yourself"
     ]
    },
    {
     "q": "What happens to life as the writer gets older?",
     "a": [
      "It becomes more difficult",
      "It gets harder"
     ]
    },
    {
     "q": "What rules the world?",
     "a": [
      "Love"
     ]
    }
   ]
  }
 }
]);
