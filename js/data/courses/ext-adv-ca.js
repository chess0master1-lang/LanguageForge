import { advBlock } from './_adv.js';

// Catalan B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CA = advBlock('ca', 46, [
 {
  "level": "B1",
  "title": "Passing on statements and questions",
  "goal": "Report a statement, permission or question while keeping the speaker and timing clear.",
  "can": [
   "Use va dir que to report a statement and podia marxar to report permission.",
   "Use em va demanar si for a reported yes/no question and li preguntaré on for a reported place question.",
   "Interpret havies enllestit and feia tres dies relative to a past report."
  ],
  "words": [
   [
    "m'ha comunicat",
    "has told me",
    "phrase"
   ],
   [
    "la bona notícia",
    "the good news",
    "phrase"
   ],
   [
    "va dir que",
    "said that",
    "phrase"
   ],
   [
    "va intentar",
    "tried",
    "phrase"
   ],
   [
    "podia marxar",
    "could leave",
    "phrase"
   ],
   [
    "em va demanar si",
    "asked me whether",
    "phrase"
   ],
   [
    "portar-li",
    "bring to her or him",
    "phrase"
   ],
   [
    "una mica de llet",
    "a little milk",
    "phrase"
   ],
   [
    "havies enllestit",
    "you had finished",
    "phrase"
   ],
   [
    "feia tres dies",
    "three days before",
    "phrase"
   ],
   [
    "li preguntaré",
    "I will ask him or her",
    "phrase"
   ],
   [
    "on va anar",
    "where he or she went",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Preserving the content of a report",
   "summary": "Li vaig dir que podia marxar means “I told him or her that he or she could leave”: the permission is embedded inside a report.",
   "body": [
    "Separate who reports from what is reported. In **El Tom va dir que va intentar ajudar la Mary.**, **va dir que** introduces the content of Tom’s statement. The second action belongs inside that statement; the sentence reports his claim that he tried, rather than independently verifying the attempt.",
    "Preserve the kind of message. **Li vaig dir que podia marxar.** reports permission through **podia marxar**. By contrast, **La meva mare em va demanar si podia portar-li una mica de llet.** reports a request framed as a yes/no question. Here **si** means “whether”; it does not introduce a condition.",
    "A reported question can retain a question word without becoming a direct question. In **Li preguntaré on va anar el diumenge.**, **on va anar** gives the question’s content: where the person went. The whole sentence announces a future question. Compare this with the yes/no content introduced by **si** in **La meva mare em va demanar si podia portar-li una mica de llet.**",
    "Track time from the reported conversation. In **Li vas dir que havies enllestit la feina feia tres dies.**, **havies enllestit** places completion before the telling, and **feia tres dies** measures the interval from that past telling. This example supports this particular earlier-event reading; do not mechanically change every reported verb into the same tense."
   ],
   "ex": [
    [
     "En Tom m'ha comunicat la bona notícia.",
     "Tom told me the good news."
    ],
    [
     "El Tom va dir que va intentar ajudar la Mary.",
     "Tom said that he tried to help Mary."
    ],
    [
     "Li vaig dir que podia marxar.",
     "I said he might go."
    ],
    [
     "La meva mare em va demanar si podia portar-li una mica de llet.",
     "My mother asked me if I could fetch some milk."
    ],
    [
     "Li vas dir que havies enllestit la feina feia tres dies.",
     "You told her that you had finished the work three days before."
    ],
    [
     "Li preguntaré on va anar el diumenge.",
     "I will ask him where he went last Sunday."
    ]
   ],
   "drills": [
    [
     "Report exactly: Tom said that he tried to help Mary. Begin El Tom.",
     [
      "El Tom va dir que va intentar ajudar la Mary."
     ]
    ],
    [
     "Say: I told him or her that he or she could leave.",
     [
      "Li vaig dir que podia marxar."
     ]
    ],
    [
     "Report: My mother asked me whether I could bring her a little milk.",
     [
      "La meva mare em va demanar si podia portar-li una mica de llet."
     ]
    ],
    [
     "Say: I will ask him where he went on Sunday.",
     [
      "Li preguntaré on va anar el diumenge."
     ]
    ],
    [
     "Report: You told her that you had finished the work three days before.",
     [
      "Li vas dir que havies enllestit la feina feia tres dies."
     ]
    ],
    [
     "Say: Tom has told me the good news. Begin En Tom.",
     [
      "En Tom m'ha comunicat la bona notícia."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking what was said",
   "lines": [
    [
     "A",
     "En Tom m'ha comunicat la bona notícia.",
     "Tom has told me the good news."
    ],
    [
     "B",
     "Què va dir en Tom?",
     "What did Tom say?"
    ],
    [
     "A",
     "El Tom va dir que va intentar ajudar la Mary.",
     "Tom said that he tried to help Mary."
    ],
    [
     "B",
     "La Mary vol que l'ajudem.",
     "Mary wants us to help her."
    ],
    [
     "A",
     "Crec que necessito ajuda.",
     "I think I need help."
    ],
    [
     "B",
     "Li preguntaré on va anar el diumenge.",
     "I will ask him where he went on Sunday."
    ]
   ],
   "qs": [
    {
     "q": "Does A say that Tom succeeded in helping Mary?",
     "a": [
      "No. A reports that Tom said he tried.",
      "No, only that he tried."
     ]
    },
    {
     "q": "What will B ask Tom?",
     "a": [
      "Where he went on Sunday."
     ]
    }
   ]
  },
  "text": {
   "title": "Messages and unfinished questions",
   "kind": "Story",
   "paras": [
    [
     "En Tom m'ha comunicat la bona notícia. El Tom va dir que va intentar ajudar la Mary.",
     "Tom has told me the good news. Tom said that he tried to help Mary."
    ],
    [
     "La Mary vol que l'ajudem. Crec que necessito ajuda.",
     "Mary wants us to help her. I think I need help."
    ],
    [
     "Li vaig dir que podia marxar. Li preguntaré on va anar el diumenge.",
     "I told him that he could leave. I will ask him where he went on Sunday."
    ]
   ],
   "qs": [
    {
     "q": "Whose attempt to help is reported?",
     "a": [
      "Tom’s.",
      "Tom."
     ]
    },
    {
     "q": "Which question has not yet been asked in the final paragraph?",
     "a": [
      "Where he went on Sunday."
     ]
    },
    {
     "q": "What permission did the narrator report giving?",
     "a": [
      "Permission to leave."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word account of messages about helping Mary and finishing some work. Identify who said what, include a reported request and a question you will ask later, and distinguish an earlier completion from the later conversation. Reuse the supplied sentence patterns and vocabulary.",
   "sub": "A clear account with a statement introduced by que, a request introduced by si, a reported question with on, and a correctly anchored feia tres dies.",
   "use": [
    "va dir que",
    "em va demanar si",
    "feia tres dies"
   ],
   "model": [
    "Ahir vaig parlar amb el Tom i em va comunicar una bona notícia: la Mary ja té feina nova. El Tom va dir que va intentar ajudar la Mary amb les caixes, però que ella ja ho havia fet tot. Després em va trucar la meva mare i em va demanar si podia portar-li una mica de llet. Li vaig dir que sí, perquè havia enllestit la feina feia tres dies i tenia temps. La Mary no va venir a sopar. Li preguntaré on va anar el diumenge.",
    "The compact model distinguishes statements, a request, permission and a future question; expand the context for the full task."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Calibrating a claim",
  "goal": "Distinguish an impression, a limited concession and an attributed allegation without making the claim stronger than the evidence.",
  "can": [
   "Use sembla que and em sembla to mark an impression and its viewpoint.",
   "Use fins a un cert punt and més aviat to qualify the scope or interpretation of a claim.",
   "Interpret presumpte and suposadament as distancing devices rather than confirmation."
  ],
  "words": [
   [
    "sembla que",
    "it seems that",
    "phrase"
   ],
   [
    "em sembla",
    "it seems to me",
    "phrase"
   ],
   [
    "fins a un cert punt",
    "to some extent",
    "phrase"
   ],
   [
    "rumor",
    "rumour",
    "n"
   ],
   [
    "més aviat",
    "rather",
    "phrase"
   ],
   [
    "fer creure",
    "make someone believe",
    "phrase"
   ],
   [
    "tècnica",
    "technique",
    "n"
   ],
   [
    "presumpte",
    "alleged",
    "adj"
   ],
   [
    "atacant",
    "attacker",
    "n"
   ],
   [
    "suposadament",
    "reportedly; supposedly",
    "adv"
   ],
   [
    "anotacions",
    "notes",
    "n"
   ],
   [
    "grolleres",
    "coarse; rude",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Scope, viewpoint and attribution",
   "summary": "Fins a un cert punt, el rumor és cert means “The rumour is true to some extent”, accepting only a limited part of a claim.",
   "body": [
    "Mark the difference between a claim and an impression of it. **Sembla que en Tom no sap parlar francès.** presents Tom’s apparent inability as an impression. **Em sembla que la Mary vol ser professora.** explicitly locates the impression with the speaker through **em**. Neither example supplies proof of the embedded claim.",
    "Limit agreement without reversing it. In **Fins a un cert punt, el rumor és cert.**, **fins a un cert punt** restricts how far the speaker accepts the rumour. It means partial acceptance, not that the rumour is wholly false and not a numerical estimate of its probability.",
    "Qualify an interpretation as well as a fact. In **En realitat sembla més aviat una tècnica per a fer creure la gent que ha de pagar més.**, **sembla més aviat** proposes a more fitting interpretation: it looks more like a way of making people believe they must pay more. The speaker offers a critical reading while still marking it as an appearance.",
    "Keep attribution attached to the right material. **El presumpte atacant va irrompre entre la multitud amb un vehicle de tres rodes i armat amb explosius.** qualifies the identification **atacant** with **presumpte**. In **En les seves anotacions utilitzava paraules que alguns familiars consideraven grolleres, i suposadament blasfemava a l'aula.**, the evaluation belongs to **alguns familiars**, while **suposadament** distances the report of swearing. Do not paraphrase either qualification as an established fact."
   ],
   "ex": [
    [
     "Sembla que en Tom no sap parlar francès.",
     "It seems Tom can't speak French."
    ],
    [
     "Em sembla que la Mary vol ser professora.",
     "It seems to me that Mary wants to be a teacher."
    ],
    [
     "Fins a un cert punt, el rumor és cert.",
     "The rumor is true to some extent."
    ],
    [
     "En realitat sembla més aviat una tècnica per a fer creure la gent que ha de pagar més.",
     "It seems actually to be more a way of tricking people into believing they have to pay more."
    ],
    [
     "El presumpte atacant va irrompre entre la multitud amb un vehicle de tres rodes i armat amb explosius.",
     "The man allegedly drove a three-wheeled vehicle armed with explosives into a crowd."
    ],
    [
     "En les seves anotacions utilitzava paraules que alguns familiars consideraven grolleres, i suposadament blasfemava a l'aula.",
     "In his notes he used words which some parents considered coarse, and he reportedly used profanity in class."
    ]
   ],
   "drills": [
    [
     "Express an impression: It seems Tom cannot speak French.",
     [
      "Sembla que en Tom no sap parlar francès."
     ]
    ],
    [
     "Explicitly mark your viewpoint: It seems to me that Mary wants to be a teacher.",
     [
      "Em sembla que la Mary vol ser professora."
     ]
    ],
    [
     "Accept the rumour only to some extent.",
     [
      "Fins a un cert punt, el rumor és cert."
     ]
    ],
    [
     "Say: It seems that he was a great athlete.",
     [
      "Sembla que va ser un gran atleta."
     ]
    ],
    [
     "Say: It seems I will be awake all night tonight.",
     [
      "Sembla que avui estaré despert tota la nit."
     ]
    ],
    [
     "Offer the qualified critical interpretation: It actually seems rather a technique for making people believe they have to pay more.",
     [
      "En realitat sembla més aviat una tècnica per a fer creure la gent que ha de pagar més."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Separating a rumour from an impression",
   "lines": [
    [
     "A",
     "La Mary vol ser professora?",
     "Does Mary want to be a teacher?"
    ],
    [
     "B",
     "Em sembla que la Mary vol ser professora.",
     "It seems to me that Mary wants to be a teacher."
    ],
    [
     "A",
     "El rumor és cert?",
     "Is the rumour true?"
    ],
    [
     "B",
     "Fins a un cert punt, el rumor és cert.",
     "The rumour is true to some extent."
    ],
    [
     "A",
     "En Tom sap parlar francès?",
     "Can Tom speak French?"
    ],
    [
     "B",
     "Sembla que en Tom no sap parlar francès.",
     "It seems Tom cannot speak French."
    ]
   ],
   "qs": [
    {
     "q": "Does B fully endorse the rumour?",
     "a": [
      "No, only to some extent."
     ]
    },
    {
     "q": "Which statement explicitly gives B’s personal impression?",
     "a": [
      "The statement that Mary wants to be a teacher."
     ]
    },
    {
     "q": "Is Tom’s inability presented as a proven fact?",
     "a": [
      "No, it is presented as an impression."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Keeping a thread across sentences",
  "goal": "Follow whole-idea reference, noun rephrasing and recoverable omissions across a short text.",
  "can": [
   "Identify the earlier idea referred to by això and amb això.",
   "Track a referent renamed as la proposta de llei.",
   "Recover omitted cases and romanen from the parallel phrase aproximadament 100, sense electricitat."
  ],
  "words": [
   [
    "intencions",
    "intentions",
    "n"
   ],
   [
    "ambigüitats",
    "ambiguities",
    "n"
   ],
   [
    "accions físiques",
    "physical actions",
    "phrase"
   ],
   [
    "amb això",
    "with that; by doing that",
    "phrase"
   ],
   [
    "suficient",
    "enough; sufficient",
    "adj"
   ],
   [
    "de moment",
    "for now",
    "phrase"
   ],
   [
    "col·laborador",
    "collaborator",
    "n"
   ],
   [
    "respostes molt amables",
    "very friendly replies",
    "phrase"
   ],
   [
    "la proposta de llei",
    "the proposed legislation",
    "phrase"
   ],
   [
    "esmenada",
    "amended",
    "adj"
   ],
   [
    "romanen",
    "remain",
    "v"
   ],
   [
    "sense electricitat",
    "without electricity",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reference and recoverable information",
   "summary": "In De moment, això és suficient (“For now, that is enough”), això evaluates information already supplied rather than naming it again.",
   "body": [
    "A demonstrative can carry an entire preceding idea forward. **Entre aquestes habilitats, és essencial entendre les intencions dels altres. Això ens permet resoldre possibles ambigüitats d'accions físiques.** uses **Això** for understanding other people’s intentions, not merely for the nearest plural noun. Identify the idea first, then read the consequence.",
    "A reference can also become the object of an evaluation. In **És important condemnar el racisme, però amb això no n'hi ha prou.**, **amb això** points back to condemning racism. The speaker accepts the action’s importance but judges that action insufficient. In Danius’s **He trucat i enviat correus electrònics al seu col·laborador de més confiança i he rebut respostes molt amables. De moment, això és suficient.**, the final sentence instead judges the preceding contact and response sufficient for now.",
    "Follow a referent when its wording changes. **El projecte de llei original va ser redactat per l'exalcaldessa de São Paulo, Marta Suplicy. La proposta de llei, després de ser esmenada, està ara en mans de Roberto Jefferson.** moves from **El projecte de llei original** to **La proposta de llei**. The second noun phrase continues the same legislative thread while the inserted phrase signals an amendment.",
    "Recover an omission only where the surrounding structure supplies it. **S'ha informat que devers 9.400 cases de la zona romanen sense aigua i aproximadament 100, sense electricitat.** leaves the noun and verb unexpressed after **100**. The parallel structure supplies “houses remain”: about 100 houses remain without electricity. This supports this local omission, not unrestricted deletion wherever words seem repetitive."
   ],
   "ex": [
    [
     "Entre aquestes habilitats, és essencial entendre les intencions dels altres. Això ens permet resoldre possibles ambigüitats d'accions físiques.",
     "Among these abilities, understanding the intention of others is crucial. It allows us to resolve possible ambiguities of physical actions."
    ],
    [
     "És important condemnar el racisme, però amb això no n'hi ha prou.",
     "It is important to condemn racism, but that alone is not enough."
    ],
    [
     "El projecte de llei original va ser redactat per l'exalcaldessa de São Paulo, Marta Suplicy. La proposta de llei, després de ser esmenada, està ara en mans de Roberto Jefferson.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson."
    ],
    [
     "S'ha informat que devers 9.400 cases de la zona romanen sense aigua i aproximadament 100, sense electricitat.",
     "It is reported that some 9400 homes in the region are without water and approximately 100 without electricity."
    ],
    [
     "Danius va dir: \"Ara mateix no estem fent res. He trucat i enviat correus electrònics al seu col·laborador de més confiança i he rebut respostes molt amables. De moment, això és suficient.\"",
     "Danius said, \"Right now we are doing nothing. I have called and sent emails to his closest collaborator and received very friendly replies. For now, that is certainly enough.\""
    ]
   ],
   "drills": [
    [
     "State that understanding other people’s intentions is essential among these abilities, then use a demonstrative to say this resolves possible ambiguities of physical actions.",
     [
      "Entre aquestes habilitats, és essencial entendre les intencions dels altres. Això ens permet resoldre possibles ambigüitats d'accions físiques."
     ]
    ],
    [
     "Say that condemning racism is important, but that alone is not enough.",
     [
      "És important condemnar el racisme, però amb això no n'hi ha prou."
     ]
    ],
    [
     "Report approximately 9,400 houses without water and approximately 100 without electricity; retain the omission in the second part. Begin with the impersonal report.",
     [
      "S'ha informat que devers 9.400 cases de la zona romanen sense aigua i aproximadament 100, sense electricitat."
     ]
    ],
    [
     "Give the two-sentence account of the original bill drafted by Marta Suplicy and the amended proposal now with Roberto Jefferson.",
     [
      "El projecte de llei original va ser redactat per l'exalcaldessa de São Paulo, Marta Suplicy. La proposta de llei, després de ser esmenada, està ara en mans de Roberto Jefferson."
     ]
    ],
    [
     "Reproduce Danius’s report: nothing is being done right now; calls and emails to the trusted collaborator brought friendly replies; that is enough for now.",
     [
      "Danius va dir: \"Ara mateix no estem fent res. He trucat i enviat correus electrònics al seu col·laborador de més confiança i he rebut respostes molt amables. De moment, això és suficient.\""
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An editorial check on a project update",
   "lines": [
    [
     "A",
     "La proposta de llei està ara en mans de Roberto Jefferson?",
     "Is the proposed legislation now in Roberto Jefferson’s hands?"
    ],
    [
     "B",
     "La proposta de llei, després de ser esmenada, està ara en mans de Roberto Jefferson.",
     "The proposed legislation, after being amended, is now in Roberto Jefferson’s hands."
    ],
    [
     "A",
     "Has trucat al seu col·laborador de més confiança?",
     "Have you called his most trusted collaborator?"
    ],
    [
     "B",
     "He trucat i enviat correus electrònics al seu col·laborador de més confiança i he rebut respostes molt amables.",
     "I have called and emailed his most trusted collaborator and received very friendly replies."
    ],
    [
     "A",
     "Ara mateix no estem fent res?",
     "Are we doing nothing right now?"
    ],
    [
     "B",
     "De moment, això és suficient.",
     "For now, that is enough."
    ]
   ],
   "qs": [
    {
     "q": "What happened to the proposal before it reached its current holder?",
     "a": [
      "It was amended."
     ]
    },
    {
     "q": "What earlier activity makes the final reference to “that” meaningful?",
     "a": [
      "The calls and emails and the friendly replies."
     ]
    }
   ]
  },
  "text": {
   "title": "A fictional editorial update using source sentences",
   "kind": "Letter",
   "paras": [
    [
     "El projecte de llei original va ser redactat per l'exalcaldessa de São Paulo, Marta Suplicy. La proposta de llei, després de ser esmenada, està ara en mans de Roberto Jefferson.",
     "The original bill was drafted by former mayor of São Paulo, Marta Suplicy. The proposed legislation, after being amended, is now in the hands of Roberto Jefferson."
    ],
    [
     "He trucat i enviat correus electrònics al seu col·laborador de més confiança. He rebut respostes molt amables.",
     "I have called and emailed his most trusted collaborator. I have received very friendly replies."
    ],
    [
     "Ara mateix no estem fent res. De moment, això és suficient.",
     "Right now we are doing nothing. For now, that is enough."
    ]
   ],
   "qs": [
    {
     "q": "Do the original bill and the proposed legislation introduce two unrelated projects?",
     "a": [
      "No. They keep the same legislative project in view."
     ]
    },
    {
     "q": "What does the final judgment treat as sufficient for now?",
     "a": [
      "The contact already made and the replies received."
     ]
    },
    {
     "q": "Does the final paragraph promise immediate further action?",
     "a": [
      "No. It says no action is being taken right now."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Reading clauses inside clauses",
  "goal": "Unpack a long sentence into its main report, embedded claim and restrictions without losing who did what.",
  "can": [
   "Trace nested que clauses from a reporting verb to the content reported.",
   "Distinguish a relative clause restricting organitzacions from the larger report.",
   "Preserve the scope of no permet and sense emmalaltir-se when paraphrasing."
  ],
  "words": [
   [
    "samarretes preferides",
    "favourite T-shirts",
    "phrase"
   ],
   [
    "garantir",
    "guarantee",
    "v"
   ],
   [
    "guerra sectària",
    "sectarian war",
    "phrase"
   ],
   [
    "violència creixent",
    "growing violence",
    "phrase"
   ],
   [
    "havia adoptat",
    "had adopted",
    "phrase"
   ],
   [
    "concedir",
    "award; grant",
    "v"
   ],
   [
    "subvencions",
    "grants",
    "n"
   ],
   [
    "finançament",
    "funding",
    "n"
   ],
   [
    "immerses",
    "involved; embroiled",
    "adj"
   ],
   [
    "sobre els informes",
    "about the reports",
    "phrase"
   ],
   [
    "sense emmalaltir-se",
    "without becoming ill",
    "phrase"
   ],
   [
    "sobreescalfament",
    "overheating",
    "n"
   ]
  ],
  "grammar": {
   "title": "Attachment and scope in long sentences",
   "summary": "In una nova regla que no permet de concedir subvencions (“a new rule that does not allow grants to be awarded”), the relative clause specifies what the rule prohibits.",
   "body": [
    "Find the outer question before following its embedded clauses. **Com li dic a un amic meu que he perdut una samarreta que em va deixar un dia que vaig anar a dormir a casa seva? És de les seves samarretes preferides...** asks how to tell a friend something. The first **que** introduces the lost-shirt message, the next identifies the shirt lent to the speaker, and the last locates the day of the visit. The documented noun-before-relative order is visible in **una samarreta que em va deixar**.",
    "Distinguish reporting from restriction even when both use **que**. In the example beginning **Leslie Aun, una portaveu de la Fundació Komen, va declarar que**, the outer clause attributes a statement to Leslie Aun. Inside it, **una nova regla que no permet de concedir subvencions ni finançament** describes the rule; **organitzacions que estiguin immerses en una investigació legal** restricts which organisations the prohibition concerns. Do not paraphrase it as a ban on all organisations.",
    "Keep negation attached to its clause. **Adverteix que no hi ha ningú que pugui garantir que cap acció a l'Iraq en aquest moment aconsegueixi aturar la guerra sectària, la violència creixent o una deriva caòtica.** embeds a guarantee inside a warning about the absence of anyone able to give that guarantee. Lack of a guarantee is not the same assertion as certainty that every action will fail.",
    "Separate an embedded event from a qualification about its outcome. In the example beginning **El Dr. Lee també ha mostrat la seva preocupació sobre els informes**, the reports concern children who **han resultat infectats** and yet **sense emmalaltir-se**. The final phrase qualifies becoming ill; it does not cancel the reported infection. Retain both parts when shortening the sentence.",
    "Track the voice responsible for an evaluation. In **La setmana passada, el Ministeri d'Economia, Comerç i Indústria (METI) va anunciar que Apple havia informat d'altres 34 incidents relacionats amb el sobreescalfament, que l'empresa va titllar de \"no greus\".**, the ministry announces Apple’s report, and the final relative clause attributes the description **no greus** to the company. A short paraphrase must keep that attribution rather than silently adopting the description."
   ],
   "ex": [
    [
     "Com li dic a un amic meu que he perdut una samarreta que em va deixar un dia que vaig anar a dormir a casa seva? És de les seves samarretes preferides...",
     "How do I tell a friend of mine that I lost a t-shirt he lent me one day when I went to sleep at his house? It's one of his favourite t-shirts..."
    ],
    [
     "Leslie Aun, una portaveu de la Fundació Komen, va declarar que l'organització havia adoptat una nova regla que no permet de concedir subvencions ni finançament a organitzacions que estiguin immerses en una investigació legal.",
     "Leslie Aun, a spokesperson for the Komen Foundation, said the organization adopted a new rule that does not allow grants or funding to be awarded to organizations that are under legal investigation."
    ],
    [
     "Adverteix que no hi ha ningú que pugui garantir que cap acció a l'Iraq en aquest moment aconsegueixi aturar la guerra sectària, la violència creixent o una deriva caòtica.",
     "It warns No one can guarantee that any course of action in Iraq at this point will stop sectarian warfare, growing violence, or a slide toward chaos."
    ],
    [
     "El Dr. Lee també ha mostrat la seva preocupació sobre els informes on alguns infants a Turquia han resultat infectats amb la grip aviària A(H5N1) sense emmalaltir-se.",
     "Dr. Lee also expressed his concern about reports that children in Turkey have now become infected with the A(H5N1) avian influenza virus without becoming ill."
    ],
    [
     "La setmana passada, el Ministeri d'Economia, Comerç i Indústria (METI) va anunciar que Apple havia informat d'altres 34 incidents relacionats amb el sobreescalfament, que l'empresa va titllar de \"no greus\".",
     "Last week, METI announced that Apple had informed it of 34 additional overheating incidents, which the company called \"non-serious.\""
    ]
   ],
   "drills": [
    [
     "Reproduce the question about how to tell a friend you lost the T-shirt he lent you on a day you slept at his house, followed by the comment that it is one of his favourites.",
     [
      "Com li dic a un amic meu que he perdut una samarreta que em va deixar un dia que vaig anar a dormir a casa seva? És de les seves samarretes preferides..."
     ]
    ],
    [
     "Report Leslie Aun’s statement about Komen’s new rule barring grants and funding to organisations under legal investigation, keeping both restrictions.",
     [
      "Leslie Aun, una portaveu de la Fundació Komen, va declarar que l'organització havia adoptat una nova regla que no permet de concedir subvencions ni finançament a organitzacions que estiguin immerses en una investigació legal."
     ]
    ],
    [
     "Give the warning that nobody can guarantee any action in Iraq at this moment will stop sectarian war, growing violence or a chaotic slide.",
     [
      "Adverteix que no hi ha ningú que pugui garantir que cap acció a l'Iraq en aquest moment aconsegueixi aturar la guerra sectària, la violència creixent o una deriva caòtica."
     ]
    ],
    [
     "Report Dr. Lee’s concern about reports of children in Turkey infected with avian influenza A(H5N1) without becoming ill.",
     [
      "El Dr. Lee també ha mostrat la seva preocupació sobre els informes on alguns infants a Turquia han resultat infectats amb la grip aviària A(H5N1) sense emmalaltir-se."
     ]
    ],
    [
     "Reproduce the report that METI announced last week: Apple reported 34 additional overheating incidents, which the company called non-serious.",
     [
      "La setmana passada, el Ministeri d'Economia, Comerç i Indústria (METI) va anunciar que Apple havia informat d'altres 34 incidents relacionats amb el sobreescalfament, que l'empresa va titllar de \"no greus\"."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Clarifying the scope of a funding rule",
   "lines": [
    [
     "A",
     "L'organització havia adoptat una nova regla?",
     "Had the organisation adopted a new rule?"
    ],
    [
     "B",
     "L'organització havia adoptat una nova regla que no permet de concedir subvencions ni finançament a organitzacions que estiguin immerses en una investigació legal.",
     "The organisation had adopted a new rule that does not allow grants or funding to be awarded to organisations involved in a legal investigation."
    ],
    [
     "A",
     "La Mary sap que l'organització havia adoptat una nova regla?",
     "Does Mary know that the organisation had adopted a new rule?"
    ],
    [
     "B",
     "No sé si ho sap.",
     "I don’t know whether she knows."
    ],
    [
     "A",
     "La Mary vol que l'ajudem.",
     "Mary wants us to help her."
    ],
    [
     "B",
     "És important entendre les intencions dels altres.",
     "It is important to understand other people’s intentions."
    ]
   ],
   "qs": [
    {
     "q": "Which organisations fall within the stated prohibition?",
     "a": [
      "Organisations involved in a legal investigation."
     ]
    },
    {
     "q": "Does B know whether Mary is aware of the new rule?",
     "a": [
      "No."
     ]
    },
    {
     "q": "What does Mary want?",
     "a": [
      "She wants them to help her."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a 100–130-word note about an organisation’s funding rule and Mary’s request for help. State the rule, specify exactly which organisations it affects, and distinguish what Mary wants from what you do not know about her knowledge. Use an embedded report and a restrictive clause; keep the prohibition’s scope precise.",
   "sub": "An outer statement about adopting the rule, a clause explaining the rule, a clause restricting affected organisations, and a separate expression of uncertainty.",
   "use": [
    "havia adoptat",
    "subvencions",
    "finançament"
   ],
   "model": [
    "Abans que la Mary ens escrivís, l'organització havia adoptat una nova regla que no permet de concedir subvencions ni finançament a organitzacions que estiguin immerses en una investigació legal. La prohibició, doncs, no afecta totes les organitzacions, sinó només les que es troben en aquesta situació. La Mary ens ha dit que vol que l'ajudem, i això és tot el que sé del cert. No sé, en canvi, si sap que la regla existeix, i em pregunto si algú li ha explicat què significa. És possible que només vulgui ajuda per a entendre-la, però això és una interpretació meva. Abans de prendre cap decisió, cal preguntar-li què necessita i si la seva organització està immersa en una investigació legal.",
    "The model preserves the restricted prohibition and separates Mary’s request from uncertainty and interpretation. Mary’s case is invented for the exercise."
   ]
  }
 }
]);
