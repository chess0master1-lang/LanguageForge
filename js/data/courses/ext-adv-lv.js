import { advBlock } from './_adv.js';

// Latvian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LV = advBlock('lv', 28, [
 {
  "level": "A2",
  "title": "Labāks par …: comparing",
  "goal": "Compare people and things with -āks / -āka, par and nekā.",
  "can": [
   "Say Tu esi gudrāks par Tomu and Mamma ir vecāka par tēti",
   "Compare with nekā: Toms apēda divreiz vairāk nekā es",
   "Use labāk, sliktāk and vairāk"
  ],
  "words": [
   [
    "gudrāks",
    "smarter",
    "adj"
   ],
   [
    "vecāka",
    "older (feminine)",
    "adj"
   ],
   [
    "svarīgāka",
    "more important (feminine)",
    "adj"
   ],
   [
    "labāks",
    "better",
    "adj"
   ],
   [
    "labāk",
    "better (adverb)",
    "adv"
   ],
   [
    "sliktāk",
    "worse (adverb)",
    "adv"
   ],
   [
    "vairāk",
    "more",
    "adv"
   ],
   [
    "nekā",
    "than",
    "conj"
   ],
   [
    "divreiz",
    "twice",
    "adv"
   ],
   [
    "veselība",
    "health",
    "n"
   ],
   [
    "mamma",
    "mom",
    "n"
   ],
   [
    "lielākā",
    "the largest (feminine)",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Comparing: -āks, par and nekā",
   "summary": "Add -āk- to an adjective and use par for than: Tu esi gudrāks par Tomu (You're smarter than Tom).",
   "body": [
    "The comparative of an adjective is made with **-āk-** before the ending: **-āks** for a masculine word, **-āka** for a feminine one. A man is **gudrāks** in \"Tu esi gudrāks par Tomu\" (You're smarter than Tom), while **mamma** is feminine, so she is **vecāka** in \"Mamma ir vecāka par tēti\" (Mom is older than Dad).",
    "The commonest way to say than is **par** with the accusative: **par Tomu**, **par tēti**, **par bagātību** in \"Veselība ir svarīgāka par bagātību\" (Health is more important than wealth), **par mani** in \"Tu par mani esi labāka\" (You are better than me).",
    "You can also say than with **nekā**. After nekā the compared item stands in the same case as the thing it is compared with: in \"Toms apēda divreiz vairāk nekā es\" (Tom ate twice as much as me), **es** matches the subject Toms; in \"Mums maksā labāk nekā daudziem cilvēkiem\" (We get paid better than a lot of people do), **daudziem cilvēkiem** matches the dative **mums**.",
    "Adverbs compare too: **labāk** (better), **sliktāk** (worse), **vairāk** (more), as in \"Varētu būt sliktāk\" (It could be worse) and \"Gaidīju vairāk\" (I expected more). For the most, the course corpus shows the definite form **lielākā** (the largest) in \"Jupiters ir lielākā Saules sistēmas planēta\" and **visvairāk** (the most) in \"Somijā ir visvairāk saunu uz vienu iedzīvotāju\"."
   ],
   "ex": [
    [
     "Tu esi gudrāks par Tomu.",
     "You're smarter than Tom."
    ],
    [
     "Mamma ir vecāka par tēti.",
     "Mom is older than Dad."
    ],
    [
     "Veselība ir svarīgāka par bagātību.",
     "Health is more important than wealth."
    ],
    [
     "Toms apēda divreiz vairāk nekā es.",
     "Tom ate twice as much as me."
    ],
    [
     "Varētu būt sliktāk.",
     "It could be worse."
    ],
    [
     "Jupiters ir lielākā Saules sistēmas planēta.",
     "Jupiter is the largest planet in the Solar System."
    ]
   ],
   "drills": [
    [
     "Say in Latvian: Mom is older than Dad.",
     [
      "Mamma ir vecāka par tēti."
     ]
    ],
    [
     "Say in Latvian, to a man: You're smarter than Tom.",
     [
      "Tu esi gudrāks par Tomu."
     ]
    ],
    [
     "Say in Latvian: Health is more important than wealth.",
     [
      "Veselība ir svarīgāka par bagātību."
     ]
    ],
    [
     "Say in Latvian: It could be worse.",
     [
      "Varētu būt sliktāk."
     ]
    ],
    [
     "Say in Latvian, using nekā: Tom ate twice as much as me.",
     [
      "Toms apēda divreiz vairāk nekā es."
     ]
    ],
    [
     "Ask in Latvian: Is there a better way?",
     [
      "Vai ir labāks veids?"
     ]
    ]
   ],
   "mistake": [
    "Tu esi gudrāks par Toms.",
    "Tu esi gudrāks par Tomu.",
    "par meaning than takes the accusative, so Toms becomes Tomu."
   ]
  },
  "dialogue": {
   "title": "Is there a better way?",
   "lines": [
    [
     "A",
     "Vai ir labāks veids?",
     "Is there a better way?"
    ],
    [
     "B",
     "Varētu būt sliktāk.",
     "It could be worse."
    ],
    [
     "A",
     "Gaidīju vairāk.",
     "I expected more."
    ],
    [
     "B",
     "Mums maksā labāk nekā daudziem cilvēkiem.",
     "We get paid better than a lot of people do."
    ],
    [
     "A",
     "Tev ir taisnība.",
     "You are right."
    ],
    [
     "B",
     "Veselība ir svarīgāka par bagātību.",
     "Health is more important than wealth."
    ],
    [
     "A",
     "Tas ir labāk.",
     "That feels better."
    ]
   ],
   "qs": [
    {
     "q": "What does B say could be the case?",
     "a": [
      "It could be worse",
      "Things could be worse"
     ]
    },
    {
     "q": "What does B say is more important than wealth?",
     "a": [
      "Health"
     ]
    }
   ]
  },
  "text": {
   "title": "My family",
   "kind": "Story",
   "paras": [
    [
     "Es dzīvoju netālu no parka. Mamma ir vecāka par tēti. Mans vectēvs bija dedzīgs pastmarku kolekcionārs.",
     "I live near a park. Mom is older than Dad. My grandpa was an avid collector of stamps."
    ],
    [
     "Katru vasaru es dodos uz laukiem. Es parasti ceļos agri. Veselība ir svarīgāka par bagātību.",
     "Every summer I go to the countryside. I usually get up early. Health is more important than wealth."
    ],
    [
     "Mans vīrs ir ļoti labs pavārs. Toms apēda divreiz vairāk nekā es. Tas bija ļoti labi.",
     "My husband is a very good cook. Tom ate twice as much as me. It was very good."
    ]
   ],
   "qs": [
    {
     "q": "Who is older, Mom or Dad?",
     "a": [
      "Mom",
      "Mom is older"
     ]
    },
    {
     "q": "What did the narrator's grandpa collect?",
     "a": [
      "Stamps"
     ]
    },
    {
     "q": "Who ate twice as much as the narrator?",
     "a": [
      "Tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph comparing people in your family or among your friends: who is older, who is smarter, who eats more, and what matters more to you.",
   "sub": "A good answer makes at least three comparisons, using -āks / -āka with par and at least one comparison with nekā.",
   "use": [
    "vecāka",
    "svarīgāka",
    "nekā"
   ],
   "model": [
    "Es dzīvoju pilsētā. Mamma ir vecāka par tēti. Toms apēda divreiz vairāk nekā es. Veselība ir svarīgāka par bagātību. Mums maksā labāk nekā daudziem cilvēkiem.",
    "The model mixes par and nekā and makes the comparative agree with a feminine noun (mamma, veselība)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Toms teica, ka …: reporting speech",
  "goal": "Report what someone said or asked with ka, vai and question words.",
  "can": [
   "Report statements with teica, ka … and saka, ka …",
   "Report yes / no questions with vai and open questions with kā, ko, kas"
  ],
  "words": [
   [
    "teica",
    "said",
    "v"
   ],
   [
    "saka",
    "says",
    "v"
   ],
   [
    "pateikt",
    "to tell",
    "v"
   ],
   [
    "parunāt",
    "to have a talk",
    "v"
   ],
   [
    "jautāju",
    "I'm asking",
    "v"
   ],
   [
    "viedokli",
    "opinion (accusative)",
    "n"
   ],
   [
    "brīnījās",
    "wondered",
    "v"
   ],
   [
    "domāja",
    "meant, thought",
    "v"
   ],
   [
    "neviens",
    "nobody",
    "n"
   ],
   [
    "nezina",
    "doesn't know",
    "v"
   ],
   [
    "uzvarēt",
    "to win",
    "v"
   ],
   [
    "eksistē",
    "exists",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported speech: ka, vai and question words",
   "summary": "Report a statement with a comma and ka: Toms teica, ka grib uzvarēt (Tom said that he wants to win).",
   "body": [
    "To report what someone said, put a verb of saying, a comma and **ka** (that) before the reported words: \"Toms teica, ka grib uzvarēt\" (Tom said that he wants to win). The present form **saka** works the same way: \"Toms saka, ka viņš nemazgā matus katru dienu\" (Tom says that he doesn't wash his hair every day).",
    "In the attested examples the reported verb keeps the form of the original words even after past **teica**: Tom's **grib** stays present above, and in \"Viņš man teica, ka vajag parunāt\" (He told me he needed to talk) the present **vajag** stays too. A conditional stays conditional: \"Viņš teica, ka varētu to izdarīt\" (He said he could do it).",
    "A reported yes / no question is introduced by **vai** (whether, if): \"Nezinu, vai viņa eksistē\" (I don't know if she exists). This is the same vai that opens a direct question.",
    "A reported open question keeps its question word after the comma: **kā** in \"Neviens nezina, kā es jūtos\" (Nobody knows how I feel), **ko** in \"Toms brīnījās, ko Mērija ar to domāja\" (Tom wondered what Mary meant), **kas** in \"Vai tu varētu man pateikt, kas man jādara?\" (Could you tell me what I should do?)."
   ],
   "ex": [
    [
     "Toms teica, ka grib uzvarēt.",
     "Tom said that he wants to win."
    ],
    [
     "Viņš teica, ka varētu to izdarīt.",
     "He said he could do it."
    ],
    [
     "Viņš man teica, ka vajag parunāt.",
     "He told me he needed to talk."
    ],
    [
     "Nezinu, vai viņa eksistē.",
     "I don't know if she exists."
    ],
    [
     "Neviens nezina, kā es jūtos.",
     "Nobody knows how I feel."
    ],
    [
     "Toms brīnījās, ko Mērija ar to domāja.",
     "Tom wondered what Mary meant."
    ]
   ],
   "drills": [
    [
     "Say in Latvian: Tom said that he wants to win.",
     [
      "Toms teica, ka grib uzvarēt."
     ]
    ],
    [
     "Say in Latvian: He said he could do it.",
     [
      "Viņš teica, ka varētu to izdarīt."
     ]
    ],
    [
     "Say in Latvian: He told me he needed to talk.",
     [
      "Viņš man teica, ka vajag parunāt."
     ]
    ],
    [
     "Say in Latvian: I don't know if she exists.",
     [
      "Nezinu, vai viņa eksistē.",
      "Es nezinu, vai viņa eksistē."
     ]
    ],
    [
     "Say in Latvian: Nobody knows how I feel.",
     [
      "Neviens nezina, kā es jūtos."
     ]
    ],
    [
     "Say in Latvian: Tom wondered what Mary meant.",
     [
      "Toms brīnījās, ko Mērija ar to domāja."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What did he say?",
   "lines": [
    [
     "A",
     "Kur tu biji?",
     "Where were you?"
    ],
    [
     "B",
     "Viņš man teica, ka vajag parunāt.",
     "He told me he needed to talk."
    ],
    [
     "A",
     "Ko tu ar to domā?",
     "What do you mean by that?"
    ],
    [
     "B",
     "Toms teica, ka grib uzvarēt.",
     "Tom said that he wants to win."
    ],
    [
     "A",
     "Es to nezināju.",
     "I didn't know that."
    ],
    [
     "B",
     "Viņš teica, ka varētu to izdarīt.",
     "He said he could do it."
    ],
    [
     "A",
     "Es jautāju tavu viedokli.",
     "I'm asking your opinion."
    ],
    [
     "B",
     "Vai tu varētu man pateikt, kas man jādara?",
     "Could you tell me what I should do?"
    ]
   ],
   "qs": [
    {
     "q": "What did Tom say he wants?",
     "a": [
      "To win",
      "He wants to win"
     ]
    },
    {
     "q": "Did A know about Tom's plan?",
     "a": [
      "No"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Esmu bijis …: experiences and results",
  "goal": "Talk about what has or has not happened yet with the perfect tense.",
  "can": [
   "Use esmu bijis, esam redzējuši, ir ietekmējis",
   "Say not yet with vēl nav and vēl neesmu"
  ],
  "words": [
   [
    "bijis",
    "been",
    "v"
   ],
   [
    "pacietīgs",
    "patient",
    "adj"
   ],
   [
    "redzējuši",
    "seen (plural)",
    "v"
   ],
   [
    "ietekmējis",
    "affected",
    "v"
   ],
   [
    "atgriezies",
    "come back",
    "v"
   ],
   [
    "samaksājis",
    "paid",
    "v"
   ],
   [
    "pieradusi",
    "got used to (feminine)",
    "v"
   ],
   [
    "nosauļojies",
    "tanned",
    "v"
   ],
   [
    "beidzot",
    "finally",
    "adv"
   ],
   [
    "vēl",
    "yet, still",
    "adv"
   ],
   [
    "katru vasaru",
    "every summer",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "The perfect: esmu bijis, vēl nav",
   "summary": "The perfect is būt plus a past participle: Esmu bijis pacietīgs (I've been patient).",
   "body": [
    "The perfect tense is the present of **būt** (esmu, esi, ir, esam …) plus a past active participle. A man says \"Esmu bijis pacietīgs\" (I've been patient); \"Tas mūs ir ietekmējis\" (It has affected us) uses **ir** with **ietekmējis**.",
    "The participle agrees with the subject. Masculine singular ends in **-is** (bijis, samaksājis); a woman says **-usi**, as in \"Beidzot esmu pieradusi šeit dzīvot\" (I've finally gotten used to living here); with a plural subject it is **-uši**: \"Mēs to visu esam redzējuši\" (We've seen it all).",
    "Reflexive verbs keep their **-ies** in the participle: **atgriezies** in \"Toms vēl nav atgriezies\" (Tom isn't back yet) and **nosauļojies** in \"Esmu nosauļojies\" (I have tanned).",
    "To say not yet, negate būt (**neesmu**, **nav**) and add **vēl**: \"Es vēl neesmu samaksājis\" (I haven't paid yet). To ask about experience, use **kādreiz** (ever): \"Vai kāds tev kādreiz ir teicis, cik skaists tu esi?\" (Has anyone ever told you how beautiful you are?)."
   ],
   "ex": [
    [
     "Esmu bijis pacietīgs.",
     "I've been patient."
    ],
    [
     "Mēs to visu esam redzējuši.",
     "We've seen it all."
    ],
    [
     "Tas mūs ir ietekmējis.",
     "It has affected us."
    ],
    [
     "Toms vēl nav atgriezies.",
     "Tom isn't back yet."
    ],
    [
     "Es vēl neesmu samaksājis.",
     "I haven't paid yet."
    ],
    [
     "Beidzot esmu pieradusi šeit dzīvot.",
     "I've finally gotten used to living here."
    ]
   ],
   "drills": [
    [
     "Say in Latvian, as a man: I've been patient.",
     [
      "Esmu bijis pacietīgs.",
      "Es esmu bijis pacietīgs."
     ]
    ],
    [
     "Say in Latvian: We've seen it all.",
     [
      "Mēs to visu esam redzējuši."
     ]
    ],
    [
     "Say in Latvian: It has affected us.",
     [
      "Tas mūs ir ietekmējis."
     ]
    ],
    [
     "Say in Latvian: Tom isn't back yet.",
     [
      "Toms vēl nav atgriezies."
     ]
    ],
    [
     "Say in Latvian, as a man: I haven't paid yet.",
     [
      "Es vēl neesmu samaksājis."
     ]
    ],
    [
     "Say in Latvian, as a woman: I've finally gotten used to living here.",
     [
      "Beidzot esmu pieradusi šeit dzīvot."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Back from the countryside",
   "lines": [
    [
     "A",
     "Kur tu biji?",
     "Where were you?"
    ],
    [
     "B",
     "Katru vasaru es dodos uz laukiem. Esmu nosauļojies.",
     "Every summer I go to the countryside. I have tanned."
    ],
    [
     "A",
     "Vai Toms ir šeit?",
     "Is Tom here?"
    ],
    [
     "B",
     "Nē, Toms vēl nav atgriezies.",
     "No, Tom isn't back yet."
    ],
    [
     "A",
     "Vai tu esi samaksājis?",
     "Have you paid?"
    ],
    [
     "B",
     "Es vēl neesmu samaksājis. Ļauj man samaksāt.",
     "I haven't paid yet. Let me pay."
    ],
    [
     "A",
     "Labi. Esmu bijis pacietīgs.",
     "Fine. I've been patient."
    ],
    [
     "B",
     "Paldies. Tu vienmēr esi bijis labs draugs.",
     "Thank you. You have always been a good friend."
    ]
   ],
   "qs": [
    {
     "q": "Where does B go every summer?",
     "a": [
      "To the countryside"
     ]
    },
    {
     "q": "Has Tom come back?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tev vajadzētu …: advice and regret",
  "goal": "Give advice with vajadzētu and talk about what should have happened with vajadzēja.",
  "can": [
   "Advise with tev vajadzētu / jums vajadzētu + infinitive",
   "Regret with man to vajadzēja izdarīt and man nevajadzēja"
  ],
  "words": [
   [
    "vajadzētu",
    "should",
    "v"
   ],
   [
    "nevajadzētu",
    "shouldn't",
    "v"
   ],
   [
    "vajadzēja",
    "should have, was supposed to",
    "v"
   ],
   [
    "nevajadzēja",
    "shouldn't have",
    "v"
   ],
   [
    "agrāk",
    "earlier",
    "adv"
   ],
   [
    "mainīt",
    "to change",
    "v"
   ],
   [
    "pieeju",
    "approach (accusative)",
    "n"
   ],
   [
    "atpūsties",
    "to relax",
    "v"
   ],
   [
    "mazliet",
    "a bit",
    "adv"
   ],
   [
    "nožēloju",
    "I regret",
    "v"
   ],
   [
    "svarīgi",
    "important",
    "adj"
   ],
   [
    "šobrīd",
    "right now",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Should and should have: vajadzētu, vajadzēja",
   "summary": "Advice uses the dative with vajadzētu: Jums vajadzētu doties (You should go).",
   "body": [
    "**Vajadzētu** is the conditional of vajadzēt and gives advice. The person advised is in the dative and the action is an infinitive: \"Jums vajadzētu doties\" (You should go), \"Tev vajadzētu zināt\" (You should know).",
    "Add **varbūt** to soften advice to yourself: \"Varbūt man vajadzētu mainīt savu pieeju\" (Maybe I should change my approach). The negative is **nevajadzētu**: \"Es zinu, ka man to nevajadzētu darīt\" (I know I shouldn't do this).",
    "The past **vajadzēja** looks back at what should have happened: \"Man to vajadzēja izdarīt agrāk\" (I should have done that earlier), \"Viņam vajadzēja zināt\" (He should have known). It can also mean was supposed to: \"Toms nezināja, ko viņam vajadzēja darīt\" (Tom didn't know what he was supposed to do).",
    "**Nevajadzēja** is a regret about something done: \"Man tur nevajadzēja būt\" (I shouldn't have been there), or just \"Man nevajadzēja\" (I shouldn't have). For a present need, the course already uses **vajag**: \"Tev vajag mazliet atpūsties\" (You need to relax a bit)."
   ],
   "ex": [
    [
     "Jums vajadzētu doties.",
     "You should go."
    ],
    [
     "Varbūt man vajadzētu mainīt savu pieeju.",
     "Maybe I should change my approach."
    ],
    [
     "Es zinu, ka man to nevajadzētu darīt.",
     "I know I shouldn't do this."
    ],
    [
     "Man to vajadzēja izdarīt agrāk.",
     "I should have done that earlier."
    ],
    [
     "Viņam vajadzēja zināt.",
     "He should have known."
    ],
    [
     "Man tur nevajadzēja būt.",
     "I shouldn't have been there."
    ]
   ],
   "drills": [
    [
     "Say in Latvian, politely or to several people: You should go.",
     [
      "Jums vajadzētu doties."
     ]
    ],
    [
     "Say in Latvian: Maybe I should change my approach.",
     [
      "Varbūt man vajadzētu mainīt savu pieeju."
     ]
    ],
    [
     "Say in Latvian: I should have done that earlier.",
     [
      "Man to vajadzēja izdarīt agrāk."
     ]
    ],
    [
     "Say in Latvian: He should have known.",
     [
      "Viņam vajadzēja zināt."
     ]
    ],
    [
     "Say in Latvian: I shouldn't have been there.",
     [
      "Man tur nevajadzēja būt."
     ]
    ],
    [
     "Say in Latvian, to a friend: You need to relax a bit.",
     [
      "Tev vajag mazliet atpūsties."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A bad day",
   "lines": [
    [
     "A",
     "Es nejūtos pārāk labi.",
     "I don't feel too good."
    ],
    [
     "B",
     "Kas noticis?",
     "What happened?"
    ],
    [
     "A",
     "Es nožēloju, ka devos uz turieni. Man tur nevajadzēja būt.",
     "I regret going there. I shouldn't have been there."
    ],
    [
     "B",
     "Tev vajag mazliet atpūsties.",
     "You need to relax a bit."
    ],
    [
     "A",
     "Varbūt man vajadzētu mainīt savu pieeju.",
     "Maybe I should change my approach."
    ],
    [
     "B",
     "Tu vari atpūsties. Būs jau labi.",
     "You can relax. All will be fine."
    ],
    [
     "A",
     "Man to vajadzēja izdarīt agrāk.",
     "I should have done that earlier."
    ],
    [
     "B",
     "Tas šobrīd nav svarīgi.",
     "That's not important right now."
    ]
   ],
   "qs": [
    {
     "q": "What does A regret?",
     "a": [
      "Going there"
     ]
    },
    {
     "q": "What does B say A needs to do?",
     "a": [
      "Relax a bit",
      "Relax"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is having a hard time. Write a short message giving advice: what they should do now, and what you yourself should have done earlier in a similar situation.",
   "sub": "A good answer gives advice with vajadzētu, admits a regret with vajadzēja, and ends with encouragement.",
   "use": [
    "vajadzētu",
    "vajadzēja",
    "atpūsties"
   ],
   "model": [
    "Es zinu, ka tev iet grūti. Tev vajag mazliet atpūsties. Varbūt tev vajadzētu mainīt savu pieeju. Man to vajadzēja izdarīt agrāk. Būs jau labi.",
    "The model moves from present need (vajag) to advice (vajadzētu) to a past regret (vajadzēja)."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Joprojām, vairs, kļūt: habits and change",
  "goal": "Describe habits and how things have changed with kļūt, palikt, joprojām and vairs.",
  "can": [
   "Say Toms kļuva ļoti miegains and Mans sapnis kļuva par īstenību",
   "Use joprojām (still) and ne … vairs (no longer)",
   "Describe habits with parasti and šad tad"
  ],
  "words": [
   [
    "kļuva",
    "became, got",
    "v"
   ],
   [
    "miegains",
    "sleepy",
    "adj"
   ],
   [
    "sapnis",
    "dream",
    "n"
   ],
   [
    "īstenību",
    "reality (accusative)",
    "n"
   ],
   [
    "paliek",
    "is getting, becomes",
    "v"
   ],
   [
    "joprojām",
    "still",
    "adv"
   ],
   [
    "vairs",
    "any more",
    "adv"
   ],
   [
    "netraucē",
    "doesn't bother",
    "v"
   ],
   [
    "parasti",
    "usually",
    "adv"
   ],
   [
    "ceļos",
    "I get up",
    "v"
   ],
   [
    "agri",
    "early",
    "adv"
   ],
   [
    "šad tad",
    "occasionally",
    "adv"
   ],
   [
    "jūtīgs",
    "sensitive",
    "adj"
   ],
   [
    "troksni",
    "noise (accusative)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Becoming and staying: kļūt, palikt, joprojām, vairs",
   "summary": "Kļūt plus an adjective says what someone became: Toms kļuva ļoti miegains (Tom got very sleepy).",
   "body": [
    "**Kļūt** (past **kļuva**) means to become or get. With an adjective, the adjective stays in the nominative and agrees with the subject: \"Toms kļuva ļoti miegains\" (Tom got very sleepy).",
    "To become a thing, use **kļūt par** with the accusative: \"Mans sapnis kļuva par īstenību\" (My dream became reality). The corpus also has the perfect: \"Timbuktu\" **ir kļuvusi par metaforu** (has come to be used as a metaphor).",
    "For a feeling that is growing, the attested pattern is the dative with **paliek**: \"Man paliek auksti\" (I'm getting cold).",
    "**Joprojām** means still: \"Es joprojām šeit dzīvoju\" (I still live here). No longer is a negated verb with **vairs**: \"Mani tas vairs netraucē\" (It doesn't bother me anymore), \"Es to vairs nevaru izturēt!\" (I can't take it anymore!).",
    "For habits, use the present with **parasti** (usually) or **šad tad** (occasionally): \"Es parasti ceļos agri\" (I usually get up early), \"Šad tad braucu ar savu velosipēdu uz skolu\" (I occasionally ride my bicycle to school)."
   ],
   "ex": [
    [
     "Toms kļuva ļoti miegains.",
     "Tom got very sleepy."
    ],
    [
     "Mans sapnis kļuva par īstenību.",
     "My dream became reality."
    ],
    [
     "Man paliek auksti.",
     "I'm getting cold."
    ],
    [
     "Es joprojām šeit dzīvoju.",
     "I still live here."
    ],
    [
     "Mani tas vairs netraucē.",
     "It doesn't bother me anymore."
    ],
    [
     "Es parasti ceļos agri.",
     "I usually get up early."
    ]
   ],
   "drills": [
    [
     "Say in Latvian: Tom got very sleepy.",
     [
      "Toms kļuva ļoti miegains."
     ]
    ],
    [
     "Say in Latvian: My dream became reality.",
     [
      "Mans sapnis kļuva par īstenību."
     ]
    ],
    [
     "Say in Latvian: I'm getting cold.",
     [
      "Man paliek auksti."
     ]
    ],
    [
     "Say in Latvian: I still live here.",
     [
      "Es joprojām šeit dzīvoju."
     ]
    ],
    [
     "Say in Latvian: It doesn't bother me anymore.",
     [
      "Mani tas vairs netraucē."
     ]
    ],
    [
     "Say in Latvian: I can't take it anymore!",
     [
      "Es to vairs nevaru izturēt!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Still in the city",
   "lines": [
    [
     "A",
     "Vai tu joprojām dzīvo pilsētā?",
     "Do you still live in the city?"
    ],
    [
     "B",
     "Jā, es joprojām šeit dzīvoju. Es dzīvoju netālu no parka.",
     "Yes, I still live here. I live near a park."
    ],
    [
     "A",
     "Esmu ļoti jūtīgs pret troksni.",
     "I'm very sensitive to noise."
    ],
    [
     "B",
     "Mani tas vairs netraucē. Es parasti ceļos agri.",
     "It doesn't bother me anymore. I usually get up early."
    ],
    [
     "A",
     "Man paliek auksti.",
     "I'm getting cold."
    ],
    [
     "B",
     "Ejam mājās.",
     "Let's go home."
    ]
   ],
   "qs": [
    {
     "q": "Where does B live?",
     "a": [
      "Near a park",
      "In the city"
     ]
    },
    {
     "q": "Does the noise still bother B?",
     "a": [
      "No"
     ]
    }
   ]
  },
  "text": {
   "title": "A dream comes true",
   "kind": "Story",
   "paras": [
    [
     "Es mācos krievu valodu. Tas ir grūts darbs. Es turpinu šaubīties par sevi.",
     "I study Russian. It's a difficult job. I keep doubting myself."
    ],
    [
     "Es parasti ceļos agri. Šad tad braucu ar savu velosipēdu uz skolu. Es izvēlos strādāt.",
     "I usually get up early. I occasionally ride my bicycle to school. I choose to work."
    ],
    [
     "Beidzot esmu pieradusi šeit dzīvot. Cerams, ka akcents man ir labs. Mans sapnis kļuva par īstenību.",
     "I've finally gotten used to living here. I hope that my accent's good. My dream became reality."
    ]
   ],
   "qs": [
    {
     "q": "Which language is the narrator learning?",
     "a": [
      "Russian"
     ]
    },
    {
     "q": "How does the narrator sometimes get to school?",
     "a": [
      "By bicycle",
      "She rides her bicycle"
     ]
    },
    {
     "q": "What became reality?",
     "a": [
      "The narrator's dream",
      "Her dream"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kaut es būtu …: wishes and the unreal past",
  "goal": "Express wishes and regrets about unreal situations with kaut, lai and būtu + participle.",
  "can": [
   "Wish with kaut + conditional and Es vēlos, lai tu būtu šeit",
   "Talk about the unreal past: Toms nebūtu dziedājis, ja mēs nebūtu viņam lūguši"
  ],
  "words": [
   [
    "vēlos",
    "I wish",
    "v"
   ],
   [
    "kaut",
    "if only",
    "particle"
   ],
   [
    "slavens",
    "famous",
    "adj"
   ],
   [
    "gatavot",
    "to cook",
    "v"
   ],
   [
    "lūdzis",
    "asked (for)",
    "v"
   ],
   [
    "lūguši",
    "asked (plural)",
    "v"
   ],
   [
    "dziedājis",
    "sung",
    "v"
   ],
   [
    "nebūtu",
    "would not be",
    "v"
   ],
   [
    "padomu",
    "advice (accusative)",
    "n"
   ],
   [
    "plāns",
    "plan",
    "n"
   ],
   [
    "greizi",
    "wrong, awry",
    "adv"
   ],
   [
    "izvēles",
    "choice (genitive)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wishes and the unreal past: kaut, lai, būtu + participle",
   "summary": "A wish about someone else uses lai with the conditional: Es vēlos, lai tu būtu šeit (I wish you were here).",
   "body": [
    "A wish about something that is not true uses the conditional (**-tu**) after **kaut** (if only): \"Kaut varētu labāk gatavot\" (I wish I could cook better), \"Es vēlos, kaut es būtu slavens\" (I wish I were famous).",
    "When the wish is about another person, the attested pattern is **Es vēlos, lai** + conditional: \"Es vēlos, lai tu būtu šeit\" (I wish you were here). Without lai or kaut, **vēlos** is an ordinary wish to do something real: \"Es vēlos ar tevi parunāt\" (I wish to speak with you).",
    "For the unreal past, use **būtu** plus a past active participle: \"Es vēlos, lai Toms būtu lūdzis mums padomu\" (I wish Tom had asked us for advice). The negative is **nebūtu**: \"Es vēlos kaut es nebūtu piedzimis\" (I wish I hadn't been born).",
    "In an unreal past condition both halves take būtu / nebūtu + participle, and the participle agrees with its subject: \"Toms nebūtu dziedājis, ja mēs nebūtu viņam lūguši\" (Tom wouldn't have sung if we hadn't asked him to), with singular **dziedājis** for Toms and plural **lūguši** for mēs. A plain present unreal reaction is just būtu: \"Es arī būtu dusmīgs\" (I'd be angry, too)."
   ],
   "ex": [
    [
     "Es vēlos, lai tu būtu šeit.",
     "I wish you were here."
    ],
    [
     "Es vēlos, kaut es būtu slavens.",
     "I wish I were famous."
    ],
    [
     "Kaut varētu labāk gatavot.",
     "I wish I could cook better."
    ],
    [
     "Es vēlos, lai Toms būtu lūdzis mums padomu.",
     "I wish Tom had asked us for advice."
    ],
    [
     "Toms nebūtu dziedājis, ja mēs nebūtu viņam lūguši.",
     "Tom wouldn't have sung if we hadn't asked him to."
    ],
    [
     "Es arī būtu dusmīgs.",
     "I'd be angry, too."
    ]
   ],
   "drills": [
    [
     "Say in Latvian: I wish you were here.",
     [
      "Es vēlos, lai tu būtu šeit."
     ]
    ],
    [
     "Say in Latvian, as a man: I wish I were famous.",
     [
      "Es vēlos, kaut es būtu slavens."
     ]
    ],
    [
     "Say in Latvian, starting with kaut: I wish I could cook better.",
     [
      "Kaut varētu labāk gatavot."
     ]
    ],
    [
     "Say in Latvian: I wish Tom had asked us for advice.",
     [
      "Es vēlos, lai Toms būtu lūdzis mums padomu."
     ]
    ],
    [
     "Say in Latvian: Tom wouldn't have sung if we hadn't asked him to.",
     [
      "Toms nebūtu dziedājis, ja mēs nebūtu viņam lūguši."
     ]
    ],
    [
     "Say in Latvian, as a man: I'd be angry, too.",
     [
      "Es arī būtu dusmīgs."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A phone call after a bad day",
   "lines": [
    [
     "A",
     "Es vēlos ar tevi parunāt.",
     "I wish to speak with you."
    ],
    [
     "B",
     "Kas noticis?",
     "What happened?"
    ],
    [
     "A",
     "Mūsu plāns jau sākumā nogāja greizi. Es vēlos, lai Toms būtu lūdzis mums padomu.",
     "Our plan went wrong from the beginning. I wish Tom had asked us for advice."
    ],
    [
     "B",
     "Es arī būtu dusmīgs.",
     "I'd be angry, too."
    ],
    [
     "A",
     "Ja nu Tomam nav taisnība?",
     "What if Tom is wrong?"
    ],
    [
     "B",
     "Mums nav citas izvēles.",
     "We have no other choice."
    ],
    [
     "A",
     "Es vēlos, lai tu būtu šeit.",
     "I wish you were here."
    ],
    [
     "B",
     "Būs jau labi.",
     "All will be fine."
    ]
   ],
   "qs": [
    {
     "q": "When did the plan go wrong?",
     "a": [
      "From the beginning",
      "At the start"
     ]
    },
    {
     "q": "What does A wish Tom had done?",
     "a": [
      "Asked them for advice",
      "Asked for advice"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend about a plan that went wrong. Say what you wish had been different, what you wish you could do, and where you wish your friend were.",
   "sub": "A good answer uses Es vēlos, lai … būtu, a kaut wish, and the unreal past with būtu + participle.",
   "use": [
    "vēlos",
    "lūdzis",
    "kaut"
   ],
   "model": [
    "Es vēlos, lai tu būtu šeit. Mūsu plāns jau sākumā nogāja greizi. Es vēlos, lai Toms būtu lūdzis mums padomu. Kaut varētu labāk gatavot! Varētu būt sliktāk.",
    "The model combines a present wish, an unreal past (būtu lūdzis) and a kaut wish, then ends on a realistic note."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Visi cer, ka …: reported thoughts, requests and letting",
  "goal": "Report beliefs and hopes, and say what you want or allow others to do.",
  "can": [
   "Report thoughts with uzskata, ka; cer, ka; pieņemu, ka",
   "Say what you want others to do with lai + verb",
   "Allow with ļaut + dative + infinitive: Ļaujiet viņam izlemt"
  ],
  "words": [
   [
    "cer",
    "hopes",
    "v"
   ],
   [
    "ceru",
    "I hope",
    "v"
   ],
   [
    "pieņemu",
    "I assume",
    "v"
   ],
   [
    "nenotiks",
    "won't happen",
    "v"
   ],
   [
    "slikts",
    "bad",
    "adj"
   ],
   [
    "uztraucas",
    "worries",
    "v"
   ],
   [
    "izlemj",
    "decides",
    "v"
   ],
   [
    "izlemt",
    "to decide",
    "v"
   ],
   [
    "ļaujiet",
    "let (polite or plural)",
    "v"
   ],
   [
    "neļāva",
    "didn't let",
    "v"
   ],
   [
    "iesaki",
    "you suggest",
    "v"
   ],
   [
    "liksim",
    "we'll let, we'll make",
    "v"
   ],
   [
    "pārbaudīt",
    "to check",
    "v"
   ]
  ],
  "grammar": {
   "title": "Thoughts and requests: cerēt, ka; lai; ļaut",
   "summary": "Report a hope with ka: Visi cer, ka nekas slikts nenotiks (Everyone is hoping that nothing bad will happen).",
   "body": [
    "Verbs of thinking and hoping take a comma and **ka**, just like verbs of saying: \"Visi cer, ka nekas slikts nenotiks\" (Everyone is hoping that nothing bad will happen), \"Es pieņemu, ka tas nenotiks\" (I assume that won't happen), \"Zinātnieki uzskata, ka sadursmes radītā eksplozija bija grandioza\" (Scientists say the explosion caused by the collision was massive). An expected event is in the future: **nenotiks**.",
    "Notice the negation in \"nekas slikts nenotiks\": the negative pronoun **nekas** goes with a negated verb, because Latvian marks negation with the prefix ne- on the verb.",
    "To say what you want someone else to do, use **lai** and a finite verb, not an infinitive: \"Es negribēju, lai Toms uztraucas\" (I didn't want Tom to worry).",
    "To let someone do something, use **ļaut** with the dative and an infinitive: \"Ļaujiet viņam izlemt\" (Let him decide), \"Toms neļāva saviem bērniem skatīties šo filmu\" (Tom didn't let his children watch the movie). The same request can be made with **lai** and the third-person present: \"Lai viņš izlemj\" (Let him decide)."
   ],
   "ex": [
    [
     "Visi cer, ka nekas slikts nenotiks.",
     "Everyone is hoping that nothing bad will happen."
    ],
    [
     "Es pieņemu, ka tas nenotiks.",
     "I assume that won't happen."
    ],
    [
     "Es negribēju, lai Toms uztraucas.",
     "I didn't want Tom to worry."
    ],
    [
     "Lai viņš izlemj.",
     "Let him decide."
    ],
    [
     "Ļaujiet viņam izlemt.",
     "Let him decide."
    ],
    [
     "Toms neļāva saviem bērniem skatīties šo filmu.",
     "Tom didn't let his children watch the movie."
    ]
   ],
   "drills": [
    [
     "Say in Latvian: Everyone is hoping that nothing bad will happen.",
     [
      "Visi cer, ka nekas slikts nenotiks."
     ]
    ],
    [
     "Say in Latvian: I assume that won't happen.",
     [
      "Es pieņemu, ka tas nenotiks."
     ]
    ],
    [
     "Say in Latvian: I didn't want Tom to worry.",
     [
      "Es negribēju, lai Toms uztraucas."
     ]
    ],
    [
     "Say in Latvian, using lai: Let him decide.",
     [
      "Lai viņš izlemj."
     ]
    ],
    [
     "Say in Latvian, politely with ļaut: Let him decide.",
     [
      "Ļaujiet viņam izlemt."
     ]
    ],
    [
     "Say in Latvian: Tom didn't let his children watch the movie.",
     [
      "Toms neļāva saviem bērniem skatīties šo filmu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who decides?",
   "lines": [
    [
     "A",
     "Ko tu iesaki?",
     "What do you suggest?"
    ],
    [
     "B",
     "Lai viņš izlemj.",
     "Let him decide."
    ],
    [
     "A",
     "Es negribēju, lai Toms uztraucas.",
     "I didn't want Tom to worry."
    ],
    [
     "B",
     "Es pieņemu, ka tas nenotiks.",
     "I assume that won't happen."
    ],
    [
     "A",
     "Visi cer, ka nekas slikts nenotiks.",
     "Everyone is hoping that nothing bad will happen."
    ],
    [
     "B",
     "Es ceru, ka tas palīdz.",
     "I hope it helps."
    ],
    [
     "A",
     "Ļauj man pārbaudīt.",
     "Let me check."
    ],
    [
     "B",
     "Labi. Mēs liksim viņam zināt.",
     "Fine. We'll let him know."
    ]
   ],
   "qs": [
    {
     "q": "Who does B think should decide?",
     "a": [
      "Him",
      "He should",
      "Tom"
     ]
    },
    {
     "q": "What does A offer to do?",
     "a": [
      "Check",
      "To check"
     ]
    }
   ]
  },
  "text": {
   "title": "Advice for travellers",
   "kind": "Article",
   "paras": [
    [
     "Ceļošana ar lidmašīnu var būt biedējoša pieredze jebkura vecuma un izcelsmes cilvēkiem, jo īpaši, ja viņi iepriekš nav lidojuši vai ir piedzīvojuši traumatisku atgadījumu. Visi cer, ka nekas slikts nenotiks.",
     "Travelling by plane can be a scary experience for people of all ages and backgrounds, particularly if they've not flown before or have experienced a traumatic event. Everyone is hoping that nothing bad will happen."
    ],
    [
     "Pat viskarstākajos tuksnešos naktī var būt ārkārtīgi auksti. Hipotermija ir reāls apdraudējums, ja līdzi nav siltas drēbes.",
     "Even the hottest of deserts can become extremely cold at night. Hypothermia is a real risk without warm clothing."
    ],
    [
     "GPS navigācijas lietotņu izmantošana viedtālrunī var būt vienkāršākais un ērtākais veids, kā orientēties, atrodoties ārpus savas dzimtenes. Brīvprātīgais darbs ceļojuma laikā ir lielisks veids, kā kaut ko mainīt, bet runa nav tikai par došanu.",
     "Using GPS navigation apps on your smartphone can be the easiest and most convenient way to navigate when out of your home country. Volunteering while travelling is a great way to make a difference but it's not just about giving."
    ]
   ],
   "qs": [
    {
     "q": "For whom can flying be especially scary?",
     "a": [
      "People who have not flown before",
      "People who have had a traumatic experience"
     ]
    },
    {
     "q": "When is hypothermia a real risk in the desert?",
     "a": [
      "Without warm clothing",
      "At night without warm clothes"
     ]
    },
    {
     "q": "What can be the easiest way to navigate abroad?",
     "a": [
      "GPS navigation apps",
      "A GPS app on a smartphone"
     ]
    }
   ]
  }
 }
]);
