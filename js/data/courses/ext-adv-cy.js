import { advBlock } from './_adv.js';

// Welsh B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CY = advBlock('cy', 47, [
 {
  "level": "A2",
  "title": "Elli di gerdded? Can, can't and may I",
  "goal": "Say what you and others can and cannot do, and ask politely for permission.",
  "can": [
   "Say what someone can or cannot do with gallu and methu: Dydy o ddim yn gallu cyfri, Dw i methu nofio",
   "Use the short forms gall and elli di: Gall Mennad esbonio, Elli di gerdded?",
   "Ask permission with Gaf i … / Ga' i …: Gaf i eistedd yma?"
  ],
  "words": [
   [
    "methu",
    "to be unable, can't",
    "v"
   ],
   [
    "elli di",
    "can you (informal)",
    "phrase"
   ],
   [
    "gaf i",
    "may I",
    "phrase"
   ],
   [
    "gall",
    "can (he, she, it)",
    "v"
   ],
   [
    "cyfri",
    "to count",
    "v"
   ],
   [
    "esbonio",
    "to explain",
    "v"
   ],
   [
    "yn arafach",
    "more slowly",
    "adv"
   ],
   [
    "ail adrodd",
    "to repeat",
    "v"
   ],
   [
    "adref",
    "home (homewards)",
    "adv"
   ],
   [
    "wrth gwrs",
    "of course",
    "phrase"
   ],
   [
    "ennill arian",
    "to earn money",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Saying can, can't and may I",
   "summary": "Use gallu for ability and Gaf i for permission: Gaf i eistedd yma? (May I sit here?)",
   "body": [
    "The everyday way to say that someone can do something is to put the verb-noun **gallu** (to be able) after the present of bod, and then the action: **Wyt ti'n gallu siarad yn arafach, os gwelwch yn dda?** (Could you please speak more slowly?). The negative works exactly like any other bod sentence: **Dydy o ddim yn gallu cyfri.** (He can't count.) and **Dydy Vera ddim yn gallu cysgu.** (Vera can't sleep.)",
    "For can't, Welsh also has the verb-noun **methu** (to fail, to be unable). It comes straight after the person: **Dw i methu nofio.** (I can't swim.). Compare the sentence with gallu: **Dwyt ti ddim yn gallu ennill arian heb weithio.** (You can't earn money without working.)",
    "There are also short forms of gallu. **Gall** means he, she or it can: **Gall Mennad esbonio.** (Mennad can explain.). In questions to a friend you will hear **elli di**, and the verb-noun after it takes the soft mutation, so cerdded becomes gerdded: **Elli di gerdded?** (Can you walk?)",
    "To ask permission, use **Gaf i** or its spoken form **Ga' i** (may I) and then the verb-noun. The verb-noun softens here too, so mynd becomes fynd: **Ga' i fynd adref?** (May I go home?) but **Gaf i eistedd yma?** (May I sit here?), where eistedd has no soft form."
   ],
   "ex": [
    [
     "Gaf i eistedd yma?",
     "May I sit here?"
    ],
    [
     "Ga' i fynd adref?",
     "May I go home?"
    ],
    [
     "Elli di gerdded?",
     "Can you walk?"
    ],
    [
     "Gall Mennad esbonio.",
     "Mennad can explain."
    ],
    [
     "Dydy o ddim yn gallu cyfri.",
     "He can't count."
    ],
    [
     "Dw i methu nofio.",
     "I can't swim."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: May I sit here?",
     [
      "Gaf i eistedd yma?",
      "Ga' i eistedd yma?",
      "Ga i eistedd yma?"
     ]
    ],
    [
     "Say in Welsh: May I go home?",
     [
      "Ga' i fynd adref?",
      "Gaf i fynd adref?",
      "Ga i fynd adref?"
     ]
    ],
    [
     "Say in Welsh, using the short form elli: Can you walk?",
     [
      "Elli di gerdded?"
     ]
    ],
    [
     "Say in Welsh, using the short form gall: Mennad can explain.",
     [
      "Gall Mennad esbonio."
     ]
    ],
    [
     "Say in Welsh, using gallu: He can't count.",
     [
      "Dydy o ddim yn gallu cyfri."
     ]
    ],
    [
     "Say in Welsh, using methu: I can't swim.",
     [
      "Dw i methu nofio.",
      "Dw i'n methu nofio."
     ]
    ]
   ],
   "mistake": [
    "Elli di cerdded?",
    "Elli di gerdded?",
    "After elli di the verb-noun takes the soft mutation, so cerdded becomes gerdded."
   ]
  },
  "dialogue": {
   "title": "Ar y ffordd adref",
   "lines": [
    [
     "A",
     "Dw i wedi blino'n racs.",
     "I am exhausted."
    ],
    [
     "B",
     "Elli di gerdded?",
     "Can you walk?"
    ],
    [
     "A",
     "Dw i'n gallu cerdded, ond dw i'n methu rhedeg.",
     "I can walk, but I can't run."
    ],
    [
     "B",
     "Ga i dy helpu di?",
     "May I help you?"
    ],
    [
     "A",
     "Diolch. Ga' i fynd adref?",
     "Thanks. May I go home?"
    ],
    [
     "B",
     "Wrth gwrs. Welai di wedyn!",
     "Of course. See you later!"
    ]
   ],
   "qs": [
    {
     "q": "What can A not do?",
     "a": [
      "Run",
      "A can't run"
     ]
    },
    {
     "q": "What does A ask at the end?",
     "a": [
      "If they may go home",
      "May I go home"
     ]
    }
   ]
  },
  "text": {
   "title": "Noson hir",
   "kind": "Story",
   "paras": [
    [
     "Mae'r nos yn dywyll. Mae hi'n bwrw glaw tu allan. Dydy Vera ddim yn gallu cysgu.",
     "The night is dark. It's raining outside. Vera can't sleep."
    ],
    [
     "Mae rhywun yn canu. Mae o'n sgrechian, nid canu.",
     "Someone's singing. He's screaming, not singing."
    ],
    [
     "Mae hi'n rhy hwyr. Mae hi wedi blino, ond dydy hi ddim yn gallu cysgu.",
     "It's too late. She is tired, but she can't sleep."
    ]
   ],
   "qs": [
    {
     "q": "What is the weather like?",
     "a": [
      "It is raining",
      "Raining"
     ]
    },
    {
     "q": "Why can't Vera sleep?",
     "a": [
      "Someone is singing",
      "Someone is screaming",
      "Because of the singing"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a new Welsh teacher saying what you can and cannot do yet, and politely asking for one or two things (for example that they speak more slowly).",
   "sub": "Uses gallu and methu for ability, at least one polite request, and Ga' i or Gaf i for permission.",
   "use": [
    "methu",
    "yn arafach"
   ],
   "model": [
    "Dw i'n dysgu Cymraeg. Dw i'n gallu darllen, ond dw i'n methu siarad yn gyflym. Wyt ti'n gallu siarad yn arafach, os gwelwch yn dda? Dw i methu nofio, ond dw i'n gallu cerdded. Ga' i fynd adref nawr?",
    "The model contrasts gallu with methu, adds a polite request and ends with a permission question using the soft mutation fynd."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Mae hi'n dweud ei bod hi'n unig: reporting speech",
  "goal": "Report what people said, thought or asked, using bod for that and the right pronoun forms.",
  "can": [
   "Report statements with bod / fod: Dwedodd hi fod awra goch gyda Mary",
   "Use fy mod, ei fod e, ei bod hi, eu bod nhw after dweud, meddwl and gwybod",
   "Say who you told or asked with dweud wrth and gofyn i: Dywedais wrth Tomas, Wyt ti wedi gofyn iddyn nhw?"
  ],
  "words": [
   [
    "dywedais wrth",
    "I told",
    "phrase"
   ],
   [
    "fy mod",
    "that I am",
    "phrase"
   ],
   [
    "ei fod e",
    "that he is",
    "phrase"
   ],
   [
    "ei bod hi",
    "that she is",
    "phrase"
   ],
   [
    "eu bod nhw",
    "that they are",
    "phrase"
   ],
   [
    "gofyn",
    "to ask",
    "v"
   ],
   [
    "iddyn nhw",
    "to them",
    "prep"
   ],
   [
    "yn siŵr",
    "sure",
    "adj"
   ],
   [
    "amlwg",
    "evident, obvious",
    "adj"
   ],
   [
    "y gwir",
    "the truth",
    "n"
   ],
   [
    "ymchwilio",
    "to investigate",
    "v"
   ],
   [
    "awgrymu",
    "to suggest",
    "v"
   ],
   [
    "meddai",
    "said",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting what people say, think and ask",
   "summary": "For 'that' before a present-tense be, Welsh uses bod: Mae hi'n dweud ei bod hi'n unig (She says that she's lonely).",
   "body": [
    "Welsh has no separate word for 'that' before a clause with the present or imperfect of be. Instead the verb-noun **bod** does the job and is followed by the subject: **Dw i ddim yn siŵr bod Tom yn hoffi hynny.** (I'm not sure Tom likes that.). After a past-tense verb such as dywedodd it often takes the soft mutation **fod**: **Dwedodd hi fod awra goch gyda Mary.** (She said that Mary had a red aura.)",
    "When the subject is a pronoun, bod is preceded by the matching possessive: **fy mod** (that I), **ei fod e** (that he), **ei bod hi** (that she), **eu bod nhw** (that they). Compare **Dw i ddim yn meddwl fy mod wedi brifo Mary.** (I don't think that I hurt Mary.), **Mae'n amlwg i bawb ei fod e mewn cariad.** (It's evident to everybody that he's in love.) and **Mae hi'n dweud ei bod hi'n unig.** (She says that she's lonely.). In relaxed speech the possessive can drop: **Mae Mary yn dweud bod hi eisiau ennill.** (Mary says she wants to win.)",
    "To say who you told, use **dweud wrth**: **Dywedais wrth Tomas.** (I told Tom.) and **Dyna ddywedodd fy mam wrtha' i.** (That's what my mom told me.). To say who you asked, use **gofyn i**, which has personal forms such as **iddyn nhw**: **Wyt ti wedi gofyn iddyn nhw?** (Have you asked them?)",
    "When the reported clause is about the future or a possibility, Welsh uses **y** before the verb instead of bod: **Awgrymodd Hsieh yn ystod yr etholiad y gallai Ma ffoi o'r wlad yn ystod argyfwng.** (Hsieh implied during the election that Ma might flee the country during a time of crisis.). Reported questions simply keep the question word: **Mae e'n gwybod ble dyn ni'n byw.** (He knows where we live.)"
   ],
   "ex": [
    [
     "Mae hi'n dweud ei bod hi'n unig.",
     "She says that she's lonely."
    ],
    [
     "Dwedodd hi fod awra goch gyda Mary.",
     "She said that Mary had a red aura."
    ],
    [
     "Mae'n amlwg i bawb ei fod e mewn cariad.",
     "It's evident to everybody that he's in love."
    ],
    [
     "Dywedodd Llynges yr UD hefyd eu bod nhw'n ymchwilio i'r digwyddiad.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Dyna ddywedodd fy mam wrtha' i.",
     "That's what my mom told me."
    ],
    [
     "Mae e'n gwybod ble dyn ni'n byw.",
     "He knows where we live."
    ]
   ],
   "drills": [
    [
     "Say in Welsh: She says that she's lonely.",
     [
      "Mae hi'n dweud ei bod hi'n unig."
     ]
    ],
    [
     "Say in Welsh, using the name Tomas: I told Tom.",
     [
      "Dywedais wrth Tomas."
     ]
    ],
    [
     "Say in Welsh (to a friend): Have you asked them?",
     [
      "Wyt ti wedi gofyn iddyn nhw?"
     ]
    ],
    [
     "Say in Welsh: I'm not sure Tom likes that.",
     [
      "Dw i ddim yn siŵr bod Tom yn hoffi hynny."
     ]
    ],
    [
     "Say in Welsh: He knows where we live.",
     [
      "Mae e'n gwybod ble dyn ni'n byw.",
      "Mae e'n gwybod ble rydyn ni'n byw."
     ]
    ],
    [
     "Say in Welsh: It's evident to everybody that he's in love.",
     [
      "Mae'n amlwg i bawb ei fod e mewn cariad."
     ]
    ]
   ],
   "mistake": [
    "Mae hi'n dweud mae hi'n unig.",
    "Mae hi'n dweud ei bod hi'n unig.",
    "'That she is' after dweud is expressed with bod (ei bod hi), not with mae."
   ]
  },
  "dialogue": {
   "title": "Beth ddywedodd e?",
   "lines": [
    [
     "A",
     "Wyt ti wedi gofyn iddyn nhw?",
     "Have you asked them?"
    ],
    [
     "B",
     "Do. Mae Mary yn dweud bod hi eisiau ennill.",
     "Yes. Mary says she wants to win."
    ],
    [
     "A",
     "A Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Mae e'n dweud ei fod e'n brysur.",
     "He says he's busy."
    ],
    [
     "A",
     "Wyt ti'n meddwl ei fod e'n dweud y gwir?",
     "Do you think he's telling the truth?"
    ],
    [
     "B",
     "Dw i ddim yn siŵr. Mae'n amlwg i bawb ei fod e mewn cariad!",
     "I'm not sure. It's evident to everybody that he's in love!"
    ],
    [
     "A",
     "Efallai fod ti'n iawn.",
     "You may be right."
    ]
   ],
   "qs": [
    {
     "q": "What does Mary say?",
     "a": [
      "She wants to win",
      "That she wants to win"
     ]
    },
    {
     "q": "What reason does Tom give?",
     "a": [
      "He is busy",
      "That he's busy"
     ]
    }
   ]
  },
  "text": {
   "title": "Yn ôl yr adroddiadau",
   "kind": "Article",
   "paras": [
    [
     "Dywedodd diplomatiaid eu bod wedi dod o hyd i ddigon o amwysedd yng nghyfansoddiad Affganistan i benderfynu nad oedd angen yr ail-etholiad. Mae hyn yn mynd yn groes i adroddiadau cynharach, oedd yn dweud y byddai canslo'r ail bleidlais yn erbyn y cyfansoddiad.",
     "Diplomats said that they had found enough ambiguity in the Afghan constitution to determine the runoff as unnecessary. This contradicts earlier reports, which said that cancelling the runoff would have been against the constitution."
    ],
    [
     "Gallai rhai cleifion fod wedi dal yr haint yn yr ysbyty, yn nhyb Dr Moll, ac roedd o leiaf ddau yn weithwyr iechyd yr ysbyty. Mae'r ysbyty wedi dilyn protocol ar gyfer rheoli heintiau, gan gynnwys gwahanu'r cleifion oddi wrth eraill i atal heintio posibl pobl eraill.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers. The hospital has followed protocol for infection control, including separating the patients from others to prevent possible infection of others."
    ],
    [
     "Fe wnaeth y Gweinidog Iechyd fynegi pryder dros les unigolion sy'n manteisio ar gyfreithlondeb dros dro'r sylweddau dan sylw, ac am euogfarnau cysylltiedig â chyffuriau sydd wedi'u cyflwyno ers i'r newidiadau, sydd bellach yn anghyfansoddiadol, ddod i rym. \"Mae'n bwysig nawr o safbwynt iechyd y cyhoedd a chyfiawnder troseddol bod y ddeddfwriaeth yn cael ei chyhoeddi cyn gynted â phosibl\", meddai llefarydd ar ran y llywodraeth.",
     "The Health Minister expressed concern both for the welfare of individuals taking advantage of the temporary legality of the substances involved, and for drug-related convictions handed down since the now-unconstitutional changes came into effect. \"It is now important from both a public health and criminal justice perspective that the legislation be enacted as soon as possible\", said a government spokesperson."
    ]
   ],
   "qs": [
    {
     "q": "What did the diplomats say they had found in the constitution?",
     "a": [
      "Enough ambiguity",
      "Ambiguity"
     ]
    },
    {
     "q": "Where might some patients have caught the infection?",
     "a": [
      "In the hospital",
      "At the hospital"
     ]
    },
    {
     "q": "Who said the legislation should be enacted as soon as possible?",
     "a": [
      "A government spokesperson",
      "A spokesperson"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You asked two friends whether they want to come to a match. Write a short message (80–100 words) to a third friend reporting what each of them said and what you think about it.",
   "sub": "Reports at least two statements with bod and the right pronoun forms (ei fod e, ei bod hi), uses dweud wrth, and adds your own view with Dw i ddim yn siŵr bod …",
   "use": [
    "ei bod hi",
    "ei fod e",
    "yn siŵr"
   ],
   "model": [
    "Shwmae, Siân! Dywedais wrth Tomas a Mary am y gêm nos Sadwrn. Mae Tomas yn dweud ei fod e'n brysur. Mae e'n dweud bod gormod o waith cartref gyda fe hefyd. Dw i ddim yn siŵr bod hynny'n wir. Mae'n amlwg i bawb ei fod e eisiau aros gartref! Gofynnais i Mary wedyn. Mae hi'n dweud ei bod hi eisiau dod. Dywedodd hi hefyd ei bod hi'n gallu gyrru, felly does dim rhaid i ni brynu tocyn trên. Dw i'n meddwl bod hynny'n syniad da. Wyt ti eisiau dod gyda ni? Gad i mi wybod!",
    "The model reports two people's words with ei fod e, ei bod hi and bod, says who was told with dweud wrth, and gives the writer's doubt with Dw i ddim yn siŵr bod."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Mae'n debygol: hedging and degrees of certainty",
  "goal": "Signal exactly how certain a claim is, and distance yourself from claims you are only reporting.",
  "can": [
   "Hedge with efallai + bod / y / mai: Efallai mai saffaris yw'r atyniad mwyaf …",
   "Grade likelihood with mae'n debyg, mae'n debygol, mwy na thebyg, o bosibl and yn sicr",
   "Attribute claims with credir, amcangyfrifir, yn nhyb and yn ôl y sôn"
  ],
  "words": [
   [
    "efallai",
    "perhaps, maybe",
    "adv"
   ],
   [
    "o bosibl",
    "possibly, perhaps",
    "adv"
   ],
   [
    "mwy na thebyg",
    "more than likely",
    "phrase"
   ],
   [
    "mae'n debyg",
    "probably, apparently",
    "phrase"
   ],
   [
    "mae'n debygol",
    "it is likely",
    "phrase"
   ],
   [
    "yn sicr",
    "certainly",
    "adv"
   ],
   [
    "credir",
    "it is believed",
    "v"
   ],
   [
    "amcangyfrifir",
    "it is estimated",
    "v"
   ],
   [
    "ansicr",
    "unsure, uncertain",
    "adj"
   ],
   [
    "tystiolaeth",
    "evidence",
    "n"
   ],
   [
    "amheuaeth",
    "doubt",
    "n"
   ],
   [
    "yn nhyb",
    "in the opinion of",
    "prep"
   ],
   [
    "yn ôl y sôn",
    "reportedly",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Hedging and degrees of certainty",
   "summary": "Mark how sure you are before the claim: Efallai mai saffaris yw'r atyniad mwyaf i dwristiaid yn Affrica (Safaris are perhaps the greatest tourism draw in Africa).",
   "body": [
    "**Efallai** (perhaps) is linked to the claim in three ways, depending on what follows. Before a present-tense be it takes **bod / fod**: **Efallai fod ti'n iawn.** (You may be right.). Before a future or conditional verb it takes **y**: **Efallai y byddwch chi'n cwrdd â Tom os ewch chi i'r llyfrgell.** (You might meet Tom if you go to the library.). When a noun is put first for focus it takes **mai**: **Efallai mai saffaris yw'r atyniad mwyaf i dwristiaid yn Affrica.**",
    "To grade likelihood, use **mae'n debyg** (probably), **mae'n debygol** (it is likely) and **mwy na thebyg** (more than likely). Like other 'that' clauses they are followed by bod: **Felly, mae'n debygol fod y nodiant wedi cael ei ychwanegu fel label yn unig.** (So, it is likely that the notation was added simply as a label.) and **mae'n debyg bod pobl yn amyneddgar ac yn oddefgar** (people were probably patient and understanding). **Mwy na thebyg** can sit inside the clause: **… yn dangos eu bod mwy na thebyg yn ogofâu** (… show that they are likely caves). **O bosibl** (possibly) can follow the focused noun: **Tywydd oer o bosibl yw'r unig berygl gwirioneddol …** (Cold weather is perhaps the only real danger …).",
    "At the confident end, **yn sicr** (certainly) strengthens a claim: **Nid oedd hynny'n gwneud synnwyr i mi; yn sicr nid oedd yn deg.** (That didn't seem to make sense to me; it certainly wasn't fair.). At the doubtful end, use **ansicr** and **amheuaeth**: **Er bod awdurdodau'n ansicr am hygrededd y bygythiad …** (While authorities are unsure of the credibility of the threat …) and **… mae amheuaeth am ei ffitrwydd** (his fitness has been in doubt).",
    "To report a claim without vouching for it, formal Welsh uses impersonal verbs such as **credir** (it is believed) and **amcangyfrifir** (it is estimated): **Amcangyfrifir bod y teiffŵn yn symud tuag at Tsieina ar un ar ddeg kph.** (The typhoon is estimated to be moving toward China at eleven kph.). You can also name the source with **yn nhyb** (in the opinion of) or keep it vague with **yn ôl y sôn** (reportedly): **Gallai rhai cleifion fod wedi dal yr haint yn yr ysbyty, yn nhyb Dr Moll …** (Some patients might have contracted the bug in the hospital, Dr. Moll thinks …). Note the hedged past with **gallai … fod wedi** (might have) in the same sentence."
   ],
   "ex": [
    [
     "Efallai mai saffaris yw'r atyniad mwyaf i dwristiaid yn Affrica ac yn uchafbwynt i lawer o ymwelwyr.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Felly, mae'n debygol fod y nodiant wedi cael ei ychwanegu fel label yn unig.",
     "So, it is likely that the notation was added simply as a label."
    ],
    [
     "Tywydd oer o bosibl yw'r unig berygl gwirioneddol y bydd y rhai sydd heb baratoi yn ei wynebu.",
     "Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "Credir mai dyma'r pumed tro mewn hanes fod pobl wedi sylwi ar ddeunydd wedi'i gadarnhau'n gemegol i fod o blaned Mawrth yn syrthio i'r Ddaear.",
     "This is believed to be the fifth time in history that people have observed what turned out to be chemically confirmed martian material falling to Earth."
    ],
    [
     "Gallai plant lledwyllt fod wedi profi camdriniaeth neu drawma difrifol yn blant cyn cael eu gadael neu cyn rhedeg i ffwrdd.",
     "Feral children may have experienced severe child abuse or trauma before being abandoned or running away."
    ],
    [
     "Nid oedd hynny'n gwneud synnwyr i mi; yn sicr nid oedd yn deg.",
     "That didn't seem to make sense to me; it certainly wasn't fair."
    ]
   ],
   "drills": [
    [
     "Say in Welsh, using efallai and ti: You may be right.",
     [
      "Efallai fod ti'n iawn.",
      "Efallai dy fod ti'n iawn."
     ]
    ],
    [
     "Say in Welsh, using chi: Perhaps you would like to come, too.",
     [
      "Efallai basech chi'n hoffi dod hefyd."
     ]
    ],
    [
     "Translate: So, it is likely that the notation was added simply as a label.",
     [
      "Felly, mae'n debygol fod y nodiant wedi cael ei ychwanegu fel label yn unig."
     ]
    ],
    [
     "Translate: That didn't seem to make sense to me; it certainly wasn't fair.",
     [
      "Nid oedd hynny'n gwneud synnwyr i mi; yn sicr nid oedd yn deg."
     ]
    ],
    [
     "Translate, using the impersonal amcangyfrifir: The typhoon is estimated to be moving toward China at eleven kph.",
     [
      "Amcangyfrifir bod y teiffŵn yn symud tuag at Tsieina ar un ar ddeg kph."
     ]
    ]
   ],
   "mistake": [
    "Efallai saffaris yw'r atyniad mwyaf i dwristiaid yn Affrica.",
    "Efallai mai saffaris yw'r atyniad mwyaf i dwristiaid yn Affrica ac yn uchafbwynt i lawer o ymwelwyr.",
    "When a noun is put first after efallai for focus, it is introduced by mai."
   ]
  },
  "dialogue": {
   "title": "Yn yr ysbyty",
   "lines": [
    [
     "A",
     "Wyt ti wedi darllen y newyddion heddiw?",
     "Have you read the news today?"
    ],
    [
     "B",
     "Do. Gallai rhai cleifion fod wedi dal yr haint yn yr ysbyty, yn nhyb Dr Moll.",
     "Yes. Some patients might have contracted the bug in the hospital, Dr. Moll thinks."
    ],
    [
     "A",
     "Ydy hynny'n sicr?",
     "Is that certain?"
    ],
    [
     "B",
     "Nac ydy, ond mae'n debygol.",
     "No, but it's likely."
    ],
    [
     "A",
     "Mae'r ysbyty wedi dilyn protocol ar gyfer rheoli heintiau.",
     "The hospital has followed protocol for infection control."
    ],
    [
     "B",
     "Yn sicr. Ond mae amheuaeth o hyd.",
     "Certainly. But there is still doubt."
    ],
    [
     "A",
     "Efallai fod ti'n iawn.",
     "You may be right."
    ]
   ],
   "qs": [
    {
     "q": "According to Dr Moll, where might the patients have caught the infection?",
     "a": [
      "In the hospital",
      "At the hospital"
     ]
    },
    {
     "q": "How certain is B about the claim?",
     "a": [
      "Not certain but thinks it is likely",
      "It is likely"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short, carefully hedged news summary (120–150 words) of a health story in which the cause is not yet confirmed. Make clear which points are certain, which are likely and which are only someone's opinion.",
   "sub": "Uses at least three different hedges (efallai, mae'n debygol, yn sicr, gallai … fod wedi), attributes a claim with yn nhyb, and mentions remaining doubt.",
   "use": [
    "yn nhyb",
    "yn sicr",
    "amheuaeth"
   ],
   "model": [
    "Gallai rhai cleifion fod wedi dal yr haint yn yr ysbyty, yn nhyb Dr Moll. Mae'n debygol fod hyn yn wir, gan fod o leiaf ddau ohonynt yn weithwyr iechyd yr ysbyty, ond mae amheuaeth o hyd. Nid yw'r achos wedi cael ei gadarnhau eto. Mae'r ysbyty wedi dilyn protocol ar gyfer rheoli heintiau. Efallai fod rhai cleifion wedi dal yr haint cyn cyrraedd yr ysbyty, ond nid oes tystiolaeth o hynny ar hyn o bryd. Mae'n bosibl hefyd y bydd nifer y cleifion yn codi yn ystod y dyddiau nesaf. Yn sicr, mae'r mater yn bwysig o safbwynt iechyd y cyhoedd, ac mae angen i bawb olchi eu dwylo'n ofalus. Mae'n debyg y bydd angen rhagor o brofion cyn y gellir dweud beth achosodd yr haint. Tan hynny, barn yn unig yw unrhyw esboniad.",
    "The model separates opinion (yn nhyb), likelihood (mae'n debygol, mae'n debyg), possibility (gallai … fod wedi, efallai, mae'n bosibl) and certainty (yn sicr), and says plainly what has not been confirmed."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Bron i 200: describing data and trends",
  "goal": "Describe quantities, approximations, comparisons and changes in figures precisely.",
  "can": [
   "Approximate with tua, bron i, o leiaf and fwy neu lai",
   "Describe growth and change with wedi tyfu … gwaith, cynyddu and codi",
   "Compare quantities with ddwywaith yn fwy tebygol … na, yn llai na and y cant"
  ],
  "words": [
   [
    "cynyddu",
    "to increase",
    "v"
   ],
   [
    "wedi tyfu",
    "has grown",
    "phrase"
   ],
   [
    "o leiaf",
    "at least",
    "phrase"
   ],
   [
    "bron i",
    "nearly, almost",
    "phrase"
   ],
   [
    "fwy neu lai",
    "more or less, roughly",
    "phrase"
   ],
   [
    "y cyfanswm",
    "the total",
    "n"
   ],
   [
    "ychwanegol",
    "additional",
    "adj"
   ],
   [
    "y gyfradd",
    "the rate",
    "n"
   ],
   [
    "ddwywaith yn fwy tebygol",
    "twice as likely",
    "phrase"
   ],
   [
    "yn llai na",
    "less than",
    "phrase"
   ],
   [
    "y cant",
    "per cent",
    "phrase"
   ],
   [
    "ffigur",
    "figure",
    "n"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends precisely",
   "summary": "Say how a figure has changed: Ers hynny, mae maint economaidd Tsieina wedi tyfu 90 gwaith (Since then, China's economic size has grown by 90 times).",
   "body": [
    "For change over time, the perfect with **wedi** is the workhorse: **Ers hynny, mae maint economaidd Tsieina wedi tyfu 90 gwaith.** (Since then, China's economic size has grown by 90 times.). Note **gwaith** after the number for 'times'. For an ongoing rise, use **cynyddu**: **Mae'r perygl posibl yn cynyddu wrth yfed alcohol a gynhyrchir yn anghyfreithlon.** (The potential danger is increased when consuming illegally produced alcohol.). An expected rise in a number can be put with **codi**: **Mae'r cyfanswm marwolaethau yn 15 o leiaf, ffigur y mae disgwyl iddo godi.** (The death toll is at least 15, a figure which is expected to rise.)",
    "Precision often means saying how approximate a number is. Use **tua** (about), **bron i** (nearly), **o leiaf** (at least) and **fwy neu lai** (more or less): **Yn rhyngwladol, mae bron i 200 o sefydliadau teithio rhedeg.** (Internationally, there are nearly 200 running tour organizations.) and **mae faint o law a geir yn aros fwy neu lai'r un fath trwy gydol y flwyddyn** (the amount of rain stays roughly the same throughout the year). In these examples the counted plural noun is joined to the number with **o**: **200 o sefydliadau**, **400,000 o achosion**.",
    "To compare quantities, put the multiplier before the comparative and close with **na**: **Mae ymchwil wedi canfod bod menywod ddwywaith yn fwy tebygol o gael Sglerosis Ymledol na gwrywod.** (Research has found that females are two times more likely to have MS than males.). The same **na** follows **llai**: **Mae traean yn llai na hanner.** (A third is less than a half.). Percentages use **y cant**: **wyth deg y cant o'n nwyddau** (eighty percent of our goods).",
    "Totals and additions are described with **ychwanegol** and **y cyfanswm**: **Mae 300 ychwanegol yn dod â'r cyfanswm i 1,300 o gerbydau i'w caffael i leddfu gorlenwi.** (An additional 300 brings the total to 1,300 carriages to be acquired to relieve overcrowding.). Rates are compared with **y gyfradd**: **… lle mae'r gyfradd oroesi ar gyfer afiechydon fel canser y fron yn hanner rhai gwledydd cyfoethocach.** (… where the survival rates for illnesses such as breast cancer can be half those of richer countries.)"
   ],
   "ex": [
    [
     "Ers hynny, mae maint economaidd Tsieina wedi tyfu 90 gwaith.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Mae'r cyfanswm marwolaethau yn 15 o leiaf, ffigur y mae disgwyl iddo godi.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Mae ymchwil wedi canfod bod menywod ddwywaith yn fwy tebygol o gael Sglerosis Ymledol na gwrywod.",
     "Research has found that females are two times more likely to have MS than males."
    ],
    [
     "Mae 300 ychwanegol yn dod â'r cyfanswm i 1,300 o gerbydau i'w caffael i leddfu gorlenwi.",
     "An additional 300 brings the total to 1,300 carriages to be acquired to relieve overcrowding."
    ],
    [
     "Mae traean yn llai na hanner.",
     "A third is less than a half."
    ],
    [
     "Yn rhyngwladol, mae bron i 200 o sefydliadau teithio rhedeg.",
     "Internationally, there are nearly 200 running tour organizations."
    ]
   ],
   "drills": [
    [
     "Translate: Since then, China's economic size has grown by 90 times.",
     [
      "Ers hynny, mae maint economaidd Tsieina wedi tyfu 90 gwaith."
     ]
    ],
    [
     "Translate: A third is less than a half.",
     [
      "Mae traean yn llai na hanner."
     ]
    ],
    [
     "Translate, using Sglerosis Ymledol for MS: Research has found that females are two times more likely to have MS than males.",
     [
      "Mae ymchwil wedi canfod bod menywod ddwywaith yn fwy tebygol o gael Sglerosis Ymledol na gwrywod."
     ]
    ],
    [
     "Translate: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Mae'r cyfanswm marwolaethau yn 15 o leiaf, ffigur y mae disgwyl iddo godi."
     ]
    ],
    [
     "Translate: Internationally, there are nearly 200 running tour organizations.",
     [
      "Yn rhyngwladol, mae bron i 200 o sefydliadau teithio rhedeg."
     ]
    ]
   ],
   "mistake": [
    "Yn rhyngwladol, mae bron i 200 sefydliadau teithio rhedeg.",
    "Yn rhyngwladol, mae bron i 200 o sefydliadau teithio rhedeg.",
    "In these figures a plural counted noun is joined to the number with o: 200 o sefydliadau."
   ]
  },
  "dialogue": {
   "title": "Y ffigurau diweddaraf",
   "lines": [
    [
     "A",
     "Wyt ti wedi darllen yr ymchwil?",
     "Have you read the research?"
    ],
    [
     "B",
     "Do. Mae ymchwil wedi canfod bod menywod ddwywaith yn fwy tebygol o gael Sglerosis Ymledol na gwrywod.",
     "Yes. Research has found that females are two times more likely to have MS than males."
    ],
    [
     "A",
     "Faint o achosion sydd?",
     "How many cases are there?"
    ],
    [
     "B",
     "Ledled Unol Daleithiau America, mae tua 400,000 o achosion hysbys.",
     "Across the United States of America, there are approximately 400,000 known cases."
    ],
    [
     "A",
     "Ydy'r ffigur yn codi?",
     "Is the figure rising?"
    ],
    [
     "B",
     "Dw i ddim yn gwybod, ond mae'n ffigur mawr.",
     "I don't know, but it's a big figure."
    ]
   ],
   "qs": [
    {
     "q": "Who is more likely to have MS, according to the research?",
     "a": [
      "Women",
      "Females"
     ]
    },
    {
     "q": "About how many known cases are there in the USA?",
     "a": [
      "400,000",
      "About 400,000"
     ]
    }
   ]
  },
  "text": {
   "title": "Ffeithiau a ffigurau",
   "kind": "Article",
   "paras": [
    [
     "Ers hynny, mae maint economaidd Tsieina wedi tyfu 90 gwaith. Am y tro cyntaf, y llynedd fe wnaeth Tsieina allforio mwy o geir na'r Almaen a threchu'r Unol Daleithiau fel y farchnad fwyaf ar gyfer y diwydiant hwn.",
     "Since then, China's economic size has grown by 90 times. For the first time, last year China exported more cars than Germany and surpassed the United States as the biggest market for this industry."
    ],
    [
     "Ledled Unol Daleithiau America, mae tua 400,000 o achosion hysbys o Sglerosis Ymledol (MS), gan ei adael fel y prif afiechyd niwrolegol mewn oedolion iau a chanol oed. Mae ymchwil wedi canfod bod menywod ddwywaith yn fwy tebygol o gael Sglerosis Ymledol na gwrywod.",
     "Across the United States of America, there are approximately 400,000 known cases of Multiple Sclerosis (MS), leaving it as the leading neurological disease in younger and middle aged adults. Research has found that females are two times more likely to have MS than males."
    ],
    [
     "Mae'r ynysfor yn gorwedd 120 cilomedr i'r gogledd o'r Penrhyn. Yr un fwyaf yw Ynys y Brenin Siôr gydag anheddiad Villa Las Estrellas.",
     "The archipelago lies 120 km north of the Peninsula. The largest is King George Island with the settlement of Villa Las Estrellas."
    ]
   ],
   "qs": [
    {
     "q": "By how many times has China's economic size grown?",
     "a": [
      "90 times",
      "Ninety times"
     ]
    },
    {
     "q": "Who is more likely to have MS?",
     "a": [
      "Women",
      "Females"
     ]
    },
    {
     "q": "How far north of the Peninsula does the archipelago lie?",
     "a": [
      "120 km",
      "120 kilometres"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Wrth i, ar ôl i, gan: building long sentences",
  "goal": "Build and understand long formal sentences with time, cause and manner clauses.",
  "can": [
   "Use wrth i and ar ôl i / wedi i with a subject and a soft-mutated verb-noun",
   "Add an accompanying action with gan + verb-noun: gan gychwyn, gan ddatgan, gan gynnwys",
   "Attach place and background clauses with lle and yn ystod"
  ],
  "words": [
   [
    "wrth i",
    "as, while",
    "conj"
   ],
   [
    "ar ôl i",
    "after",
    "conj"
   ],
   [
    "wedi i",
    "after (formal)",
    "conj"
   ],
   [
    "gan gychwyn",
    "beginning, starting",
    "phrase"
   ],
   [
    "gan ddatgan",
    "stating",
    "phrase"
   ],
   [
    "gan gynnwys",
    "including",
    "phrase"
   ],
   [
    "gan fod",
    "since, as (reason)",
    "conj"
   ],
   [
    "lle'r oedd",
    "where there were",
    "phrase"
   ],
   [
    "byth oddi ar",
    "ever since",
    "phrase"
   ],
   [
    "o fewn",
    "within",
    "prep"
   ],
   [
    "yn ystod",
    "during",
    "prep"
   ],
   [
    "yn hytrach na",
    "instead of, rather than",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Subordinate clauses with i and gan",
   "summary": "Wrth i + subject + verb-noun means 'as': Mae'r nwy hwn yn mynd yn deneuach wrth i chi fynd ymhellach o ganol yr Haul (The gas becomes thinner as you go farther from the center of the Sun).",
   "body": [
    "Many Welsh time clauses are built from a preposition + **i** + the subject + a verb-noun, and the verb-noun takes the soft mutation. **Wrth i** means 'as, while': **Mae'r nwy hwn yn mynd yn deneuach wrth i chi fynd ymhellach o ganol yr Haul.** (mynd becomes fynd). Compare **… gwellodd De Affrica'n raddol fodd bynnag wrth i'r twrnamaint fynd rhagddo** (South Africa however steadily improved as the tournament progressed).",
    "**Ar ôl i** and the more formal **wedi i** mean 'after'. With a passive idea, the verb-noun is **cael** in its soft form **gael**: **Wedi i'r argae gael ei adeiladu ym 1963, ataliwyd y llifogydd tymhorol …** (After the dam was built in 1963, the seasonal floods … were halted.) and **Daeth y carchar yn ddrwg-enwog ar ôl i gam-drin carcharorion gael ei ddarganfod yno …** (The jail became notorious after prisoner abuse was discovered there …). The same frame appears in **Byth oddi ar i'r Llywodraeth Ffederal gamu i mewn …** (Ever since the Federal Government stepped in …), where camu softens to gamu.",
    "**Gan** + a soft-mutated verb-noun adds an action that accompanies the main one, much like English '-ing': **Cyrhaeddodd yr Arlywydd George W. Bush Singapôr ar fore Tachwedd 16, gan gychwyn taith wythnos o amgylch Asia.** (… arrived in Singapore …, beginning a week-long tour of Asia.); **… gan ddatgan bod angen iddynt gydbwyso'r hawl i brotest â'r traffig oedd yn cynyddu** (stating that they needed to balance …); **gan gynnwys** (including). **Gan fod** gives a reason: **Gan fod yn bwrw glaw, arhosais adref.** (Since it was raining, I stayed home.)",
    "Long sentences also attach background with **lle** (where) and **yn ystod** (during): **Roedd y claf wedi bod i Nigeria, lle'r oedd rhai achosion o feirws Ebola wedi digwydd.** (The patient had been to Nigeria, where some cases of the Ebola virus have occurred.). **O fewn** (within) sets a time frame: **O fewn dwy flynedd o ddiwedd y rhyfel, roedd y cyn-gynghreiriaid yn awr yn elynion a dechreuodd y Rhyfel Oer.**"
   ],
   "ex": [
    [
     "Mae'r nwy hwn yn mynd yn deneuach wrth i chi fynd ymhellach o ganol yr Haul.",
     "The gas becomes thinner as you go farther from the center of the Sun."
    ],
    [
     "Wedi i'r argae gael ei adeiladu ym 1963, ataliwyd y llifogydd tymhorol a fyddai'n gwasgaru gwaddod drwy'r afon.",
     "After the dam was built in 1963, the seasonal floods that would spread sediment throughout the river were halted."
    ],
    [
     "Cyrhaeddodd yr Arlywydd George W. Bush Singapôr ar fore Tachwedd 16, gan gychwyn taith wythnos o amgylch Asia.",
     "U.S. President George W. Bush arrived in Singapore the morning of November 16, beginning a week-long tour of Asia."
    ],
    [
     "Roedd y claf wedi bod i Nigeria, lle'r oedd rhai achosion o feirws Ebola wedi digwydd.",
     "The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ],
    [
     "Roedd swyddog gyda'r cwmni nwy yn ymbresenoli yn y fan ar ôl i gymydog alw am ollyngiad nwy.",
     "An official with the gas company was reporting to the scene after a neighbor called about a gas leak."
    ],
    [
     "Mae'r un peth yn wir am filwyr oherwydd yn hytrach na bod rhengau'r fyddin yn cael eu sylfaenu ar ddosbarth roedden nhw yn awr yn cael eu sylfaenu ar ansawdd y gwn.",
     "The same goes for the military because instead of army rankings being based on class they were now based on the quality of the gun."
    ]
   ],
   "drills": [
    [
     "Translate: Since it was raining, I stayed home.",
     [
      "Gan fod yn bwrw glaw, arhosais adref."
     ]
    ],
    [
     "Translate: The gas becomes thinner as you go farther from the center of the Sun.",
     [
      "Mae'r nwy hwn yn mynd yn deneuach wrth i chi fynd ymhellach o ganol yr Haul."
     ]
    ],
    [
     "Translate: The patient had been to Nigeria, where some cases of the Ebola virus had occurred.",
     [
      "Roedd y claf wedi bod i Nigeria, lle'r oedd rhai achosion o feirws Ebola wedi digwydd."
     ]
    ],
    [
     "Translate, using wedi i: After the dam was built in 1963, the seasonal floods that would spread sediment throughout the river were halted.",
     [
      "Wedi i'r argae gael ei adeiladu ym 1963, ataliwyd y llifogydd tymhorol a fyddai'n gwasgaru gwaddod drwy'r afon."
     ]
    ],
    [
     "Translate: An official with the gas company was reporting to the scene after a neighbor called about a gas leak.",
     [
      "Roedd swyddog gyda'r cwmni nwy yn ymbresenoli yn y fan ar ôl i gymydog alw am ollyngiad nwy."
     ]
    ]
   ],
   "mistake": [
    "Mae'r nwy hwn yn mynd yn deneuach wrth i chi mynd ymhellach o ganol yr Haul.",
    "Mae'r nwy hwn yn mynd yn deneuach wrth i chi fynd ymhellach o ganol yr Haul.",
    "After wrth i + subject the verb-noun takes the soft mutation, so mynd becomes fynd."
   ]
  },
  "dialogue": {
   "title": "Y brotest",
   "lines": [
    [
     "A",
     "Wyt ti wedi darllen y newyddion heddiw?",
     "Have you read the news today?"
    ],
    [
     "B",
     "Do. Am 11:20, gofynnodd yr heddlu i'r protestwyr symud yn ôl ar y palmant.",
     "Yes. At 11:20, the police asked the protesters to move back on to the pavement."
    ],
    [
     "A",
     "Pam?",
     "Why?"
    ],
    [
     "B",
     "Roedd angen iddynt gydbwyso'r hawl i brotest â'r traffig oedd yn cynyddu.",
     "They needed to balance the right to protest with the traffic building up."
    ],
    [
     "A",
     "Ac wedyn?",
     "And then?"
    ],
    [
     "B",
     "Wrth i'r protestwyr symud yn ôl, roedd y traffig yn symud eto.",
     "As the protesters moved back, the traffic was moving again."
    ],
    [
     "A",
     "Diolch.",
     "Thanks."
    ]
   ],
   "qs": [
    {
     "q": "What did the police ask the protesters to do?",
     "a": [
      "Move back on to the pavement",
      "Move back onto the pavement"
     ]
    },
    {
     "q": "What happened as the protesters moved back?",
     "a": [
      "The traffic moved again",
      "Traffic was moving again"
     ]
    }
   ]
  }
 }
]);
