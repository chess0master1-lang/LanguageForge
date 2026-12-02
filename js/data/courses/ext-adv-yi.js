import { advBlock } from './_adv.js';

// Yiddish B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_YI = advBlock('yi', 44, [
 {
  "level": "B1",
  "title": "ער האָט געזאָגט, אַז …: reporting speech and thought",
  "goal": "Report what someone said, thought or wondered, using אַז for statements and צי for yes/no doubts.",
  "can": [
   "Report a statement with געזאָגט, אַז …: ער האָט מיר געזאָגט, אַז ער איז זייער אָרעם",
   "Give your own view with איך גלייב אַז … and איך מײן אַז …",
   "Report a doubt or a wonder with צי: איך פֿרעג זיך צי דאָס איז אַ חולם"
  ],
  "words": [
   [
    "גלייבן",
    "to believe, to think",
    "v",
    "gleybn"
   ],
   [
    "חולם",
    "dream",
    "n",
    "kholem"
   ],
   [
    "מיינונג",
    "opinion",
    "n",
    "meynung"
   ],
   [
    "געוווּסט",
    "known (past participle of visn)",
    "v",
    "gevust"
   ],
   [
    "קיינער",
    "no one, nobody",
    "n",
    "keyner"
   ],
   [
    "עלף",
    "elf",
    "n",
    "elf"
   ],
   [
    "פֿאַרענדיקן",
    "to finish",
    "v",
    "farendikn"
   ],
   [
    "אָנגעהויבן",
    "begun (past participle of onheybn)",
    "v",
    "ongehoybn"
   ],
   [
    "אָרעם",
    "poor",
    "adj",
    "orem"
   ],
   [
    "איך פֿרעג זיך",
    "I wonder",
    "phrase",
    "ikh freg zikh"
   ],
   [
    "שלאָס",
    "castle",
    "n",
    "shlos"
   ],
   [
    "דערפֿון",
    "of it, about it",
    "adv",
    "derfun"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought: אַז and צי",
   "summary": "Yiddish reports a statement with אַז ('that') after a verb of saying or thinking: ער האָט מיר געזאָגט, אַז ער איז זייער אָרעם (He told me that he was very poor).",
   "body": [
    "To report what someone said, put a verb of saying first and then **אַז** ('that') with the reported statement in ordinary word order: **ער האָט מיר געזאָגט, אַז ער איז זייער אָרעם** — 'He told me that he was very poor.' Notice that the reported clause keeps the present tense **איז** (is) of the original statement, where English shifts to 'was'.",
    "To give your own view, use **איך גלייב אַז …** or **איך מײן אַז …**: **איך גלייב אַז דו ווייסט עס** ('I think you know'), **איך מײן אַז טאָם איז אַ טרוס** ('I think Tom is a coward'). The comma before **אַז** is optional in the attested sentences (**איך גלייב, אַז איך האָב געזען אַן עלף אין וואַלד** has one), and **אַז** can even be left out: **איך האָב געגלייבט דאָס איז געווען זײַן פּערזענלעכע מיינונג** ('I thought that was his personal opinion').",
    "A reported yes/no question or a doubt is introduced by **צי** ('whether, if'): **איך פֿרעג זיך צי דאָס איז אַ חולם** ('I wonder if this is a dream'), **כ׳ווייס אָבער נישט, צי איך וועל עס אַ מאָל פֿאַרענדיקן** ('I don't know, though, if I'll ever finish it'). Compare a direct question, where the verb follows **צי** at once: **צי איז טאָם געקומען קיין באָסטאָן מיט אײַך?** In the reported clause the subject comes first: **צי דאָס איז**.",
    "Negative reports keep **נישט** next to a negative word: **קיינער האָט דאָס נישט געזאָגט** ('No one said that'). To say you already knew something, use the participle **געוווּסט** of the verb 'to know (a fact)': **איך האָב עס שוין געוווּסט** ('I already knew it')."
   ],
   "ex": [
    [
     "ער האָט מיר געזאָגט, אַז ער איז זייער אָרעם.",
     "er hot mir gezogt, az er iz zeyer orem. — He told me that he was very poor."
    ],
    [
     "איך גלייב אַז דו ווייסט עס.",
     "ikh gleyb az du veyst es. — I think you know."
    ],
    [
     "איך מײן אַז טאָם איז אַ טרוס.",
     "ikh meyn az tom iz a trus. — I think Tom is a coward."
    ],
    [
     "איך פֿרעג זיך צי דאָס איז אַ חולם.",
     "ikh freg zikh tsi dos iz a kholem. — I wonder if this is a dream."
    ],
    [
     "קיינער האָט דאָס נישט געזאָגט.",
     "keyner hot dos nisht gezogt. — No one said that."
    ],
    [
     "איך האָב געגלייבט דאָס איז געווען זײַן פּערזענלעכע מיינונג.",
     "ikh hob gegleybt dos iz geven zayn perzenlekhe meynung. — I thought that was his personal opinion."
    ]
   ],
   "drills": [
    [
     "Say in Yiddish: He told me that he was very poor.",
     [
      "ער האָט מיר געזאָגט, אַז ער איז זייער אָרעם.",
      "ער האָט מיר געזאָגט אַז ער איז זייער אָרעם."
     ]
    ],
    [
     "Say in Yiddish: I wonder if this is a dream.",
     [
      "איך פֿרעג זיך צי דאָס איז אַ חולם."
     ]
    ],
    [
     "Say in Yiddish: No one said that.",
     [
      "קיינער האָט דאָס נישט געזאָגט."
     ]
    ],
    [
     "Say in Yiddish: I already knew it.",
     [
      "איך האָב עס שוין געוווּסט."
     ]
    ],
    [
     "Say in Yiddish, using גלייב: I think you (informal) know.",
     [
      "איך גלייב אַז דו ווייסט עס.",
      "איך גלייב, אַז דו ווייסט עס."
     ]
    ],
    [
     "Say in Yiddish, using גלייב: I think I saw an elf in the forest.",
     [
      "איך גלייב, אַז איך האָב געזען אַן עלף אין וואַלד.",
      "איך גלייב אַז איך האָב געזען אַן עלף אין וואַלד."
     ]
    ]
   ],
   "mistake": [
    "קיינער האָט דאָס געזאָגט.",
    "קיינער האָט דאָס נישט געזאָגט.",
    "A negative word such as קיינער ('no one') still takes נישט with the verb, as the attested sentence shows; leaving נישט out copies English."
   ]
  },
  "dialogue": {
   "title": "A strange day",
   "lines": [
    [
     "A",
     "לאמיר דיר זאגן וואס איך האב געטאן היינט.",
     "lamir dir zogn vos ikh hob geton haynt. — Let me tell you what I did today."
    ],
    [
     "B",
     "וואָס איז געשען?",
     "vos iz geshen? — What happened?"
    ],
    [
     "A",
     "איך גלייב, אַז איך האָב געזען אַן עלף אין וואַלד.",
     "ikh gleyb, az ikh hob gezen an elf in vald. — I think I saw an elf in the forest."
    ],
    [
     "B",
     "איך פֿרעג זיך צי דאָס איז אַ חולם.",
     "ikh freg zikh tsi dos iz a kholem. — I wonder if this is a dream."
    ],
    [
     "A",
     "טאָם האָט מיר געזאָגט, אַז ער האָט עס שוין געוווּסט.",
     "tom hot mir gezogt, az er hot es shoyn gevust. — Tom told me that he already knew it."
    ],
    [
     "B",
     "איך האָב געגלייבט דאָס איז געווען זײַן פּערזענלעכע מיינונג.",
     "ikh hob gegleybt dos iz geven zayn perzenlekhe meynung. — I thought that was his personal opinion."
    ],
    [
     "A",
     "כ׳האָב אָנגעהויבן שרײַבן אַ נײַ בוך. כ׳ווייס אָבער נישט, צי איך וועל עס אַ מאָל פֿאַרענדיקן.",
     "kh'hob ongehoybn shraybn a nay bukh. kh'veys ober nisht, tsi ikh vel es a mol farendikn. — I started writing a new book. I don't know, though, if I'll ever finish it."
    ]
   ],
   "qs": [
    {
     "q": "What does A think they saw?",
     "a": [
      "An elf in the forest",
      "an elf"
     ]
    },
    {
     "q": "What did Tom say?",
     "a": [
      "That he already knew it",
      "he already knew"
     ]
    },
    {
     "q": "What is A unsure about?",
     "a": [
      "Whether they will ever finish the book",
      "finishing the book"
     ]
    }
   ]
  },
  "text": {
   "title": "דער שלאָס",
   "kind": "Story",
   "paras": [
    [
     "לאַנג צוריק איז אַ תּפֿיסה דאָ געווען. בײַ נאַכט טאָר מען נישט אַרײַנגיין אין שלאָס. איר האָט מסתּמא קיין מאָל נישט געהערט דערפֿון.",
     "lang tsurik iz a tfise do geven. bay nakht tor men nisht arayngeyn in shlos. ir hot mistome keyn mol nisht gehert derfun. — A long time ago, there was a prison here. You can't go in the castle at night. You've probably never heard of it."
    ],
    [
     "טאָם האָט מיר געזאָגט, אַז אין שלאָס גייט אַ שד אום. איך האָב געגלייבט דאָס איז געווען זײַן פּערזענלעכע מיינונג.",
     "tom hot mir gezogt, az in shlos geyt a shed um. ikh hob gegleybt dos iz geven zayn perzenlekhe meynung. — Tom told me that the castle is haunted. I thought that was his personal opinion."
    ],
    [
     "כ׳האָב אָנגעהויבן שרײַבן אַ נײַ בוך וועגן דעם שלאָס. כ׳ווייס אָבער נישט, צי איך וועל עס אַ מאָל פֿאַרענדיקן.",
     "kh'hob ongehoybn shraybn a nay bukh vegn dem shlos. kh'veys ober nisht, tsi ikh vel es a mol farendikn. — I started writing a new book about the castle. I don't know, though, if I'll ever finish it."
    ]
   ],
   "qs": [
    {
     "q": "What was here a long time ago?",
     "a": [
      "A prison",
      "a prison"
     ]
    },
    {
     "q": "What did Tom say about the castle?",
     "a": [
      "That it is haunted",
      "it is haunted"
     ]
    },
    {
     "q": "What did the narrator think of Tom's claim?",
     "a": [
      "That it was his personal opinion",
      "his personal opinion"
     ]
    },
    {
     "q": "What is the narrator unsure about?",
     "a": [
      "Whether they will ever finish the book",
      "finishing the book"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend (80–150 words) about something strange that happened and what someone told you about it. Report one statement with געזאָגט, אַז, give your own view with איך גלייב, and end with a doubt introduced by צי.",
   "sub": "A good answer reports one statement with אַז, gives one opinion with גלייב, states one doubt with צי, and keeps the reported clause in the tense of the original statement.",
   "use": [
    "געוווּסט",
    "חולם",
    "פֿאַרענדיקן"
   ],
   "model": [
    "לאמיר דיר זאגן וואס איך האב געטאן היינט. איך גלייב, אַז איך האָב געזען אַן עלף אין וואַלד. טאָם האָט מיר געזאָגט, אַז ער האָט עס שוין געוווּסט. איך פֿרעג זיך צי דאָס איז אַ חולם. כ׳האָב אָנגעהויבן שרײַבן אַ נײַ בוך. כ׳ווייס אָבער נישט, צי איך וועל עס אַ מאָל פֿאַרענדיקן.",
    "The model reports Tom's words with אַז, gives an opinion with גלייב and twice expresses doubt with צי."
   ]
  }
 },
 {
  "level": "C1",
  "title": "אַ פּנים, משמעות, מסתּמא: hedging and attribution",
  "goal": "Signal how sure you are of a claim and attribute claims to others, from certainty to rumour.",
  "can": [
   "Grade certainty with זיכער, מסתּמא and אפֿשר",
   "Hedge with אַ פּנים ('apparently') and משמעות ('supposedly')",
   "Attribute a claim with מע זאָגט אַז … זאָל and the news phrase לויט ווי באריכטעט"
  ],
  "words": [
   [
    "אַ פּנים",
    "apparently, it seems",
    "adv",
    "a ponem"
   ],
   [
    "משמעות",
    "supposedly, evidently",
    "adv",
    "mashmoes"
   ],
   [
    "מסתּמא",
    "probably",
    "adv",
    "mistome"
   ],
   [
    "אפֿשר",
    "maybe, perhaps",
    "adv",
    "efsher"
   ],
   [
    "זיכער",
    "certainly, surely",
    "adv",
    "zikher"
   ],
   [
    "ווארשיינלעך",
    "probably, allegedly",
    "adv",
    "varsheynlekh"
   ],
   [
    "לויט ווי באריכטעט",
    "reportedly, as reported",
    "phrase",
    "loyt vi barikhtet"
   ],
   [
    "מע זאָגט אַז",
    "it is said that, they say",
    "phrase",
    "me zogt az"
   ],
   [
    "גערעכט",
    "right (correct)",
    "adj",
    "gerekht"
   ],
   [
    "געביטן",
    "changed (past participle of bitn)",
    "v",
    "gebitn"
   ],
   [
    "שד",
    "demon, evil spirit",
    "n",
    "shed"
   ],
   [
    "רויבעריי",
    "looting, robbery",
    "n",
    "royberay"
   ],
   [
    "סבֿרא",
    "guess, supposition",
    "n",
    "svore"
   ],
   [
    "אַנדערוועלטישע",
    "aliens, otherworldly beings",
    "n",
    "anderveltishe"
   ]
  ],
  "grammar": {
   "title": "Hedging: degrees of certainty and reported claims",
   "summary": "Yiddish softens a claim with adverbs such as אַ פּנים ('apparently'): טאָם האָט אַ פּנים געביטן זײַן מיינונג (Tom has apparently changed his mind).",
   "body": [
    "Certainty can be graded with three adverbs: **זיכער** ('certainly'), **מסתּמא** ('probably') and **אפֿשר** ('maybe'). Compare **זיכער ביסטו גערעכט** ('Certainly, you're right'), **כ׳בין מסתּמא צו אַלט** ('I'm probably too old') and **אפֿשר זענט איר גערעכט** ('Maybe you're right'). In the attested sentences where **זיכער** or **אפֿשר** opens the sentence, the verb comes next and the subject after it: **זיכער ביסטו**, **אפֿשר זענט איר**, **אפֿשר איז טאָם געווען אין דער היים**.",
    "Two hedges show that a claim rests on appearances or hearsay. **אַ פּנים** ('apparently') stands after the conjugated verb: **טאָם האָט אַ פּנים געביטן זײַן מיינונג** ('Tom has apparently changed his mind'), **איך בין אַ פּנים צו אַלט** ('I'm apparently too old'). **משמעות** ('supposedly') takes the same slot: **אין טאָמס הויז גייט משמעות אַ שד אום** ('Tom's house is supposedly haunted').",
    "To pass on what others say without vouching for it, use **מע זאָגט אַז …** and put the reported deed in **זאָל** + **האָבן** + participle: **מע זאָגט אַז דער מלך דער מכּבי אלכּסנדר ינאי זאָל האָבן געקרייציקט 800 פּרושים** — 'The Maccabee king Alexander Jannaeus reportedly crucified 800 Pharisees.' The **זאָל** marks the claim as reported, not asserted.",
    "News writing, often in the unpointed Hasidic spelling, uses **לויט ווי באריכטעט** or **ווי באריכטערט** ('reportedly') and **ווארשיינלעך** ('allegedly, probably'): **ער האט לויט ווי באריכטעט גענוצט אומאויסגעהאלטענע ווערטער אין קלאס** ('he reportedly used profanity in class'), **דער מענטש האט ווארשיינלעך איינגעפירט א דריי-רעדל וויהיקל …** ('The man allegedly drove a three-wheeled vehicle …')."
   ],
   "ex": [
    [
     "טאָם האָט אַ פּנים געביטן זײַן מיינונג.",
     "tom hot a ponem gebitn zayn meynung. — Tom has apparently changed his mind."
    ],
    [
     "אין טאָמס הויז גייט משמעות אַ שד אום.",
     "in toms hoyz geyt mashmoes a shed um. — Tom's house is supposedly haunted."
    ],
    [
     "כ׳בין מסתּמא צו אַלט.",
     "kh'bin mistome tsu alt. — I'm probably too old."
    ],
    [
     "אפֿשר זענט איר גערעכט.",
     "efsher zent ir gerekht. — Maybe you're right."
    ],
    [
     "זיכער ביסטו גערעכט.",
     "zikher bistu gerekht. — Certainly, you're right."
    ],
    [
     "מע זאָגט אַז דער מלך דער מכּבי אלכּסנדר ינאי זאָל האָבן געקרייציקט 800 פּרושים.",
     "me zogt az der meylekh der makabi aleksander yanai zol hobn gekreytsikt 800 prushim. — The Maccabee king Alexander Jannaeus reportedly crucified 800 Pharisees."
    ]
   ],
   "drills": [
    [
     "Say in Yiddish: Tom has apparently changed his mind.",
     [
      "טאָם האָט אַ פּנים געביטן זײַן מיינונג."
     ]
    ],
    [
     "Say in Yiddish: Tom's house is supposedly haunted.",
     [
      "אין טאָמס הויז גייט משמעות אַ שד אום."
     ]
    ],
    [
     "Say in Yiddish, using מסתּמא: I'm probably too old.",
     [
      "כ׳בין מסתּמא צו אַלט."
     ]
    ],
    [
     "Say in Yiddish, to someone you address as איר: Maybe you're right.",
     [
      "אפֿשר זענט איר גערעכט."
     ]
    ],
    [
     "Say in Yiddish, to someone you address as דו: Certainly, you're right.",
     [
      "זיכער ביסטו גערעכט."
     ]
    ],
    [
     "Say in Yiddish, using אַ פּנים: I'm apparently too old.",
     [
      "איך בין אַ פּנים צו אַלט."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A haunted house?",
   "lines": [
    [
     "A",
     "טאָם האָט אַ פּנים געביטן זײַן מיינונג.",
     "tom hot a ponem gebitn zayn meynung. — Tom has apparently changed his mind."
    ],
    [
     "B",
     "פֿאַר וואָס?",
     "far vos? — Why?"
    ],
    [
     "A",
     "אין טאָמס הויז גייט משמעות אַ שד אום.",
     "in toms hoyz geyt mashmoes a shed um. — Tom's house is supposedly haunted."
    ],
    [
     "B",
     "סבֿרא אַז אַנדערוועלטישע האָבן געשטעקט הינטער דעם.",
     "svore az anderveltishe hobn geshtekt hinter dem. — My guess is that aliens were behind it."
    ],
    [
     "A",
     "איר זענט אַזוי מאָדנע.",
     "ir zent azoy modne. — You're so weird."
    ],
    [
     "B",
     "אפֿשר זענט איר גערעכט.",
     "efsher zent ir gerekht. — Maybe you're right."
    ]
   ],
   "qs": [
    {
     "q": "Why has Tom apparently changed his mind?",
     "a": [
      "His house is supposedly haunted",
      "because his house is haunted"
     ]
    },
    {
     "q": "What does B jokingly suggest was behind it?",
     "a": [
      "Aliens",
      "aliens"
     ]
    }
   ]
  },
  "text": {
   "title": "Reports, rumours and readers",
   "kind": "Article",
   "paras": [
    [
     "פארשפרייטערטע רויבעריי איז ווי באריכטערט ווייטער פארגעגאנגען איבערנאכט, וויבאלד געזעץ אפיצירן זענען נישט געווען אנוועזנד אויף בישקעק'ס גאסן. דער מענטש האט ווארשיינלעך איינגעפירט א דריי-רעדל וויהיקל באוואפענט מיט וואפענס אין א גרופע מענטשן.",
     "farshpreyterte royberay iz vi barikhtert vayter forgegangen ibernakht, vibald gezets ofitsirn zenen nisht geven onveznd oyf bishkeks gasn. der mentsh hot varsheynlekh ayngefirt a dray-redl vihikl bavofnt mit vofns in a grupe mentshn. — Widespread looting reportedly continued overnight, as law enforcement officers were not present on Bishkek's streets. The man allegedly drove a three-wheeled vehicle armed with weapons into a crowd."
    ],
    [
     "אין זיינע נאטיצן האט ער גענוצט ווערטער וואס געוויסע עלטערן האבן עס אנגעקוקט צו זיין געמיין, און ער האט לויט ווי באריכטעט גענוצט אומאויסגעהאלטענע ווערטער אין קלאס. איר האָט מסתּמא קיין מאָל נישט געהערט דערפֿון.",
     "in zayne notitsn hot er genutst verter vos gevise eltern hobn es ongekukt tsu zayn gemeyn, un er hot loyt vi barikhtet genutst umoysgehaltene verter in klas. ir hot mistome keyn mol nisht gehert derfun. — In his notes he used words which some parents considered coarse, and he reportedly used profanity in class. You've probably never heard of it."
    ],
    [
     "מע זאָגט אַז דער מלך דער מכּבי אלכּסנדר ינאי זאָל האָבן געקרייציקט 800 פּרושים. דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
     "me zogt az der meylekh der makabi aleksander yanai zol hobn gekreytsikt 800 prushim. dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. — The Maccabee king Alexander Jannaeus reportedly crucified 800 Pharisees. What you're seeing and what you're reading is not what's happening."
    ]
   ],
   "qs": [
    {
     "q": "What reportedly continued overnight?",
     "a": [
      "Looting",
      "widespread looting"
     ]
    },
    {
     "q": "What did the teacher reportedly use in class?",
     "a": [
      "Profanity",
      "coarse words"
     ]
    },
    {
     "q": "Which word in the first paragraph marks the man's act as alleged?",
     "a": [
      "ווארשיינלעך",
      "varsheynlekh"
     ]
    },
    {
     "q": "What does the last sentence warn the reader about?",
     "a": [
      "What you see and read is not what is happening",
      "not to trust what you read"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "ס׳איז יושר וואָס געווינט: emphasis and persuasion",
  "goal": "Structure a persuasive point with clefts, parallel clauses, corrections and rhetorical questions.",
  "can": [
   "Spotlight one element with ס׳איז … וואָס …: ס׳איז יושר, און נישט כּוח, וואָס געווינט",
   "Correct and limit a claim with נישט … נאָר העכסטנס …",
   "Build parallel clauses with דאָס וואָס … and rhetorical questions joined by אָבער"
  ],
  "words": [
   [
    "יושר",
    "justice, fairness",
    "n",
    "yoysher"
   ],
   [
    "כּוח",
    "might, strength",
    "n",
    "koyekh"
   ],
   [
    "סוף־כּל־סוף",
    "in the end, ultimately",
    "adv",
    "sof-kol-sof"
   ],
   [
    "געווינט",
    "wins",
    "v",
    "gevint"
   ],
   [
    "קלאָר",
    "clear",
    "adj",
    "klor"
   ],
   [
    "קיין מאָל נישט",
    "never",
    "phrase",
    "keyn mol nisht"
   ],
   [
    "פֿאַרלענגערטע",
    "extended",
    "adj",
    "farlengerte"
   ],
   [
    "גאַראַנטיעס",
    "warranties, guarantees",
    "n",
    "garantyes"
   ],
   [
    "אַנטקעגן",
    "against",
    "prep",
    "antkegn"
   ],
   [
    "טיראַניע",
    "tyranny",
    "n",
    "tiranye"
   ],
   [
    "שטאַמט",
    "stems, comes (from)",
    "v",
    "shtamt"
   ],
   [
    "העכסטנס",
    "at most",
    "adv",
    "hekhstns"
   ],
   [
    "טוּונגען",
    "actions, deeds",
    "n",
    "tuungen"
   ],
   [
    "שטעלונגען",
    "attitudes",
    "n",
    "shtelungen"
   ]
  ],
  "grammar": {
   "title": "Emphasis and persuasion: clefts, parallels and corrections",
   "summary": "Yiddish spotlights one element with ס׳איז … וואָס …: ס׳איז יושר, און נישט כּוח, וואָס געווינט סוף־⁠כּל־⁠סוף (It is justice, and not might, that wins in the end).",
   "body": [
    "A cleft sentence puts the point you want to stress right after **ס׳איז** and continues with **וואָס**: **ס׳איז יושר, און נישט כּוח, וואָס געווינט סוף־⁠כּל־⁠סוף** — 'It is justice, and not might, that wins in the end.' The rejected alternative (**און נישט כּוח**) is slipped in straight after the stressed element, which makes the contrast sharp.",
    "A framing clause with **ס׳איז** + adjective + **אַז** presents your conclusion as evident: **ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר** — 'It was clear to me that you were on my side.' The person for whom it was clear stands in the dative (**מיר**).",
    "Parallel clauses give rhythm to an argument. Repeating **דאָס וואָס** ('what, that which') sets up three matching parts: **דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט** — 'What you're seeing and what you're reading is not what's happening.' A correction uses **נישט … נאָר** ('not … but'), and **העכסטנס** ('at most') limits the concession: **האָט נישט פֿײַנט מענטשן, נאָר העכסטנס זייערע טוּונגען און שטעלונגען**.",
    "Emphatic negation stacks negative words: **קויפֿט קיין מאָל נישט קיין פֿאַרלענגערטע גאַראַנטיעס** — 'Never buy extended warranties' has **קיין מאָל**, **נישט** and **קיין** together. A rhetorical question can set two verbs against each other with **אָבער**, sharing one subject: **פֿאַר וואָס שטעלן מיר זיך אַנטקעגן די טיראַניע וואָס שטאַמט פֿון אונדזערע רעגירונגען, אָבער נעמען זי אָן בײַ דער אַרבעט?** Note that the particle **אָן** of **נעמען … אָן** ('accept') comes after the object **זי**."
   ],
   "ex": [
    [
     "ס׳איז יושר, און נישט כּוח, וואָס געווינט סוף־⁠כּל־⁠סוף.",
     "s'iz yoysher, un nisht koyekh, vos gevint sof-kol-sof. — It is justice, and not might, that wins in the end."
    ],
    [
     "ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר.",
     "s'iz geven mir klor az ir hot gehaltn mit mir. — It was clear to me that you were on my side."
    ],
    [
     "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
     "dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. — What you're seeing and what you're reading is not what's happening."
    ],
    [
     "האָט נישט פֿײַנט מענטשן, נאָר העכסטנס זייערע טוּונגען און שטעלונגען.",
     "hot nisht faynt mentshn, nor hekhstns zeyere tuungen un shtelungen. — Don't hate people; at most, hate their actions and attitudes."
    ],
    [
     "קויפֿט קיין מאָל נישט קיין פֿאַרלענגערטע גאַראַנטיעס.",
     "koyft keyn mol nisht keyn farlengerte garantyes. — Never buy extended warranties."
    ],
    [
     "פֿאַר וואָס שטעלן מיר זיך אַנטקעגן די טיראַניע וואָס שטאַמט פֿון אונדזערע רעגירונגען, אָבער נעמען זי אָן בײַ דער אַרבעט?",
     "far vos shteln mir zikh antkegn di tiranye vos shtamt fun undzere regirungen, ober nemen zi on bay der arbet? — Why do we resist tyranny from our governments but accept it in the workplace?"
    ]
   ],
   "drills": [
    [
     "Say in Yiddish: It is justice, and not might, that wins in the end.",
     [
      "ס׳איז יושר, און נישט כּוח, וואָס געווינט סוף־⁠כּל־⁠סוף."
     ]
    ],
    [
     "Say in Yiddish, to several people: Never buy extended warranties.",
     [
      "קויפֿט קיין מאָל נישט קיין פֿאַרלענגערטע גאַראַנטיעס."
     ]
    ],
    [
     "Say in Yiddish, to someone you address as איר: It was clear to me that you were on my side.",
     [
      "ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר."
     ]
    ],
    [
     "Say in Yiddish: What you're seeing and what you're reading is not what's happening.",
     [
      "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט."
     ]
    ],
    [
     "Say in Yiddish: Don't hate people; at most, hate their actions and attitudes.",
     [
      "האָט נישט פֿײַנט מענטשן, נאָר העכסטנס זייערע טוּונגען און שטעלונגען."
     ]
    ]
   ],
   "mistake": [
    "קויפֿט קיין מאָל קיין פֿאַרלענגערטע גאַראַנטיעס.",
    "קויפֿט קיין מאָל נישט קיין פֿאַרלענגערטע גאַראַנטיעס.",
    "Yiddish negation is cumulative: קיין מאָל ('never') still needs נישט with the verb, and קיין again before the noun, as the attested sentence shows."
   ]
  },
  "dialogue": {
   "title": "Making the case",
   "lines": [
    [
     "A",
     "פֿאַר וואָס שטעלן מיר זיך אַנטקעגן די טיראַניע וואָס שטאַמט פֿון אונדזערע רעגירונגען, אָבער נעמען זי אָן בײַ דער אַרבעט?",
     "far vos shteln mir zikh antkegn di tiranye vos shtamt fun undzere regirungen, ober nemen zi on bay der arbet? — Why do we resist tyranny from our governments but accept it in the workplace?"
    ],
    [
     "B",
     "אפֿשר זענט איר גערעכט.",
     "efsher zent ir gerekht. — Maybe you're right."
    ],
    [
     "A",
     "ס׳איז יושר, און נישט כּוח, וואָס געווינט סוף־⁠כּל־⁠סוף.",
     "s'iz yoysher, un nisht koyekh, vos gevint sof-kol-sof. — It is justice, and not might, that wins in the end."
    ],
    [
     "B",
     "דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט.",
     "dos vos ir zet un dos vos ir leyent iz nisht dos vos pasirt. — What you're seeing and what you're reading is not what's happening."
    ],
    [
     "A",
     "האָט נישט פֿײַנט מענטשן, נאָר העכסטנס זייערע טוּונגען און שטעלונגען.",
     "hot nisht faynt mentshn, nor hekhstns zeyere tuungen un shtelungen. — Don't hate people; at most, hate their actions and attitudes."
    ],
    [
     "B",
     "ס׳איז געווען מיר קלאָר אַז איר האָט געהאַלטן מיט מיר.",
     "s'iz geven mir klor az ir hot gehaltn mit mir. — It was clear to me that you were on my side."
    ]
   ],
   "qs": [
    {
     "q": "According to A, what wins in the end?",
     "a": [
      "Justice",
      "justice, not might"
     ]
    },
    {
     "q": "What does A say people should hate, at most?",
     "a": [
      "People's actions and attitudes",
      "actions and attitudes"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short persuasive paragraph (80–150 words) defending a principle you hold. Use a ס׳איז … וואָס cleft, a נישט … נאָר correction, a parallel דאָס וואָס structure and a rhetorical question.",
   "sub": "A good answer states the principle in a cleft, contrasts it with the rejected alternative, limits a concession with העכסטנס and closes with a rhetorical question.",
   "use": [
    "יושר",
    "כּוח",
    "העכסטנס"
   ],
   "model": [
    "ס׳איז יושר, און נישט כּוח, וואָס געווינט סוף־⁠כּל־⁠סוף. דאָס וואָס איר זעט און דאָס וואָס איר לייענט איז נישט דאָס וואָס פּאַסירט. האָט נישט פֿײַנט מענטשן, נאָר העכסטנס זייערע טוּונגען און שטעלונגען. פֿאַר וואָס שטעלן מיר זיך אַנטקעגן די טיראַניע וואָס שטאַמט פֿון אונדזערע רעגירונגען, אָבער נעמען זי אָן בײַ דער אַרבעט?",
    "The model opens with a cleft, builds a three-part דאָס וואָס parallel, corrects with נישט … נאָר העכסטנס and ends on a rhetorical question."
   ]
  }
 },
 {
  "level": "C1",
  "title": "ווען …, האָב איך …: fronted clauses and long sentences",
  "goal": "Build long sentences that open with a subordinate clause or a long phrase and keep the verb in second place.",
  "can": [
   "Open with a ווען-, כאָטש- or טאָמער-clause and continue with verb + subject: …, האָב איך געשוויגן",
   "Front a long phrase with צוליב or אָן and keep the verb second",
   "Use a ווער עס …-clause as the subject of a sentence"
  ],
  "words": [
   [
    "אַרײַנגעזעצט",
    "locked up, put in (past participle)",
    "v",
    "arayngezetst"
   ],
   [
    "תּפֿיסה",
    "prison",
    "n",
    "tfise"
   ],
   [
    "געשוויגן",
    "kept silent (past participle of shvaygn)",
    "v",
    "geshvign"
   ],
   [
    "צוליב",
    "because of, due to",
    "prep",
    "tsulib"
   ],
   [
    "רוסיפֿיצירונג",
    "Russification",
    "n",
    "rusifitsirung"
   ],
   [
    "אויסשטאַרב",
    "extinction",
    "n",
    "oysshtarb"
   ],
   [
    "אָט־אָט",
    "almost, on the verge of",
    "adv",
    "ot-ot"
   ],
   [
    "ווײַטער",
    "on, further (continuing)",
    "adv",
    "vayter"
   ],
   [
    "קראַפֿט",
    "force",
    "n",
    "kraft"
   ],
   [
    "אָפּטרײַבן",
    "to repel, to drive away",
    "v",
    "optraybn"
   ],
   [
    "פּטור",
    "rid (of), free (of)",
    "adj",
    "poter"
   ],
   [
    "חיה",
    "animal, beast",
    "n",
    "khaye"
   ],
   [
    "דערקענען",
    "to recognise, to tell",
    "v",
    "derkenen"
   ]
  ],
  "grammar": {
   "title": "Complex sentences: fronted clauses and verb-second order",
   "summary": "When a subordinate clause opens a Yiddish sentence, the main verb follows it directly: כאָטש טאָם איז געווען מיד, האָט ער ווײַטער געאַרבעט (Although Tom was tired, he kept working).",
   "body": [
    "In a Yiddish main clause the conjugated verb stands in second place. A whole subordinate clause can fill the first place, so the main clause then begins with its verb and the subject follows: **ווען זיי האָבן אַרײַנגעזעצט די סאָציאַל־⁠דעמאָקראַטן אין תּפֿיסה, האָב איך געשוויגן** — 'When they locked up the social democrats, I said nothing.' The same happens after **כאָטש**: **כאָטש טאָם איז געווען מיד, האָט ער ווײַטער געאַרבעט**.",
    "A long prepositional phrase in first place works the same way: **צוליב דער טאָטאַלער רוסיפֿיצירונג אין בעלאַרוס, האַלט די בעלאַרוסישע שפּראַך אָט־אָט בײַ אויסשטאַרב** — the verb **האַלט** comes before its subject **די בעלאַרוסישע שפּראַך**. Likewise **אָן דער שטאַרקער קראַפֿט וואָלטן פּראָטאָנען זיך איינער דעם אַנדערן אָפּטרײַבן** ('Without the strong force, protons would repel each other'). In both, a feminine noun after a preposition takes **דער** and an adjective in **-ער**: **דער טאָטאַלער רוסיפֿיצירונג**, **דער שטאַרקער קראַפֿט**.",
    "A conditional clause can also be fronted: **טאָמער קענט איר עס נישט דערקענען, האָב איך ליב צו עסן** — 'In case you couldn't tell, I love to eat.' Again the main clause starts with **האָב** and the subject **איך** follows.",
    "A 'whoever' clause with **ווער עס** can be the subject of the whole sentence: **ווער עס מאַכט פֿון זיך אַ חיה, ווערט דער פּטור פֿונעם ווייטיק פֿון זײַן אַ מענטש** — the main verb **ווערט** comes straight after the clause, and **דער** ('that one') picks the subject up again. Long sentences can then continue after the main clause with a **ווײַל**-clause in ordinary order: **…, האָב איך געשוויגן, ווײַל איך בין נישט געווען קיין סאָציאַל־⁠דעמאָקראַט**."
   ],
   "ex": [
    [
     "ווען זיי האָבן אַרײַנגעזעצט די סאָציאַל־⁠דעמאָקראַטן אין תּפֿיסה, האָב איך געשוויגן, ווײַל איך בין נישט געווען קיין סאָציאַל־⁠דעמאָקראַט.",
     "ven zey hobn arayngezetst di sotsyal-demokratn in tfise, hob ikh geshvign, vayl ikh bin nisht geven keyn sotsyal-demokrat. — When they locked up the social democrats, I said nothing, because I was not a social democrat."
    ],
    [
     "כאָטש טאָם איז געווען מיד, האָט ער ווײַטער געאַרבעט.",
     "khotsh tom iz geven mid, hot er vayter gearbet. — Although Tom was tired, he kept working."
    ],
    [
     "צוליב דער טאָטאַלער רוסיפֿיצירונג אין בעלאַרוס, האַלט די בעלאַרוסישע שפּראַך אָט־אָט בײַ אויסשטאַרב.",
     "tsulib der totaler rusifitsirung in belarus, halt di belarusishe shprakh ot-ot bay oysshtarb. — Due to total Russification in Belarus, the Belarusian language is on the brink of extinction."
    ],
    [
     "אָן דער שטאַרקער קראַפֿט וואָלטן פּראָטאָנען זיך איינער דעם אַנדערן אָפּטרײַבן.",
     "on der shtarker kraft voltn protonen zikh eyner dem andern optraybn. — Without the strong force, protons would repel each other."
    ],
    [
     "ווער עס מאַכט פֿון זיך אַ חיה, ווערט דער פּטור פֿונעם ווייטיק פֿון זײַן אַ מענטש.",
     "ver es makht fun zikh a khaye, vert der poter funem veytik fun zayn a mentsh. — He who makes a beast of himself gets rid of the pain of being a man."
    ],
    [
     "טאָמער קענט איר עס נישט דערקענען, האָב איך ליב צו עסן.",
     "tomer kent ir es nisht derkenen, hob ikh lib tsu esn. — In case you couldn't tell, I love to eat."
    ]
   ],
   "drills": [
    [
     "Say in Yiddish: Although Tom was tired, he kept working.",
     [
      "כאָטש טאָם איז געווען מיד, האָט ער ווײַטער געאַרבעט."
     ]
    ],
    [
     "Say in Yiddish: Due to total Russification in Belarus, the Belarusian language is on the brink of extinction.",
     [
      "צוליב דער טאָטאַלער רוסיפֿיצירונג אין בעלאַרוס, האַלט די בעלאַרוסישע שפּראַך אָט־אָט בײַ אויסשטאַרב."
     ]
    ],
    [
     "Say in Yiddish: Without the strong force, protons would repel each other.",
     [
      "אָן דער שטאַרקער קראַפֿט וואָלטן פּראָטאָנען זיך איינער דעם אַנדערן אָפּטרײַבן."
     ]
    ],
    [
     "Say in Yiddish, to someone you address as איר: In case you couldn't tell, I love to eat.",
     [
      "טאָמער קענט איר עס נישט דערקענען, האָב איך ליב צו עסן."
     ]
    ],
    [
     "Say in Yiddish: He who makes a beast of himself gets rid of the pain of being a man.",
     [
      "ווער עס מאַכט פֿון זיך אַ חיה, ווערט דער פּטור פֿונעם ווייטיק פֿון זײַן אַ מענטש."
     ]
    ]
   ],
   "mistake": [
    "כאָטש טאָם איז געווען מיד, ער האָט ווײַטער געאַרבעט.",
    "כאָטש טאָם איז געווען מיד, האָט ער ווײַטער געאַרבעט.",
    "After a fronted clause the main clause starts with its conjugated verb (האָט) and the subject (ער) follows, as in all the attested examples."
   ]
  },
  "dialogue": {
   "title": "Languages at risk",
   "lines": [
    [
     "A",
     "צוליב דער טאָטאַלער רוסיפֿיצירונג אין בעלאַרוס, האַלט די בעלאַרוסישע שפּראַך אָט־אָט בײַ אויסשטאַרב.",
     "tsulib der totaler rusifitsirung in belarus, halt di belarusishe shprakh ot-ot bay oysshtarb. — Due to total Russification in Belarus, the Belarusian language is on the brink of extinction."
    ],
    [
     "B",
     "בארצעלאנע'ס אפיציעלע שפראכן זענען קאטאלאן און ספאניש. בערך האלב ווילן בעסער רעדן קאטאלאן, מערסטנס פארשטייען עס, און כמעט יעדער קען ספאניש.",
     "bartselones ofitsyele shprakhn zenen katalan un shpanish. beerekh halb viln beser redn katalan, merstns farshteyen es, un kimat yeder ken shpanish. — Barcelona's official languages are Catalan and Spanish. About a half prefer to speak Catalan, a vast majority understands it, and virtually everyone knows Spanish."
    ],
    [
     "A",
     "ווען זיי האָבן אַרײַנגעזעצט די סאָציאַל־⁠דעמאָקראַטן אין תּפֿיסה, האָב איך געשוויגן, ווײַל איך בין נישט געווען קיין סאָציאַל־⁠דעמאָקראַט.",
     "ven zey hobn arayngezetst di sotsyal-demokratn in tfise, hob ikh geshvign, vayl ikh bin nisht geven keyn sotsyal-demokrat. — When they locked up the social democrats, I said nothing, because I was not a social democrat."
    ],
    [
     "B",
     "אפֿשר זענט איר גערעכט.",
     "efsher zent ir gerekht. — Maybe you're right."
    ],
    [
     "A",
     "איך לערן זיך ייִדיש.",
     "ikh lern zikh yidish. — I'm learning Yiddish."
    ],
    [
     "B",
     "דאָס איז אַן אַרבעט וואָס מע מוז טאָן.",
     "dos iz an arbet vos me muz ton. — This is a job that has to be done."
    ]
   ],
   "qs": [
    {
     "q": "Why is Belarusian said to be near extinction?",
     "a": [
      "Because of total Russification",
      "Russification"
     ]
    },
    {
     "q": "What are Barcelona's official languages?",
     "a": [
      "Catalan and Spanish"
     ]
    },
    {
     "q": "How does B describe learning Yiddish?",
     "a": [
      "As a job that has to be done",
      "something that must be done"
     ]
    }
   ]
  }
 }
]);
