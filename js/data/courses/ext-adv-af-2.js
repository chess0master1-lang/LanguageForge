import { advBlock } from './_adv.js';

// Afrikaans B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_AF_2 = advBlock('af', 34, [
 {
  "level": "A1",
  "title": "Hou van, lief vir, nodig hê: liking, loving, needing",
  "goal": "Say what you like, whom you love and what you need.",
  "can": [
   "I can say what I like: Ek hou van boontjies.",
   "I can say whom I love: Ek is lief vir my ma; Ek hou van jou.",
   "I can say what we need: Ons het geld nodig."
  ],
  "words": [
   [
    "hou van",
    "like, love",
    "phrase"
   ],
   [
    "lief",
    "dear, fond (of)",
    "adj"
   ],
   [
    "nodig",
    "necessary, needed",
    "adj"
   ],
   [
    "boontjies",
    "beans",
    "n"
   ],
   [
    "preie",
    "leeks",
    "n"
   ],
   [
    "ham",
    "ham",
    "n"
   ],
   [
    "eiers",
    "eggs",
    "n"
   ],
   [
    "geld",
    "money",
    "n"
   ],
   [
    "reëls",
    "rules",
    "n"
   ],
   [
    "klante",
    "customers",
    "n"
   ],
   [
    "jou",
    "you (object)",
    "pron"
   ]
  ],
  "grammar": {
   "title": "Liking and needing: hou van, lief vir, nodig hê",
   "summary": "Afrikaans likes with hou van, loves with lief vir, and needs with nodig hê: Ek hou van boontjies.",
   "body": [
    "To say you like something, use **hou van** plus the thing: **Ek hou van boontjies** (“I like beans”), **Ek hou van preie** (“I like leeks”), **Hy hou van ham en eiers** (“He likes ham and eggs”). The same phrase can mean “love” for a person: **Ek hou van jou** is glossed “I love you”.",
    "The other way to say “love” is **lief vir** after the verb is: **Ek is lief vir jou** (“I love you”), **Ek is lief vir my ma** (“I love my mum”), **Ons is lief vir ons klante** (“We love our customers”). A third pattern puts lief after het: **Sy het hom lief** (“She loves him”).",
    "To say what is needed, put **nodig** after the object with het: **Ons het geld nodig** (“We need money”) and **Ons het reëls nodig!** (“We need rules!”). The verb het comes first and nodig closes the clause."
   ],
   "ex": [
    [
     "Ek hou van boontjies.",
     "I like beans."
    ],
    [
     "Hy hou van ham en eiers.",
     "He likes ham and eggs."
    ],
    [
     "Ek is lief vir jou.",
     "I love you."
    ],
    [
     "Ek is lief vir my ma.",
     "I love my mum."
    ],
    [
     "Sy het hom lief.",
     "She loves him."
    ],
    [
     "Ons het geld nodig.",
     "We need money."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: I like beans.",
     [
      "Ek hou van boontjies."
     ]
    ],
    [
     "Say in Afrikaans: He likes ham and eggs.",
     [
      "Hy hou van ham en eiers."
     ]
    ],
    [
     "Say in Afrikaans: I love my mum.",
     [
      "Ek is lief vir my ma."
     ]
    ],
    [
     "Say in Afrikaans: She loves him.",
     [
      "Sy het hom lief."
     ]
    ],
    [
     "Say in Afrikaans: We need money.",
     [
      "Ons het geld nodig."
     ]
    ],
    [
     "Say in Afrikaans: We need rules!",
     [
      "Ons het reëls nodig!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Waarvan hou jy?",
   "lines": [
    [
     "A",
     "Is jou ma tuis?",
     "Is your mum at home?"
    ],
    [
     "B",
     "Ek is lief vir my ma.",
     "I love my mum."
    ],
    [
     "A",
     "Hy hou van ham en eiers.",
     "He likes ham and eggs."
    ],
    [
     "B",
     "Ek hou van boontjies.",
     "I like beans."
    ],
    [
     "A",
     "Ek hou van preie.",
     "I like leeks."
    ],
    [
     "B",
     "Ons het geld nodig.",
     "We need money."
    ],
    [
     "A",
     "Ons het reëls nodig!",
     "We need rules!"
    ],
    [
     "B",
     "Ek hou van jou.",
     "I love you."
    ]
   ],
   "qs": [
    {
     "q": "Whom does B love?",
     "a": [
      "her mum",
      "my mum"
     ]
    },
    {
     "q": "What does B like?",
     "a": [
      "beans"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short sentences in Afrikaans saying what food you like, whom you love and what you need. Use hou van, lief vir and nodig.",
   "sub": "Includes hou van with a food, lief vir with a person, and nodig after het.",
   "use": [
    "hou van",
    "lief",
    "nodig"
   ],
   "model": [
    "Ek hou van boontjies. Ek hou van preie. Ek is lief vir my ma. Ons het geld nodig. Ek hou van jou.",
    "The model likes foods, loves a person and states a need with nodig."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Register: jy, u and julle",
  "goal": "Choose jy, u or julle and add asseblief to ask for things appropriately.",
  "can": [
   "I can ask a friend Het jy my sleutel gesien? and a respected person Het u 'n oomblik?",
   "I can ask a group Is julle moeg?",
   "I can add asseblief to a request."
  ],
  "words": [
   [
    "u",
    "you (polite)",
    "pron"
   ],
   [
    "jy",
    "you (informal)",
    "pron"
   ],
   [
    "julle",
    "you (plural)",
    "pron"
   ],
   [
    "oomblik",
    "moment",
    "n"
   ],
   [
    "vergewe",
    "forgive",
    "verb"
   ],
   [
    "rekening",
    "bill",
    "n"
   ],
   [
    "sleutel",
    "key",
    "n"
   ],
   [
    "gesien",
    "seen",
    "verb"
   ],
   [
    "biere",
    "beers",
    "n"
   ]
  ],
  "grammar": {
   "title": "Register: informal jy, polite u",
   "summary": "Afrikaans says jy to friends and u to respected people: Het jy 'n pen by jou? against Het u 'n oomblik?",
   "body": [
    "The informal “you” is **jy** (object **jou**): **Het jy 'n pen by jou?** (“Do you have a pen on you?”), **Is jy moeg?** (“Are you tired?”), **Ek is lief vir jou** (“I love you”). It is the form for friends, family and peers.",
    "The polite “you” is **u**, often capitalised when it is the object: **Het u 'n oomblik?** (“Have you got a moment?”) and **Ek dink aan U** (“I’m thinking of you”). The verb does not change, only the pronoun: compare Het jy … with Het u ….",
    "For more than one person use **julle**: **Is julle moeg?** is “Are you tired?” addressed to a group, against **Is jy moeg?** to one person; also **Wat doen julle?** (“What’re you doing?”).",
    "Politeness is also carried by **asseblief** (“please”), which can stand early or late: **Lees asseblief hierdie boek** (“Please read this book”), **Die rekening asseblief** (“The check, please”), **Asseblief, vergewe my** (“Please, forgive me”)."
   ],
   "ex": [
    [
     "Het jy 'n pen by jou?",
     "Do you have a pen on you?"
    ],
    [
     "Het u 'n oomblik?",
     "Have you got a moment?"
    ],
    [
     "Is jy moeg?",
     "Are you tired?"
    ],
    [
     "Is julle moeg?",
     "Are you tired?"
    ],
    [
     "Ek dink aan U.",
     "I'm thinking of you."
    ],
    [
     "Die rekening asseblief.",
     "The check, please."
    ]
   ],
   "drills": [
    [
     "Ask a friend in Afrikaans: Do you have a pen on you?",
     [
      "Het jy 'n pen by jou?"
     ]
    ],
    [
     "Ask a respected person in Afrikaans: Have you got a moment?",
     [
      "Het u 'n oomblik?"
     ]
    ],
    [
     "Ask one friend in Afrikaans: Are you tired?",
     [
      "Is jy moeg?"
     ]
    ],
    [
     "Ask a group in Afrikaans: Are you tired?",
     [
      "Is julle moeg?"
     ]
    ],
    [
     "Say in Afrikaans: The check, please.",
     [
      "Die rekening asseblief."
     ]
    ],
    [
     "Say in Afrikaans: Please, forgive me.",
     [
      "Asseblief, vergewe my."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Met jy en u",
   "lines": [
    [
     "A",
     "Het jy my sleutel gesien?",
     "Have you seen my key?"
    ],
    [
     "B",
     "Is jy moeg?",
     "Are you tired?"
    ],
    [
     "A",
     "Het u 'n oomblik?",
     "Have you got a moment?"
    ],
    [
     "B",
     "Wat doen julle?",
     "What're you doing?"
    ],
    [
     "A",
     "Twee biere, asseblief!",
     "Two beers, please."
    ],
    [
     "B",
     "Die rekening asseblief.",
     "The check, please."
    ],
    [
     "A",
     "Asseblief, vergewe my.",
     "Please, forgive me."
    ],
    [
     "B",
     "Ek is lief vir jou.",
     "I love you."
    ]
   ],
   "qs": [
    {
     "q": "Which question is polite?",
     "a": [
      "het u 'n oomblik",
      "have you got a moment"
     ]
    },
    {
     "q": "What does A order?",
     "a": [
      "two beers"
     ]
    }
   ]
  },
  "text": {
   "title": "Drie maniere om te vra",
   "kind": "Story",
   "paras": [
    [
     "Is jy moeg? Het jy my sleutel gesien?",
     "Are you tired? Have you seen my key?"
    ],
    [
     "Het u 'n oomblik? Asseblief, vergewe my.",
     "Have you got a moment? Please, forgive me."
    ],
    [
     "Twee biere, asseblief! Die rekening asseblief.",
     "Two beers, please. The check, please."
    ]
   ],
   "qs": [
    {
     "q": "Which paragraph is polite?",
     "a": [
      "the second one"
     ]
    },
    {
     "q": "What does the speaker order in the last paragraph?",
     "a": [
      "two beers"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short set of lines in Afrikaans: ask a friend whether he is tired, then ask a respected person politely whether they have a moment, apologise with asseblief, and ask for the bill.",
   "sub": "Uses jy with the friend, u with the respected person and asseblief in the request.",
   "use": [
    "jy",
    "u"
   ],
   "model": [
    "Is jy moeg? Het u 'n oomblik? Asseblief, vergewe my. Ek dink aan U. Twee biere, asseblief! Die rekening asseblief.",
    "The model uses jy for the friend, u for the respected person and asseblief for politeness."
   ]
  },
  "situations": [
   {
    "prompt": "You stop an elderly stranger in the street and ask whether they have a moment.",
    "criteria": [
     "Uses the polite pronoun u",
     "Does not use jy"
    ],
    "model": [
     "Het u 'n oomblik?",
     "Have you got a moment?"
    ],
    "evidence": [
     "Het jy 'n pen by jou?",
     "Do you have a pen on you?"
    ]
   },
   {
    "prompt": "You ask your close friend whether she has seen your key.",
    "criteria": [
     "Uses the informal jy",
     "Does not use the polite u"
    ],
    "model": [
     "Het jy my sleutel gesien?",
     "Have you seen my key?"
    ],
    "evidence": [
     "Het u 'n oomblik?",
     "Have you got a moment?"
    ]
   },
   {
    "prompt": "You speak to two friends and ask whether they are tired.",
    "criteria": [
     "Uses julle",
     "Does not use jy"
    ],
    "model": [
     "Is julle moeg?",
     "Are you tired?"
    ],
    "evidence": [
     "Is jy moeg?",
     "Are you tired?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: blunt and softened remarks, dis and dit is",
  "goal": "Soften a disagreement with Volgens my and Ek sou nie … wees nie, and recognise the contraction dis.",
  "can": [
   "I can soften: Volgens my is jy verkeerd.",
   "I can hedge: Ek sou nie te seker wees daaroor nie.",
   "I can tell the spoken Dis goed from the full Dit is."
  ],
  "words": [
   [
    "volgens",
    "according to",
    "prep"
   ],
   [
    "verkeerd",
    "wrong",
    "adj"
   ],
   [
    "dom",
    "stupid",
    "adj"
   ],
   [
    "beter",
    "better",
    "adj"
   ],
   [
    "stilbly",
    "stay quiet",
    "verb"
   ],
   [
    "seker",
    "sure",
    "adj"
   ],
   [
    "daaroor",
    "about that",
    "adv"
   ],
   [
    "dis",
    "it is (spoken)",
    "phrase"
   ],
   [
    "advies",
    "advice",
    "n"
   ],
   [
    "regtig",
    "really",
    "adv"
   ],
   [
    "hoor",
    "hear",
    "verb"
   ],
   [
    "voel",
    "feel",
    "verb"
   ]
  ],
  "grammar": {
   "title": "Register: blunt versus softened remarks",
   "summary": "Compare the blunt Jy is dom with the softened Volgens my is jy verkeerd.",
   "body": [
    "Blunt Afrikaans states the judgement directly: **Jy is dom** (“You are stupid”), **Jy beter stilbly** (“You better shut up”). Nothing in the sentence cushions the remark; use such forms only among close friends, if at all.",
    "To disagree politely, frame the view as your own: **Volgens my is jy verkeerd** (“In my opinion, you’re wrong”). The conditional adds distance: **Ek sou nie te seker wees daaroor nie** (“I wouldn’t be too sure about that”).",
    "Everyday speech also contracts **dit is** to **dis**: **Dis goed om dit te hoor** (“It’s nice to hear that”) and **Dis die beste wat daar is** (“It’s the best there is”). The full form appears in the same meaning: **Dit is hoe ek oor hulle voel** (“That’s how I feel about them”). Dis suits speech and informal messages; dit is suits careful writing.",
    "Warm feedback is softened with intensifiers: **Jou advies het regtig baie gehelp** (“Your advice has been really helpful”)."
   ],
   "ex": [
    [
     "Jy is dom.",
     "You are stupid."
    ],
    [
     "Volgens my is jy verkeerd.",
     "In my opinion, you're wrong."
    ],
    [
     "Jy beter stilbly.",
     "You better shut up."
    ],
    [
     "Ek sou nie te seker wees daaroor nie.",
     "I wouldn't be too sure about that."
    ],
    [
     "Dis goed om dit te hoor.",
     "It's nice to hear that."
    ],
    [
     "Dit is hoe ek oor hulle voel.",
     "That's how I feel about them."
    ]
   ],
   "drills": [
    [
     "Disagree politely in Afrikaans: In my opinion, you’re wrong.",
     [
      "Volgens my is jy verkeerd."
     ]
    ],
    [
     "Hedge in Afrikaans: I wouldn’t be too sure about that.",
     [
      "Ek sou nie te seker wees daaroor nie."
     ]
    ],
    [
     "Say in spoken Afrikaans: It’s nice to hear that.",
     [
      "Dis goed om dit te hoor."
     ]
    ],
    [
     "Say in fuller Afrikaans: That’s how I feel about them.",
     [
      "Dit is hoe ek oor hulle voel."
     ]
    ],
    [
     "Say bluntly in Afrikaans: You better shut up.",
     [
      "Jy beter stilbly."
     ]
    ],
    [
     "Say in Afrikaans: Your advice has been really helpful.",
     [
      "Jou advies het regtig baie gehelp."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sag praat",
   "lines": [
    [
     "A",
     "Jy is dom.",
     "You are stupid."
    ],
    [
     "B",
     "Volgens my is jy verkeerd.",
     "In my opinion, you're wrong."
    ],
    [
     "A",
     "Ek sou nie te seker wees daaroor nie.",
     "I wouldn't be too sure about that."
    ],
    [
     "B",
     "Jou advies het regtig baie gehelp.",
     "Your advice has been really helpful."
    ],
    [
     "A",
     "Dis goed om dit te hoor.",
     "It's nice to hear that."
    ],
    [
     "B",
     "Dit is hoe ek oor hulle voel.",
     "That's how I feel about them."
    ]
   ],
   "qs": [
    {
     "q": "How does B answer the blunt remark?",
     "a": [
      "in my opinion you are wrong"
     ]
    },
    {
     "q": "What does B say about the advice?",
     "a": [
      "it was really helpful"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A colleague whose judgement you doubt has made a claim in a meeting and you disagree courteously.",
    "criteria": [
     "Frames the view as your own with Volgens my",
     "Does not use the blunt Jy is dom"
    ],
    "model": [
     "Volgens my is jy verkeerd.",
     "In my opinion, you're wrong."
    ],
    "evidence": [
     "Jy is dom.",
     "You are stupid."
    ]
   },
   {
    "prompt": "A friend at a restaurant tells you good news and you answer warmly in everyday speech.",
    "criteria": [
     "Uses the contraction Dis",
     "Mentions hear or good"
    ],
    "model": [
     "Dis goed om dit te hoor.",
     "It's nice to hear that."
    ],
    "evidence": [
     "Dit is hoe ek oor hulle voel.",
     "That's how I feel about them."
    ]
   },
   {
    "prompt": "A stranger asks if you are certain about their plan and you want to express caution politely.",
    "criteria": [
     "Uses Ek sou nie",
     "Does not use an order like Jy beter"
    ],
    "model": [
     "Ek sou nie te seker wees daaroor nie.",
     "I wouldn't be too sure about that."
    ],
    "evidence": [
     "Ek sou nie te seker wees daaroor nie.",
     "I wouldn't be too sure about that."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Dit blyk dat: reporting and attribution",
  "goal": "Report a claim without vouching for it, using dit blyk dat, dit wil voorkom asof, na beweringe and dit word berig dat.",
  "can": [
   "I can say Dit blyk dat hy die geheim ken.",
   "I can say Dit wil voorkom asof …",
   "I can attribute with na beweringe and Dit word berig dat …"
  ],
  "words": [
   [
    "blyk",
    "appears, seems",
    "verb"
   ],
   [
    "voorkom",
    "appear",
    "verb"
   ],
   [
    "beweringe",
    "allegations",
    "n"
   ],
   [
    "berig",
    "report",
    "n"
   ],
   [
    "geheim",
    "secret",
    "n"
   ],
   [
    "krediet",
    "credit",
    "n"
   ],
   [
    "opgebruik",
    "used up",
    "adj"
   ],
   [
    "skare",
    "crowd",
    "n"
   ],
   [
    "voertuig",
    "vehicle",
    "n"
   ],
   [
    "plundering",
    "looting",
    "n"
   ],
   [
    "wydverspreide",
    "widespread",
    "adj"
   ],
   [
    "oornag",
    "overnight",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reporting and attribution: blyk, voorkom, na beweringe, berig",
   "summary": "Afrikaans reports with distance: Dit blyk dat hy die geheim ken.",
   "body": [
    "**Dit blyk dat** (“it appears that”) introduces a conclusion that rests on evidence: **Dit blyk dat hy die geheim ken** (“It seems that he knows the secret”). The dat clause keeps the verb at the end.",
    "**Dit wil voorkom asof** (“it seems as if”) is more tentative: **Dit wil voorkom asof die krediet vir my voorafbetaalde foon opgebruik is** (“It seems that the credit for my prepaid mobile phone account has run out”).",
    "To pass on an unproven claim, use **na beweringe** (“allegedly”): **Die man het na beweringe met ‘n drie-wiel voertuig, gewapen met plofstof, in ‘n skare in bestuur** (“The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd”). News style also uses **Dit word berig dat …** (“It is reported that …”), as in **Dit word berig dat wydverspreide plundering oornag aangehou het …**.",
    "These frames let a writer or speaker avoid vouching for the claim itself."
   ],
   "ex": [
    [
     "Dit blyk dat hy die geheim ken.",
     "It seems that he knows the secret."
    ],
    [
     "Dit wil voorkom asof die krediet vir my voorafbetaalde foon opgebruik is.",
     "It seems that the credit for my prepaid mobile phone account has run out."
    ],
    [
     "Die man het na beweringe met ‘n drie-wiel voertuig, gewapen met plofstof, in ‘n skare in bestuur.",
     "The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd."
    ],
    [
     "Dit word berig dat wydverspreide plundering oornag aangehou het, aangesien wetstoepassingbeamptees nie op die toneel was op Bishkek se strate nie.",
     "Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets."
    ]
   ],
   "drills": [
    [
     "Say in Afrikaans: It seems that he knows the secret.",
     [
      "Dit blyk dat hy die geheim ken."
     ]
    ],
    [
     "Say in Afrikaans: It seems that the credit for my prepaid mobile phone account has run out.",
     [
      "Dit wil voorkom asof die krediet vir my voorafbetaalde foon opgebruik is."
     ]
    ],
    [
     "Say in Afrikaans: The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd.",
     [
      "Die man het na beweringe met ‘n drie-wiel voertuig, gewapen met plofstof, in ‘n skare in bestuur."
     ]
    ],
    [
     "Say in Afrikaans: Maybe it’s true.",
     [
      "Miskien is dit waar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is dit waar?",
   "lines": [
    [
     "A",
     "Dit blyk dat hy die geheim ken.",
     "It seems that he knows the secret."
    ],
    [
     "B",
     "Weet jy wat hulle gesê het?",
     "Do you know what they said?"
    ],
    [
     "A",
     "Dit wil voorkom asof die krediet vir my voorafbetaalde foon opgebruik is.",
     "It seems that the credit for my prepaid mobile phone account has run out."
    ],
    [
     "B",
     "Is dit waar?",
     "Is it true?"
    ],
    [
     "A",
     "Miskien is dit waar.",
     "Maybe it's true."
    ],
    [
     "B",
     "Dalk is hy besig.",
     "Maybe he's busy."
    ]
   ],
   "qs": [
    {
     "q": "What does it seem that he knows?",
     "a": [
      "the secret"
     ]
    },
    {
     "q": "What might be true?",
     "a": [
      "maybe the claim"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short text (100–130 words) in Afrikaans reporting rumours without vouching for them: say that it appears someone knows a secret, that it seems a phone credit has run out, that a man allegedly drove into a crowd, and that perhaps it is true.",
   "sub": "Uses dit blyk dat, dit wil voorkom asof and na beweringe, then ends with a hedge.",
   "use": [
    "blyk",
    "geheim",
    "krediet"
   ],
   "model": [
    "Daar is vandag baie stories in ons straat, en ek weet nie of hulle waar is nie. Dit blyk dat ons buurman die geheim van die verlore geld ken, maar hy wil niks sê nie. Ek wou hom bel om hom daaroor te vra. Dit wil egter voorkom asof die krediet vir my voorafbetaalde foon opgebruik is. Volgens 'n ander gerug het 'n man gisteraand na beweringe met sy motor in 'n skare ingery. Daar word gesê dat niemand ernstig beseer is nie, maar die polisie het dit nog nie bevestig nie. Die man het glo beheer oor sy motor verloor. Miskien is dit waar, maar miskien is dit net 'n storie. Ek sal eers môre se koerant lees voordat ek iets glo.",
    "The model attributes each claim with a distancing frame (dit blyk dat, dit wil voorkom asof, na beweringe, daar word gesê, glo) and ends with a hedge. The rumours are invented."
   ]
  }
 }
]);
