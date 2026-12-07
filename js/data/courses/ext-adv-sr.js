import { advBlock } from './_adv.js';

// Serbian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SR = advBlock('sr', 29, [
 {
  "level": "A2",
  "title": "Da li si slobodan? Invitations and arrangements",
  "goal": "Invite someone, ask whether they are free and agree on when and where to meet.",
  "can": [
   "Ask Da li si slobodan u utorak? and answer Slobodna sam / zauzet sam",
   "Invite with dođi da + present: Dođi da me vidiš posle posla",
   "Arrange a meeting with Hajde da se nađemo … and Gde ćemo da se nađemo?"
  ],
  "words": [
   [
    "slobodan",
    "free, available (of a man)",
    "adj"
   ],
   [
    "zauzet",
    "busy (of a man)",
    "adj"
   ],
   [
    "zabava",
    "party",
    "n"
   ],
   [
    "žurku",
    "party (accusative: na žurku, to the party)",
    "n"
   ],
   [
    "večeras",
    "tonight",
    "adv"
   ],
   [
    "uskoro",
    "soon",
    "adv"
   ],
   [
    "kasnije",
    "later",
    "adv"
   ],
   [
    "popodne",
    "afternoon; in the afternoon",
    "n"
   ],
   [
    "sastanak",
    "meeting",
    "n"
   ],
   [
    "vidimo se",
    "see you",
    "phrase"
   ],
   [
    "posle posla",
    "after work",
    "phrase"
   ],
   [
    "na piće",
    "for a drink",
    "phrase"
   ],
   [
    "u utorak",
    "on Tuesday",
    "phrase"
   ],
   [
    "pozvati",
    "to call; to invite",
    "v"
   ]
  ],
  "grammar": {
   "title": "Inviting and making arrangements",
   "summary": "Ask Da li si slobodan u utorak? (Are you free on Tuesday?) and invite with dođi da + present: Dođi da me vidiš posle posla. (Come to see me after work.)",
   "body": [
    "To ask whether someone is free, use **slobodan** (free) or **zauzet** (busy) with biti: **Da li si slobodan u utorak?** (Are you free on Tuesday?). The adjective agrees with the person: a man says **Slobodan sam.**, a woman **Slobodna sam.** (I'm available); likewise **zauzet / zauzeta**, as in **Mislila sam da ćeš da budeš zauzeta.** (I thought you'd be busy).",
    "To invite, combine an imperative with **da** + present tense: **Dođi da me vidiš posle posla.** (Come to see me after work). The second verb carries the person ending: **dođi … da vidiš** (you). To check whether the other person can make it, ask **Imaš li vremena da dođeš sutra?** (Do you have time to come tomorrow?).",
    "To someone you address formally, or to several people, both verbs switch to the plural **-te** forms: **Imate li vremena da dođete sutra?** Compare **imaš … dođeš** (one friend) with **imate … dođete** (formal or plural).",
    "To suggest meeting, use **hajde da** + present with the reflexive **se nađemo** (we meet): **Hajde da se nađemo na piće.** (Let's meet for a drink). To settle the place, ask **Gde ćemo da se nađemo?** (Where are we going to meet?).",
    "Time words place the plan: **večeras** (tonight) in **Večeras se održava zabava.** (There's a party tonight), **uskoro** (soon) in **Dođi da me vidiš uskoro.** (Come and see me soon), and **kasnije** (later) in the goodbye **Vidimo se kasnije, Tome.** (See you around, Tom), with the form **Tome** used when you speak to Tom directly."
   ],
   "ex": [
    [
     "Da li si slobodan u utorak?",
     "Are you free on Tuesday?"
    ],
    [
     "Dođi da me vidiš posle posla.",
     "Come to see me after work."
    ],
    [
     "Imate li vremena da dođete sutra?",
     "Do you have time to come tomorrow?"
    ],
    [
     "Hajde da se nađemo na piće.",
     "Let's meet for a drink."
    ],
    [
     "Gde ćemo da se nađemo?",
     "Where are we going to meet?"
    ],
    [
     "Večeras se održava zabava.",
     "There's a party tonight."
    ]
   ],
   "drills": [
    [
     "Ask a male friend: Are you free on Tuesday?",
     [
      "Da li si slobodan u utorak?"
     ]
    ],
    [
     "Say (as a woman): I'm available.",
     [
      "Slobodna sam."
     ]
    ],
    [
     "Invite a friend: Come to see me after work.",
     [
      "Dođi da me vidiš posle posla."
     ]
    ],
    [
     "Ask politely, using the Vi form: Do you have time to come tomorrow?",
     [
      "Imate li vremena da dođete sutra?"
     ]
    ],
    [
     "Ask: Where are we going to meet?",
     [
      "Gde ćemo da se nađemo?"
     ]
    ],
    [
     "Say goodbye: See you later, Tom.",
     [
      "Vidimo se kasnije, Tome."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Na piće posle posla",
   "lines": [
    [
     "A",
     "Da li si slobodan danas popodne?",
     "Are you free this afternoon?"
    ],
    [
     "B",
     "Nisam. Previše sam zauzet na poslu.",
     "No. I'm too busy at work."
    ],
    [
     "A",
     "Da li si slobodan u utorak?",
     "Are you free on Tuesday?"
    ],
    [
     "B",
     "U utorak sam slobodan.",
     "On Tuesday I'm free."
    ],
    [
     "A",
     "Hajde da se nađemo na piće.",
     "Let's meet for a drink."
    ],
    [
     "B",
     "Gde ćemo da se nađemo?",
     "Where are we going to meet?"
    ],
    [
     "A",
     "Dođi da me vidiš posle posla.",
     "Come to see me after work."
    ],
    [
     "B",
     "Dobro. Vidimo se u utorak!",
     "OK. See you on Tuesday!"
    ]
   ],
   "qs": [
    {
     "q": "Why can't B meet this afternoon?",
     "a": [
      "He is too busy at work",
      "too busy at work"
     ]
    },
    {
     "q": "What do they agree to do on Tuesday?",
     "a": [
      "Meet for a drink after work",
      "have a drink"
     ]
    }
   ]
  },
  "text": {
   "title": "Poruka za Toma",
   "kind": "Letter",
   "paras": [
    [
     "Zdravo, Tome! Sutra mi je prvi dan na poslu, pa sam danas previše zauzeta.",
     "Hi, Tom! Tomorrow is my first day at work, so today I'm too busy."
    ],
    [
     "Da li si slobodan u utorak? Dođi da me vidiš posle posla. Hajde da se nađemo na piće.",
     "Are you free on Tuesday? Come to see me after work. Let's meet for a drink."
    ],
    [
     "Ako ne možeš u utorak, dođi poseti nas uskoro. Vidimo se kasnije!",
     "If you can't on Tuesday, come visit us soon. See you later!"
    ]
   ],
   "qs": [
    {
     "q": "Why is the writer busy today?",
     "a": [
      "Tomorrow is her first day at work",
      "her first day at work is tomorrow"
     ]
    },
    {
     "q": "What does she suggest for Tuesday?",
     "a": [
      "Meeting for a drink after work",
      "a drink after work"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message of 6–8 sentences inviting a friend to meet. Ask whether they are free, suggest a day and a place, offer another option and say goodbye.",
   "sub": "A good answer asks Da li si slobodan …?, invites with dođi da + present, proposes Hajde da se nađemo …, and closes with vidimo se.",
   "use": [
    "slobodan",
    "uskoro",
    "na piće"
   ],
   "model": [
    "Zdravo, Tome! Da li si slobodan u utorak? Dođi da me vidiš posle posla. Hajde da se nađemo na piće u kafiću blizu stanice. Ako ne možeš u utorak, ja sam slobodna i u petak. Možemo i da večeramo kod mene. Pozovi me uskoro i reci mi šta misliš. Vidimo se!",
    "The model asks, invites with dođi da + present, offers an alternative with ako and closes politely."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Moraš, treba da, ne smemo: obligation and advice",
  "goal": "Say what someone has to do, should do, need not do and must not do.",
  "can": [
   "Use morati + da + present: Moraš da govoriš glasnije",
   "Give advice with treba da and trebalo bi da",
   "Contrast ne morate da (no need) with ne smemo da (must not) and talk about permission with dozvola / dozvoliti"
  ],
  "words": [
   [
    "morati",
    "to have to, must",
    "v"
   ],
   [
    "smeti",
    "to be allowed to; ne smeti: must not",
    "v"
   ],
   [
    "dozvolu",
    "permission (accusative of dozvola)",
    "n"
   ],
   [
    "dozvoliti",
    "to allow, let",
    "v"
   ],
   [
    "trebalo bi",
    "ought to, should (softer advice)",
    "phrase"
   ],
   [
    "glasnije",
    "louder",
    "adv"
   ],
   [
    "pažljivo",
    "carefully",
    "adv"
   ],
   [
    "povrća",
    "vegetables (genitive: više povrća, more vegetables)",
    "n"
   ],
   [
    "nadu",
    "hope (accusative of nada)",
    "n"
   ],
   [
    "budna",
    "awake (of a woman)",
    "adj"
   ],
   [
    "sastav",
    "essay, composition",
    "n"
   ],
   [
    "nameštaj",
    "furniture",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation, prohibition and advice",
   "summary": "Say what must be done with morati + da + present: Moraš da govoriš glasnije. (You've got to speak up.)",
   "body": [
    "**Morati** (to have to) is conjugated and followed by **da** + present: **Moraš da govoriš glasnije.** (You've got to speak up), **Moram da idem.** (I must get going). The infinitive is also found after it: **Moraš mi verovati.** (You have to trust me). In the past, morati takes the perfect: **Tom je morao da ponovo napiše sastav.** (Tom had to rewrite his essay).",
    "For advice, use **treba da** + present. Here **treba** does not change; the person is shown on the second verb: **Treba da jedeš više povrća.** (You should eat more vegetables), **Treba da počnemo.** (We should get started). **Trebalo bi da** is softer, like English 'ought to': **Trebalo bi da spavaš.** (You should sleep), **Trebalo bi da pažljivo biraš reči.** (You should choose your words carefully).",
    "Negation changes the meaning. **Ne morate da** means there is no need: **Ne morate da kupujete novi nameštaj.** (You do not have to buy new furniture). **Ne smemo da**, from **smeti**, forbids: **Ne smemo da izgubimo nadu.** (We must not lose hope). **Ne treba da** advises against something: **Mislim da ne treba da jedeš to.** (I don't think you should eat that).",
    "Permission is often expressed with **dozvola** (permission) and **dozvoliti** (to allow): **Nemaš dozvolu da uđeš u tu sobu.** (You are not allowed to go into that room), **Deci treba dozvoliti da budu deca.** (Children should be allowed to be children), and the polite request **Dozvolite mi da objasnim.** (Allow me to explain)."
   ],
   "ex": [
    [
     "Moraš da govoriš glasnije.",
     "You've got to speak up."
    ],
    [
     "Tom je morao da ponovo napiše sastav.",
     "Tom had to rewrite his essay."
    ],
    [
     "Trebalo bi da pažljivo biraš reči.",
     "You should choose your words carefully."
    ],
    [
     "Ne smemo da izgubimo nadu.",
     "We must not lose hope."
    ],
    [
     "Ne morate da kupujete novi nameštaj.",
     "You do not have to buy new furniture."
    ],
    [
     "Nemaš dozvolu da uđeš u tu sobu.",
     "You are not allowed to go into that room."
    ]
   ],
   "drills": [
    [
     "Say: You've got to speak up.",
     [
      "Moraš da govoriš glasnije."
     ]
    ],
    [
     "Advise a friend gently, with trebalo bi: You should sleep.",
     [
      "Trebalo bi da spavaš."
     ]
    ],
    [
     "Say: We must not lose hope.",
     [
      "Ne smemo da izgubimo nadu."
     ]
    ],
    [
     "Advise a friend with treba da: You should eat more vegetables.",
     [
      "Treba da jedeš više povrća."
     ]
    ],
    [
     "Ask: Do we have to tell Tom?",
     [
      "Da li moramo da kažemo Tomu?",
      "Moramo li da kažemo Tomu?"
     ]
    ],
    [
     "Say politely: Allow me to explain.",
     [
      "Dozvolite mi da objasnim."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kasno je",
   "lines": [
    [
     "A",
     "Zašto si još uvek budna? Treba da ideš u krevet.",
     "Why are you still up? You should get to bed."
    ],
    [
     "B",
     "Ne mogu. Moram da planiram sve.",
     "I can't. I have to plan everything."
    ],
    [
     "A",
     "Trebalo bi da spavaš.",
     "You should sleep."
    ],
    [
     "B",
     "Sutra mi je prvi dan na poslu.",
     "Tomorrow is my first day at work."
    ],
    [
     "A",
     "Ne moraš da planiraš sve. Moraš da pustiš to.",
     "You don't have to plan everything. You need to let go."
    ],
    [
     "B",
     "Dobro, idem u krevet.",
     "OK, I'm going to bed."
    ]
   ],
   "qs": [
    {
     "q": "Why is B still awake?",
     "a": [
      "She feels she has to plan everything",
      "to plan everything"
     ]
    },
    {
     "q": "What is happening tomorrow?",
     "a": [
      "It is her first day at work",
      "first day at work"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Već, još ne, ikad: experiences and results",
  "goal": "Ask and talk about experiences, things already done and things not yet done.",
  "can": [
   "Ask Jesi li ikad probala? and answer Nikad nisam …",
   "Use već (already) and još nije (not yet) with the perfect",
   "Say how long something has been going on with već + a time span: On predaje već 20 godina"
  ],
  "words": [
   [
    "ikad",
    "ever",
    "adv"
   ],
   [
    "ikada",
    "ever (longer form)",
    "adv"
   ],
   [
    "nikad",
    "never",
    "adv"
   ],
   [
    "još nije",
    "has not yet",
    "phrase"
   ],
   [
    "stigla",
    "arrived (of a woman)",
    "v"
   ],
   [
    "stigli",
    "arrived (plural)",
    "v"
   ],
   [
    "probao",
    "tried (of a man)",
    "v"
   ],
   [
    "naručio",
    "ordered (of a man)",
    "v"
   ],
   [
    "već godinama",
    "for years now",
    "phrase"
   ],
   [
    "predaje",
    "teaches",
    "v"
   ],
   [
    "svuda",
    "everywhere",
    "adv"
   ],
   [
    "nigde",
    "nowhere; anywhere (with a negative)",
    "adv"
   ],
   [
    "kampovala",
    "gone camping (of a woman)",
    "v"
   ],
   [
    "moru",
    "the sea (locative: na moru, at the seaside)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: ikad, već, još ne",
   "summary": "Ask about experiences with ikad and the perfect: Jesi li ikad probala? (Have you ever tried it?)",
   "body": [
    "The perfect you already know covers both English 'did' and 'have done'; small adverbs add the meaning. To ask about experience, add **ikad** or **ikada** (ever): **Jesi li ikad probala?** (Have you ever tried it?), **Da li si ikada spasio nekome život?** (Have you ever saved someone's life?).",
    "To say never, use **nikad** with a negated verb, so that both words are negative: **Nikad nisam kampovala.** (I've never been camping). **Nigde** (anywhere) is negative too: **Nikad nisam stvarno bila nigde.** (I've never really been anywhere).",
    "**Već** (already) marks a result that is in place: **Već sam bila tamo.** (I've already been there), **To sam već probao.** (I've tried that already). Its position is flexible: **Bio sam tamo već.** and **Bio sam već tamo.** are both attested with the same meaning.",
    "**Još** with a negative means not yet: **Još ne.** (Not yet), **Tom je već ovde, ali Meri još nije stigla.** (Tom is already here, but Mary hasn't gotten here yet). In a question, **već** corresponds to English 'yet': **Jesu li već stigli?** (Have they arrived yet?).",
    "With the present tense, **već** + a time span says how long something has been going on: **On predaje već 20 godina.** (He's been teaching for 20 years), **Tom i ja smo bliski prijatelji već godinama.** (Tom and I have been close friends for years now)."
   ],
   "ex": [
    [
     "Jesi li ikad probala?",
     "Have you ever tried it?"
    ],
    [
     "Nikad nisam kampovala.",
     "I've never been camping."
    ],
    [
     "Već sam bila tamo.",
     "I've already been there."
    ],
    [
     "Tom je već ovde, ali Meri još nije stigla.",
     "Tom is already here, but Mary hasn't gotten here yet."
    ],
    [
     "Jesu li već stigli?",
     "Have they arrived yet?"
    ],
    [
     "On predaje već 20 godina.",
     "He's been teaching for 20 years."
    ]
   ],
   "drills": [
    [
     "Ask a woman: Have you ever tried it?",
     [
      "Jesi li ikad probala?"
     ]
    ],
    [
     "Say (as a woman): I've never been camping.",
     [
      "Nikad nisam kampovala."
     ]
    ],
    [
     "Say (as a man): I've already been there.",
     [
      "Već sam bio tamo.",
      "Bio sam već tamo.",
      "Bio sam tamo već."
     ]
    ],
    [
     "Ask: Have they arrived yet?",
     [
      "Jesu li već stigli?"
     ]
    ],
    [
     "Say: He's been teaching for 20 years.",
     [
      "On predaje već 20 godina."
     ]
    ],
    [
     "Say (as a man): I've already ordered it (a feminine noun).",
     [
      "Već sam je naručio."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Jesu li već stigli?",
   "lines": [
    [
     "A",
     "Jesu li već stigli?",
     "Have they arrived yet?"
    ],
    [
     "B",
     "Tom je već ovde, ali Meri još nije stigla.",
     "Tom is already here, but Mary hasn't gotten here yet."
    ],
    [
     "A",
     "Da li si već naručio?",
     "Have you ordered yet?"
    ],
    [
     "B",
     "Već sam je naručio.",
     "I've already ordered it."
    ],
    [
     "A",
     "Jesi li ikad bio ovde?",
     "Have you ever been here?"
    ],
    [
     "B",
     "Nikad nisam bio ovde, ali Tom je već bio.",
     "I've never been here, but Tom has."
    ]
   ],
   "qs": [
    {
     "q": "Who has not arrived yet?",
     "a": [
      "Mary",
      "Meri"
     ]
    },
    {
     "q": "Has B been here before?",
     "a": [
      "No, never",
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom i ja",
   "kind": "Story",
   "paras": [
    [
     "Tom i ja smo bliski prijatelji već godinama. Tom predaje već 20 godina, a ja radim u kancelariji.",
     "Tom and I have been close friends for years now. Tom has been teaching for 20 years, and I work in an office."
    ],
    [
     "Tom je već bio svuda. Ja nikad nisam stvarno bila nigde.",
     "Tom has already been everywhere. I've never really been anywhere."
    ],
    [
     "Prošle nedelje me je pitao: „Jesi li ikad bila na moru?“ Rekla sam mu da još nisam. Sada već planiram da idem na more.",
     "Last week he asked me: 'Have you ever been to the seaside?' I told him I hadn't yet. Now I'm already planning to go to the sea."
    ]
   ],
   "qs": [
    {
     "q": "How long has Tom been teaching?",
     "a": [
      "20 years",
      "for 20 years"
     ]
    },
    {
     "q": "Had the narrator been to the seaside?",
     "a": [
      "Not yet",
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Planiraš li da …? Plans, intentions and decisions",
  "goal": "Ask about and describe plans, intentions and decisions.",
  "can": [
   "Ask Koliko dugo planiraš da ostaneš ovde?",
   "Say what you intend or do not intend with nameravati da and nemam nameru da",
   "Report decisions: Odlučila sam, Već smo odlučili da …"
  ],
  "words": [
   [
    "planiraš",
    "you plan, you are planning",
    "v"
   ],
   [
    "planiraju",
    "they plan",
    "v"
   ],
   [
    "odlučio",
    "decided (of a man)",
    "v"
   ],
   [
    "odlučila",
    "decided (of a woman)",
    "v"
   ],
   [
    "odluka",
    "decision",
    "n"
   ],
   [
    "teška",
    "hard, difficult (feminine)",
    "adj"
   ],
   [
    "nameravao",
    "intended (of a man)",
    "v"
   ],
   [
    "nameru",
    "intention (accusative of namera)",
    "n"
   ],
   [
    "ostaneš",
    "(that) you stay",
    "v"
   ],
   [
    "venčanje",
    "wedding",
    "n"
   ],
   [
    "organizuju",
    "(that) they organise",
    "v"
   ],
   [
    "koliko dugo",
    "how long",
    "phrase"
   ],
   [
    "sledećeg vikenda",
    "next weekend",
    "phrase"
   ],
   [
    "pecanje",
    "fishing",
    "n"
   ]
  ],
  "grammar": {
   "title": "Plans, intentions and decisions",
   "summary": "Ask about plans with planirati da + present: Koliko dugo planiraš da ostaneš ovde? (How long are you planning to stay here?)",
   "body": [
    "Verbs of planning are followed by **da** + present tense, and both verbs carry the person ending: **Koliko dugo planiraš da ostaneš ovde?** (How long are you planning to stay here?) has **planiraš … ostaneš** (you); **Planiraju da organizuju zabavu.** (They plan to have a party) has **planiraju … organizuju** (they).",
    "**Nameravati** (to intend) works the same way and is common in the negative: **Tom nikad nije nameravao da uradi to.** (Tom never had any intention of doing that). The noun **namera** gives **Nemam nameru da odgovorim na sva pitanja.** (I have no intention of answering all the questions).",
    "Decisions use the perfect of **odlučiti**, which agrees with the speaker: **Odlučio sam.** / **Odlučila sam.** (I've decided). It also takes **da** + present: **Već smo odlučili da ne radimo to.** (We've already decided not to do that), or a question word: **Da li si odlučio šta ćeš da radiš?** (Have you decided what you're going to do?).",
    "The noun for decision is **odluka**: **Bila je to teška odluka.** (It was a hard decision). Questions about plans often include a time phrase: **Misliš li da bi Tom hteo da ide na pecanje sa nama sledećeg vikenda?** (Do you think that Tom would like to go fishing with us next weekend?)."
   ],
   "ex": [
    [
     "Koliko dugo planiraš da ostaneš ovde?",
     "How long are you planning to stay here?"
    ],
    [
     "Planiraju da organizuju zabavu.",
     "They plan to have a party."
    ],
    [
     "Da li planiraš da odeš na Tomovo i Merino venčanje?",
     "Are you planning to go to Tom and Mary's wedding?"
    ],
    [
     "Tom nikad nije nameravao da uradi to.",
     "Tom never had any intention of doing that."
    ],
    [
     "Već smo odlučili da ne radimo to.",
     "We've already decided not to do that."
    ],
    [
     "Bila je to teška odluka.",
     "It was a hard decision."
    ]
   ],
   "drills": [
    [
     "Ask a friend: How long are you planning to stay here?",
     [
      "Koliko dugo planiraš da ostaneš ovde?"
     ]
    ],
    [
     "Say: They plan to have a party.",
     [
      "Planiraju da organizuju zabavu."
     ]
    ],
    [
     "Say (as a woman): I've decided.",
     [
      "Odlučila sam."
     ]
    ],
    [
     "Say: We've already decided not to do that.",
     [
      "Već smo odlučili da ne radimo to.",
      "Već smo odlučili da ne uradimo to."
     ]
    ],
    [
     "Say: It was a hard decision.",
     [
      "Bila je to teška odluka.",
      "To je bila teška odluka."
     ]
    ],
    [
     "Ask a man: Have you decided what you're going to do?",
     [
      "Da li si odlučio šta ćeš da radiš?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Planovi",
   "lines": [
    [
     "A",
     "Koliko dugo planiraš da ostaneš ovde?",
     "How long are you planning to stay here?"
    ],
    [
     "B",
     "Do sutra. Već sam odlučio.",
     "Until tomorrow. I've already decided."
    ],
    [
     "A",
     "Da li planiraš da odeš na Tomovo i Merino venčanje?",
     "Are you planning to go to Tom and Mary's wedding?"
    ],
    [
     "B",
     "Nemam nameru da idem.",
     "I have no intention of going."
    ],
    [
     "A",
     "Zašto? Planiraju da organizuju zabavu.",
     "Why? They're planning to have a party."
    ],
    [
     "B",
     "Bila je to teška odluka, ali sutra moram da idem kući.",
     "It was a hard decision, but tomorrow I have to go home."
    ]
   ],
   "qs": [
    {
     "q": "How long is B staying?",
     "a": [
      "Until tomorrow",
      "till tomorrow"
     ]
    },
    {
     "q": "Is B going to the wedding?",
     "a": [
      "No",
      "No, he has to go home"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words about your plans for next weekend: what you plan to do, what you have already decided, and what you have no intention of doing.",
   "sub": "A good answer uses planiram / planira da + present, odlučio / odlučila sam da …, nemam nameru da …, and a time phrase such as sledećeg vikenda.",
   "use": [
    "sledećeg vikenda",
    "odlučila",
    "nameru"
   ],
   "model": [
    "Sledećeg vikenda planiram da idem na more sa sestrom. Već sam odlučila da ostanem tri dana, jer mi je potreban odmor. Bila je to teška odluka, zato što imam mnogo posla. U subotu planiramo da plivamo i da večeramo u malom restoranu blizu plaže. U nedelju hoću da spavam do deset i da čitam knjigu. Tom planira da ide na pecanje, ali ja nemam nameru da idem sa njim. Pecanje mi je dosadno, a on ustaje u pet ujutru! Nemam nameru ni da radim, pa ću računar ostaviti kod kuće. U ponedeljak se vraćamo vozom, umorne ali srećne.",
    "The model links each plan verb to da + present, explains the decision with jer and zato što, and says twice what she does not intend to do."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Možete li da …? Services, problems and complaints",
  "goal": "Report a problem politely and ask for help, a repair or the bill.",
  "can": [
   "Describe a problem: Klima uređaj je pokvaren, Ova olovka ne radi",
   "Request politely with Možete li da + present and -ite imperatives with molim vas",
   "Use the polite conditional: Bio bih vam zahvalan ako biste …"
  ],
  "words": [
   [
    "problem",
    "problem",
    "n"
   ],
   [
    "ozbiljan",
    "serious",
    "adj"
   ],
   [
    "pokvaren",
    "broken, out of order",
    "adj"
   ],
   [
    "klima uređaj",
    "air conditioner",
    "n"
   ],
   [
    "olovka",
    "pen",
    "n"
   ],
   [
    "račun",
    "bill, check",
    "n"
   ],
   [
    "izvinite",
    "excuse me; sorry (polite or plural)",
    "phrase"
   ],
   [
    "zahvalan",
    "grateful (of a man)",
    "adj"
   ],
   [
    "pošaljite",
    "send (polite imperative)",
    "v"
   ],
   [
    "pomognete",
    "(that) you help (polite or plural)",
    "v"
   ],
   [
    "kasnim",
    "I am late",
    "v"
   ],
   [
    "rešavanju",
    "solving (locative: na rešavanju)",
    "n"
   ],
   [
    "upravo",
    "just, right now",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Services: polite requests and complaints",
   "summary": "Ask for help politely with Možete li da + present: Možete li da nam pomognete? (Can you give us a hand?)",
   "body": [
    "To describe a problem, say what is wrong: **Imamo ozbiljan problem.** (We have a serious problem), **Ova olovka ne radi.** (This pen doesn't work), **Klima uređaj je pokvaren.** (The air conditioner is broken). **Pokvaren** is an adjective after **je**, like **ozbiljan** before **problem**.",
    "A polite request to a stranger uses the **Vi** form, **Možete li da** + present with the **-ete** ending: **Možete li da nam pomognete?** (Can you give us a hand?), **Možete li da me odvedete kući, molim vas?** (Could you take me home, please?).",
    "The polite imperative ends in **-ite** and is softened with **molim vas**: **Molim vas, pošaljite mi doktorov račun.** (Please send me the doctor's bill). Compare informal **Izvini.** in **Izvini. Nije trebalo da kažem to.** (I'm sorry. I shouldn't have said that) with formal **Izvinite** in **Izvinite što kasnim.** (Sorry I'm late).",
    "For an extra-polite request, use the conditional: **Bio bih vam zahvalan ako biste ostali do sutra.** (I would be grateful to you if you stayed until tomorrow). Staff may report progress with an impersonal **se**: **Upravo se radi na rešavanju problema.** (The problem is being looked into right now)."
   ],
   "ex": [
    [
     "Imamo ozbiljan problem.",
     "We have a serious problem."
    ],
    [
     "Klima uređaj je pokvaren.",
     "The air conditioner is broken."
    ],
    [
     "Možete li da nam pomognete?",
     "Can you give us a hand?"
    ],
    [
     "Molim vas, pošaljite mi doktorov račun.",
     "Please send me the doctor's bill."
    ],
    [
     "Bio bih vam zahvalan ako biste ostali do sutra.",
     "I would be grateful to you if you stayed until tomorrow."
    ],
    [
     "Upravo se radi na rešavanju problema.",
     "The problem is being looked into right now."
    ]
   ],
   "drills": [
    [
     "Report: The air conditioner is broken.",
     [
      "Klima uređaj je pokvaren."
     ]
    ],
    [
     "Say: This pen doesn't work.",
     [
      "Ova olovka ne radi."
     ]
    ],
    [
     "Ask a stranger politely: Can you give us a hand?",
     [
      "Možete li da nam pomognete?"
     ]
    ],
    [
     "Ask in a restaurant: The bill, please.",
     [
      "Račun, molim."
     ]
    ],
    [
     "Apologise formally: Sorry I'm late.",
     [
      "Izvinite što kasnim."
     ]
    ],
    [
     "Say: We have a serious problem.",
     [
      "Imamo ozbiljan problem."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Imamo problem",
   "lines": [
    [
     "A",
     "Izvinite, imamo ozbiljan problem.",
     "Excuse me, we have a serious problem."
    ],
    [
     "B",
     "Kakve probleme imate?",
     "What kind of problems do you have?"
    ],
    [
     "A",
     "Klima uređaj je pokvaren. Možete li da nam pomognete?",
     "The air conditioner is broken. Can you give us a hand?"
    ],
    [
     "B",
     "Upravo se radi na rešavanju problema.",
     "The problem is being looked into right now."
    ],
    [
     "A",
     "Hvala. Račun, molim.",
     "Thank you. The bill, please."
    ],
    [
     "B",
     "Izvolite.",
     "Here you are."
    ]
   ],
   "qs": [
    {
     "q": "What is the problem?",
     "a": [
      "The air conditioner is broken",
      "broken air conditioner"
     ]
    },
    {
     "q": "What does A ask for at the end?",
     "a": [
      "The bill",
      "the check"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You approach a hotel employee you have never met to tell them your group has a serious problem.",
    "criteria": [
     "Opens with the formal Izvinite",
     "Does not use informal Izvini"
    ],
    "model": [
     "Izvinite, imamo ozbiljan problem.",
     "Excuse me, we have a serious problem."
    ],
    "evidence": [
     "Izvinite, imamo ozbiljan problem.",
     "Excuse me, we have a serious problem."
    ]
   },
   {
    "prompt": "You and your friends are stuck at a station and ask a stranger politely for a hand.",
    "criteria": [
     "Uses Možete li da with the -ete ending",
     "Does not use a bare command"
    ],
    "model": [
     "Možete li da nam pomognete?",
     "Can you give us a hand?"
    ],
    "evidence": [
     "Možete li da nam pomognete?",
     "Can you give us a hand?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Mora da je …: deduction and speculation",
  "goal": "Draw conclusions and say how sure you are about what is or was the case.",
  "can": [
   "Draw conclusions with invariable mora da: Ti mora da si nov ovde",
   "Use sigurno and siguran sam da … for strong conclusions",
   "Speculate with možda and pretpostavljam da …"
  ],
  "words": [
   [
    "mora da",
    "must (a conclusion: mora da je, it must be)",
    "phrase"
   ],
   [
    "sigurno",
    "surely; must (have)",
    "adv"
   ],
   [
    "zasigurno",
    "for sure, certainly",
    "adv"
   ],
   [
    "siguran",
    "sure, certain (of a man)",
    "adj"
   ],
   [
    "pretpostavljam",
    "I suppose, I'm guessing",
    "v"
   ],
   [
    "slučajnost",
    "coincidence",
    "n"
   ],
   [
    "greška",
    "mistake",
    "n"
   ],
   [
    "način",
    "way",
    "n"
   ],
   [
    "umešan",
    "involved",
    "adj"
   ],
   [
    "namerno",
    "on purpose, intentionally",
    "adv"
   ],
   [
    "domovina",
    "homeland",
    "n"
   ],
   [
    "nedostaje",
    "is missing; (X ti nedostaje: you miss X)",
    "v"
   ],
   [
    "postoji",
    "there is, exists",
    "v"
   ],
   [
    "tih",
    "quiet",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Deduction: mora da, sigurno, možda",
   "summary": "Draw a conclusion with mora da: Ti mora da si nov ovde. (You must be new here.)",
   "body": [
    "When **mora da** expresses a conclusion rather than an obligation, **mora** keeps one form whoever you talk about; the person is shown on the verb after **da**: **Ti mora da si nov ovde.** (You must be new here), **Ovo mora da je mesto.** (This must be the place), **Mora da je neka greška.** (It has to be a mistake). Compare obligation, where morati is conjugated: **Moram da idem.** (I must get going).",
    "For a conclusion about the past, put the verb after **da** in the perfect: **To mora da je bilo teško.** (That must've been hard). The adverb **sigurno** does a similar job: **Sigurno je bilo brzo.** (It must've been quick), **Sigurno ti je bilo teško.** (You must have had a hard time), **Sigurno ti nedostaje domovina.** (You must be homesick).",
    "To state that you are sure, use **siguran sam da** / **sigurna sam da** + a full clause; the adjective agrees with the speaker: **Siguran sam da je to bila slučajnost.** (I'm sure it was a coincidence), **Sigurna sam da nije bilo namerno.** (I'm sure it wasn't intentional), **Siguran sam da postoji bolji način da se to uradi.** (I'm sure there's a better way to do that).",
    "Weaker guesses use **možda** (maybe) and **pretpostavljam da** (I suppose): **Možda je Tom bio umešan.** (Maybe Tom was involved), **Pretpostavljam da si u pravu.** (I suppose you are right). To promise to check, say **Hajde da saznamo zasigurno.** (Let's find out for sure)."
   ],
   "ex": [
    [
     "Ti mora da si nov ovde.",
     "You must be new here."
    ],
    [
     "Mora da je neka greška.",
     "It has to be a mistake."
    ],
    [
     "To mora da je bilo teško.",
     "That must've been hard."
    ],
    [
     "Sigurno ti nedostaje domovina.",
     "You must be homesick."
    ],
    [
     "Siguran sam da je to bila slučajnost.",
     "I'm sure it was a coincidence."
    ],
    [
     "Možda je Tom bio umešan.",
     "Maybe Tom was involved."
    ]
   ],
   "drills": [
    [
     "Say to a man: You must be new here.",
     [
      "Ti mora da si nov ovde."
     ]
    ],
    [
     "Say: It has to be a mistake.",
     [
      "Mora da je neka greška."
     ]
    ],
    [
     "Say: That must've been hard.",
     [
      "To mora da je bilo teško."
     ]
    ],
    [
     "Say (as a woman): I'm sure it wasn't intentional.",
     [
      "Sigurna sam da nije bilo namerno."
     ]
    ],
    [
     "Say: Maybe Tom was involved.",
     [
      "Možda je Tom bio umešan."
     ]
    ],
    [
     "Say: I suppose you are right.",
     [
      "Pretpostavljam da si u pravu."
     ]
    ]
   ],
   "mistake": [
    "Ti moraš da si nov ovde.",
    "Ti mora da si nov ovde.",
    "When mora da draws a conclusion, mora does not change for person; only the verb after da does (si)."
   ]
  },
  "dialogue": {
   "title": "Novi kolega",
   "lines": [
    [
     "A",
     "Ti mora da si nov ovde.",
     "You must be new here."
    ],
    [
     "B",
     "Jesam. Danas mi je prvi dan.",
     "I am. Today is my first day."
    ],
    [
     "A",
     "Sigurno si veoma zauzet.",
     "You must be very busy."
    ],
    [
     "B",
     "Jesam. Siguran sam da sam već negde video tog momka.",
     "I am. I'm sure I've seen that guy somewhere before."
    ],
    [
     "A",
     "Možda je to Tom. On je ovde već godinama.",
     "Maybe that's Tom. He has been here for years."
    ],
    [
     "B",
     "Pretpostavljam da si u pravu.",
     "I suppose you are right."
    ]
   ],
   "qs": [
    {
     "q": "Is it B's first day?",
     "a": [
      "Yes",
      "Yes, it is"
     ]
    },
    {
     "q": "Who might the guy be?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "text": {
   "title": "Šta je sa Tomom?",
   "kind": "Story",
   "paras": [
    [
     "Tom je danas došao malo ranije nego obično. Bio je veoma tih i nije ništa rekao.",
     "Today Tom came a little earlier than usual. He was very quiet and didn't say anything."
    ],
    [
     "Mora da je nešto loše. Možda je bolestan, ili mu sigurno nedostaje domovina.",
     "Something must be wrong. Maybe he's ill, or he must be homesick."
    ],
    [
     "Pretpostavljam da je samo umoran. Siguran sam da će sutra biti bolje.",
     "I suppose he's just tired. I'm sure tomorrow will be better."
    ]
   ],
   "qs": [
    {
     "q": "What was unusual about Tom today?",
     "a": [
      "He came earlier than usual and was very quiet",
      "He came early"
     ]
    },
    {
     "q": "What does the narrator finally suppose?",
     "a": [
      "That Tom is just tired",
      "He is tired"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Da sam …: unreal conditions, wishes and regrets",
  "goal": "Talk about things that are not or were not the case, missed chances and regrets.",
  "can": [
   "Use da + biti / da + perfect for unreal conditions with a conditional result",
   "Express wishes and regrets with voleo / volela bih da …",
   "Reproach and regret with trebalo je da … and mogla sam da …"
  ],
  "words": [
   [
    "bogata",
    "rich (of a woman)",
    "adj"
   ],
   [
    "pare",
    "money (colloquial)",
    "n"
   ],
   [
    "ranije",
    "earlier",
    "adv"
   ],
   [
    "duže",
    "longer",
    "adv"
   ],
   [
    "palo na pamet",
    "occurred to (someone)",
    "phrase"
   ],
   [
    "iskoristim",
    "(that) I use, make use of",
    "v"
   ],
   [
    "trebalo je",
    "should have (trebalo je da …)",
    "phrase"
   ],
   [
    "mogli smo",
    "we could have (mogli smo da …)",
    "phrase"
   ],
   [
    "spasemo",
    "(that) we save",
    "v"
   ],
   [
    "koji minut",
    "a few minutes",
    "phrase"
   ],
   [
    "nesrećan",
    "unhappy",
    "adj"
   ],
   [
    "ostao",
    "stayed (of a man)",
    "v"
   ],
   [
    "odlična",
    "excellent, great (feminine)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions, wishes and regrets",
   "summary": "Talk about what did not happen with da + perfect: Mogli smo da spasemo Toma samo da smo stigli koji minut ranije. (We could have saved Tom if we had arrived just a few minutes earlier.)",
   "body": [
    "An unreal condition can open with **da** + the present of biti, followed by a conditional: **I da sam bogata, ne bih mu dala pare.** (Even if I were rich, I wouldn't give him money). The condition is not real, and the result uses **bih** + past form, as in the conditional you know from kad bih. The same conditional can stand alone: **Bio bih nesrećan.** (I'd be unhappy).",
    "For the past, the condition is **da** + perfect: **Mogli smo da spasemo Toma samo da smo stigli koji minut ranije.** (We could've saved Tom if we'd arrived just a few minutes earlier). **Mogli smo da** / **mogla sam da** + present expresses a missed possibility: **Mogla sam da iskoristim to.** (I could have used that).",
    "Wishes about the past use **voleo bih da** / **volela bih da** + perfect, agreeing with the speaker: **Voleo bih da sam ostao duže.** (I would've liked to stay longer), **Volela bih da nisam uradila to.** (I wish I hadn't done that), **Volela bih da mi je to palo na pamet.** (I wish I'd thought of that).",
    "Reproach and regret use **trebalo je da** + present for 'should have': **Trebalo je da mi kažeš.** (You should have told me). Negated, it means 'shouldn't have': **Izvini. Nije trebalo da kažem to.** (I'm sorry. I shouldn't have said that)."
   ],
   "ex": [
    [
     "I da sam bogata, ne bih mu dala pare.",
     "Even if I were rich, I wouldn't give him money."
    ],
    [
     "Mogli smo da spasemo Toma samo da smo stigli koji minut ranije.",
     "We could have saved Tom if we had arrived just a few minutes earlier."
    ],
    [
     "Mogla sam da iskoristim to.",
     "I could have used that."
    ],
    [
     "Voleo bih da sam ostao duže.",
     "I would have liked to stay longer."
    ],
    [
     "Trebalo je da mi kažeš.",
     "You should have told me."
    ],
    [
     "Izvini. Nije trebalo da kažem to.",
     "I'm sorry. I shouldn't have said that."
    ]
   ],
   "drills": [
    [
     "Say (as a man): I wish I hadn't done that.",
     [
      "Voleo bih da nisam uradio to."
     ]
    ],
    [
     "Say: You should have told me.",
     [
      "Trebalo je da mi kažeš."
     ]
    ],
    [
     "Say (as a woman): I could have used that.",
     [
      "Mogla sam da iskoristim to."
     ]
    ],
    [
     "Say (as a man): Even if I were rich, I wouldn't give him money.",
     [
      "I da sam bogat, ne bih mu dao pare."
     ]
    ],
    [
     "Say (as a man): I would have liked to stay longer.",
     [
      "Voleo bih da sam ostao duže."
     ]
    ],
    [
     "Say (as a woman): I wish I'd thought of that.",
     [
      "Volela bih da mi je to palo na pamet."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Posle zabave",
   "lines": [
    [
     "A",
     "Bila je odlična zabava. Voleo bih da si bila tamo.",
     "It was a great party. I wish you had been there."
    ],
    [
     "B",
     "Volela bih da sam bila tamo.",
     "I wish I had been there."
    ],
    [
     "A",
     "Trebalo je da mi kažeš da si slobodna.",
     "You should have told me you were free."
    ],
    [
     "B",
     "Mislila sam da ćeš da budeš zauzet.",
     "I thought you'd be busy."
    ],
    [
     "A",
     "Nisam bio zauzet. Mogla si da dođeš.",
     "I wasn't busy. You could have come."
    ],
    [
     "B",
     "Volela bih da mi je to palo na pamet.",
     "I wish I'd thought of that."
    ],
    [
     "A",
     "Sledeći put će sigurno biti bolje.",
     "The next time will surely be better."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B go to the party?",
     "a": [
      "She thought he would be busy",
      "she thought he'd be busy"
     ]
    },
    {
     "q": "Was A busy?",
     "a": [
      "No",
      "No, he wasn't"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80 to 150 words about a missed chance: what happened, what you or someone else should have done, and what you wish had been different.",
   "sub": "A good answer uses trebalo je da …, mogao / mogla sam da …, voleo / volela bih da … and, if possible, a da + perfect condition.",
   "use": [
    "trebalo je",
    "ranije",
    "palo na pamet"
   ],
   "model": [
    "Prošle subote je Tom organizovao zabavu za svoj rođendan. Bila je to odlična zabava, ali ja nisam bila tamo. Mislila sam da ću da budem zauzeta, pa sam mu rekla da ne mogu da dođem. Na kraju sam završila posao u šest i celo veče sedela sama kod kuće. Trebalo je da pozovem Toma i da mu kažem da sam slobodna. Mogla sam da dođem posle posla, makar na sat vremena. Da sam došla, upoznala bih njegovu sestru, koja živi u Australiji i koju retko viđa. Volela bih da mi je to palo na pamet ranije. Sada mogu samo da mu se izvinim i da ga pozovem na večeru.",
    "The model moves from the facts to a reproach (trebalo je da), a missed possibility (mogla sam da) and a wish (volela bih da)."
   ]
  }
 }
]);
