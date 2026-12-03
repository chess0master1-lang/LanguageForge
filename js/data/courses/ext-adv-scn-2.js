import { advBlock } from './_adv.js';

// Sicilian B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SCN_2 = advBlock('scn', 27, [
 {
  "level": "A2",
  "title": "Formal register: ponnu and po (can, may)",
  "goal": "I can say what can or may happen in the formal, general style of reference texts.",
  "can": [
   "I can say what several things can do with ponnu and what one thing may do with po.",
   "I can say what cannot be done with nun ponnu èssiri and what happens sometimes with a li voti."
  ],
  "words": [
   [
    "ponnu",
    "they can, they may",
    "v"
   ],
   [
    "po",
    "it can, it may",
    "v"
   ],
   [
    "putevunu",
    "they could",
    "v"
   ],
   [
    "diffunniri",
    "to spread",
    "v"
   ],
   [
    "brillari",
    "to shine",
    "v"
   ],
   [
    "trasiri",
    "to enter",
    "v"
   ],
   [
    "pigghiari",
    "to take, to get",
    "v"
   ],
   [
    "cuntrasti",
    "controversies, contrasts",
    "n"
   ],
   [
    "sprimuti",
    "expressed, listed",
    "adj"
   ],
   [
    "fattori",
    "factors",
    "n"
   ],
   [
    "prezzu",
    "price",
    "n"
   ],
   [
    "vitirani",
    "veterans",
    "n"
   ],
   [
    "transitura",
    "transitory",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Formal register: can and may with ponnu and po",
   "summary": "Possibility is said with ponnu: Li virus si ponnu diffunniri ntà tanti manèri. (Viruses can spread in many ways.)",
   "body": [
    "Reference and scientific texts say what is possible with the verb **ponnu** (\"they can\") followed by an infinitive. **Li virus si ponnu diffunniri ntà tanti manèri** means \"Viruses can spread in many ways\", and **Li sò successi ponnu brillari** means \"Its successes can shine\". The plural subject (**li virus**, **li sò successi**) takes **ponnu**.",
    "A singular subject takes **po**: **Iḍḍu po essiri u cchiù vecchiu crobbu** (It may be the oldest globe) and **Na parti po criari un graficu** (Parts of this may create a plot). Compare **ponnu** with plural and **po** with singular in these attested sentences.",
    "The negative and passive are impersonal: **Nna stu casu, li suluzzioni nun ponnu èssiri sprimuti una a una** means \"In this case, the solutions cannot be listed\". The formal, impersonal feel comes from the passive **èssiri sprimuti** and from the general statement without \"I\" or \"you\".",
    "The past form is **putevunu** (\"they could\"): **Li vitirani ni putevunu pigghiari una a nu prezzu assai cchiù vasciu**. Frequency can be added: **Li pruggetti ncignerìstici a li voti ponnu aviri cuntrasti** (Engineering projects can sometimes be subject to controversy)."
   ],
   "ex": [
    [
     "Li virus si ponnu diffunniri ntà tanti manèri.",
     "Viruses can spread in many ways."
    ],
    [
     "Li sò successi ponnu brillari ma sunnu spissu transitura.",
     "Its successes can shine but tend to be transitory."
    ],
    [
     "Puru li condizzioni ambientali ponnu trasiri comu fattori.",
     "Environmental conditions may also enter as factors."
    ],
    [
     "Li pruggetti ncignerìstici a li voti ponnu aviri cuntrasti.",
     "Engineering projects can be subject to controversy."
    ],
    [
     "Nna stu casu, li suluzzioni nun ponnu èssiri sprimuti una a una.",
     "In this case, the solutions cannot be listed."
    ],
    [
     "Li vitirani ni putevunu pigghiari una a nu prezzu assai cchiù vasciu.",
     "Veterans could get one with a much lower down payment."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: Viruses can spread in many ways.",
     [
      "Li virus si ponnu diffunniri ntà tanti manèri."
     ]
    ],
    [
     "Say in Sicilian: Its successes can shine but tend to be transitory.",
     [
      "Li sò successi ponnu brillari ma sunnu spissu transitura."
     ]
    ],
    [
     "Say in Sicilian: Environmental conditions may also enter as factors.",
     [
      "Puru li condizzioni ambientali ponnu trasiri comu fattori."
     ]
    ],
    [
     "Say in Sicilian: Engineering projects can be subject to controversy.",
     [
      "Li pruggetti ncignerìstici a li voti ponnu aviri cuntrasti."
     ]
    ],
    [
     "Say in Sicilian: In this case, the solutions cannot be listed.",
     [
      "Nna stu casu, li suluzzioni nun ponnu èssiri sprimuti una a una."
     ]
    ],
    [
     "Say in Sicilian: Veterans could get one with a much lower down payment.",
     [
      "Li vitirani ni putevunu pigghiari una a nu prezzu assai cchiù vasciu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A science discussion",
   "lines": [
    [
     "A",
     "Li virus si ponnu diffunniri ntà tanti manèri.",
     "Viruses can spread in many ways."
    ],
    [
     "B",
     "Li sò successi ponnu brillari ma sunnu spissu transitura.",
     "Its successes can shine but tend to be transitory."
    ],
    [
     "A",
     "Puru li condizzioni ambientali ponnu trasiri comu fattori.",
     "Environmental conditions may also enter as factors."
    ],
    [
     "B",
     "Li pruggetti ncignerìstici a li voti ponnu aviri cuntrasti.",
     "Engineering projects can be subject to controversy."
    ],
    [
     "A",
     "Nna stu casu, li suluzzioni nun ponnu èssiri sprimuti una a una.",
     "In this case, the solutions cannot be listed."
    ],
    [
     "B",
     "Li vitirani ni putevunu pigghiari una a nu prezzu assai cchiù vasciu.",
     "Veterans could get one with a much lower down payment."
    ]
   ],
   "qs": [
    {
     "q": "What can viruses do?",
     "a": [
      "Spread in many ways",
      "They can spread"
     ]
    },
    {
     "q": "What could veterans get at a lower down payment?",
     "a": [
      "One (a purchase)",
      "One at a lower price"
     ]
    }
   ]
  },
  "text": {
   "title": "What can happen",
   "kind": "Article",
   "paras": [
    [
     "Li virus si ponnu diffunniri ntà tanti manèri. Li sò successi ponnu brillari ma sunnu spissu transitura.",
     "Viruses can spread in many ways. Its successes can shine but tend to be transitory."
    ],
    [
     "Puru li condizzioni ambientali ponnu trasiri comu fattori. Li pruggetti ncignerìstici a li voti ponnu aviri cuntrasti.",
     "Environmental conditions may also enter as factors. Engineering projects can be subject to controversy."
    ],
    [
     "Nna stu casu, li suluzzioni nun ponnu èssiri sprimuti una a una. Li vitirani ni putevunu pigghiari una a nu prezzu assai cchiù vasciu.",
     "In this case, the solutions cannot be listed. Veterans could get one with a much lower down payment."
    ]
   ],
   "qs": [
    {
     "q": "What may enter as factors?",
     "a": [
      "Environmental conditions",
      "The environment"
     ]
    },
    {
     "q": "What cannot be listed one by one?",
     "a": [
      "The solutions",
      "Solutions"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4-5 sentences in a formal, general style about what can happen: use ponnu with a plural subject, po with a singular subject, and one negative with nun ponnu. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer matches ponnu with a plural subject and po with a singular subject, and keeps the impersonal tone.",
   "use": [
    "ponnu",
    "brillari"
   ],
   "model": [
    "Li virus si ponnu diffunniri ntà tanti manèri. Li sò successi ponnu brillari ma sunnu spissu transitura. Puru li condizzioni ambientali ponnu trasiri comu fattori. Li pruggetti ncignerìstici a li voti ponnu aviri cuntrasti. Nna stu casu, li suluzzioni nun ponnu èssiri sprimuti una a una.",
    "The model strings together general possibilities with ponnu and one impersonal negative."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal register: real conditions with si, sannunca, sinunè",
  "goal": "I can state a condition and its consequence in a precise, written style.",
  "can": [
   "I can open a condition with Si and close it with sannunca (otherwise) or sinunè (unless).",
   "I can use the short written form Si cunfirmatu (if confirmed) without a verb."
  ],
  "words": [
   [
    "sannunca",
    "otherwise",
    "adv"
   ],
   [
    "sinunè",
    "unless",
    "conj"
   ],
   [
    "cunfirmatu",
    "confirmed",
    "adj"
   ],
   [
    "specificatu",
    "specified",
    "adj"
   ],
   [
    "struppija",
    "you get hurt",
    "v"
   ],
   [
    "succùrriri",
    "to help",
    "v"
   ],
   [
    "fausa",
    "false",
    "adj"
   ],
   [
    "scuperta",
    "discovery, find",
    "n"
   ],
   [
    "valuri",
    "value",
    "n"
   ],
   [
    "asintotu",
    "asymptote",
    "n"
   ],
   [
    "nùmmaru",
    "number",
    "n"
   ],
   [
    "riali",
    "real",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Written conditions: si, sannunca, sinunè",
   "summary": "A condition is opened with Si: Si lu fattu è veru, di sìcutu l’idea è vera; sannunca, chista è fausa. (If the fact is true, then the idea is true; otherwise, it is false.)",
   "body": [
    "A condition opens with **Si**, followed by a full clause: **Si lu fattu è veru, di sìcutu l'idea è vera; sannunca, chista è fausa** means \"If the fact is true, then the idea is true; otherwise, it is false\". The alternative is introduced by **sannunca** (otherwise).",
    "The same **Si** works with a comparison and a negative result: **Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu** (If the degree is higher than one, the graph does not have any asymptote). The consequence follows the comma.",
    "Written style can shorten the condition. **Si cunfirmatu, la scuperta chiue la circata di ottu anni d'Allen** means \"If confirmed, the find completes Allen's eight-year search\": here **Si** is followed only by a participle, with no verb. A condition that excludes a case is **sinunè**: **sinunè specificatu a n'autra manera** (unless otherwise stated).",
    "Compare the personal and the formal forms. **Si inusi struppija circannu di succùrriri, fa addivintari li cosi ancora peju** (If you get hurt trying to help, you may only make matters worse) addresses the reader directly; **Si unu ntra a o b è zeru, cunzìdiralu n'idintità** gives a command after the condition. The shortened **Si cunfirmatu** and **sinunè specificatu** are the formal written forms."
   ],
   "ex": [
    [
     "Si lu fattu è veru, di sìcutu l’idea è vera; sannunca, chista è fausa.",
     "If the fact is true, then the idea is true; otherwise, it is false."
    ],
    [
     "Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu.",
     "If the degree is higher than one, the graph does not have any asymptote."
    ],
    [
     "Si inusi struppija circannu di succùrriri, fa addivintari li cosi ancora peju.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "Si cunfirmatu, la scuperta chiue la circata di ottu anni d’Allen pî Musashi.",
     "If confirmed, the find completes Allen's eight-year search for the Musashi."
    ],
    [
     "Sti reguli sunnu boni pi qualsiasi nùmmaru x riali o complicatu, sinunè specificatu a n’autra manera.",
     "These rules apply for any real or complex number x, unless otherwise stated."
    ],
    [
     "Si unu ntra a o b è zeru, cunzìdiralu n'idintità.",
     "If either a or b is zero, treat it as an identity."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: If the fact is true, then the idea is true; otherwise, it is false.",
     [
      "Si lu fattu è veru, di sìcutu l’idea è vera; sannunca, chista è fausa."
     ]
    ],
    [
     "Say in Sicilian: If the degree is higher than one, the graph does not have any asymptote.",
     [
      "Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu."
     ]
    ],
    [
     "Say in Sicilian: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Si inusi struppija circannu di succùrriri, fa addivintari li cosi ancora peju."
     ]
    ],
    [
     "Say in Sicilian: If confirmed, the find completes Allen's eight-year search for the Musashi.",
     [
      "Si cunfirmatu, la scuperta chiue la circata di ottu anni d’Allen pî Musashi."
     ]
    ],
    [
     "Say in Sicilian: These rules apply for any real or complex number x, unless otherwise stated.",
     [
      "Sti reguli sunnu boni pi qualsiasi nùmmaru x riali o complicatu, sinunè specificatu a n’autra manera."
     ]
    ],
    [
     "Say in Sicilian: If either a or b is zero, treat it as an identity.",
     [
      "Si unu ntra a o b è zeru, cunzìdiralu n'idintità."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking the rules",
   "lines": [
    [
     "A",
     "Si lu fattu è veru, di sìcutu l’idea è vera; sannunca, chista è fausa.",
     "If the fact is true, then the idea is true; otherwise, it is false."
    ],
    [
     "B",
     "Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu.",
     "If the degree is higher than one, the graph does not have any asymptote."
    ],
    [
     "A",
     "Si cunfirmatu, la scuperta chiue la circata di ottu anni d’Allen pî Musashi.",
     "If confirmed, the find completes Allen's eight-year search for the Musashi."
    ],
    [
     "B",
     "Sti reguli sunnu boni pi qualsiasi nùmmaru x riali o complicatu, sinunè specificatu a n’autra manera.",
     "These rules apply for any real or complex number x, unless otherwise stated."
    ],
    [
     "A",
     "Si inusi struppija circannu di succùrriri, fa addivintari li cosi ancora peju.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "B",
     "Si unu ntra a o b è zeru, cunzìdiralu n'idintità.",
     "If either a or b is zero, treat it as an identity."
    ]
   ],
   "qs": [
    {
     "q": "What happens if the degree is higher than one?",
     "a": [
      "The graph has no asymptote",
      "No asymptote"
     ]
    },
    {
     "q": "What does the find complete, if confirmed?",
     "a": [
      "Allen's eight-year search for the Musashi",
      "The search for the Musashi"
     ]
    }
   ]
  },
  "text": {
   "title": "Rules and conditions",
   "kind": "Article",
   "paras": [
    [
     "Si lu fattu è veru, di sìcutu l’idea è vera; sannunca, chista è fausa. Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu.",
     "If the fact is true, then the idea is true; otherwise, it is false. If the degree is higher than one, the graph does not have any asymptote."
    ],
    [
     "Si inusi struppija circannu di succùrriri, fa addivintari li cosi ancora peju. Si cunfirmatu, la scuperta chiue la circata di ottu anni d’Allen pî Musashi.",
     "If you get hurt trying to help, you may only serve to make matters worse. If confirmed, the find completes Allen's eight-year search for the Musashi."
    ],
    [
     "Sti reguli sunnu boni pi qualsiasi nùmmaru x riali o complicatu, sinunè specificatu a n’autra manera. Si unu ntra a o b è zeru, cunzìdiralu n'idintità.",
     "These rules apply for any real or complex number x, unless otherwise stated. If either a or b is zero, treat it as an identity."
    ]
   ],
   "qs": [
    {
     "q": "What do the rules apply to unless otherwise stated?",
     "a": [
      "Any real or complex number x",
      "Real or complex numbers"
     ]
    },
    {
     "q": "What happens if you get hurt trying to help?",
     "a": [
      "You may make matters worse",
      "Things may get worse"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4-5 sentences in a formal style stating conditions: use Si with a full clause, sannunca for the alternative, and one short Si + participle. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer states each condition with Si and gives the alternative with sannunca or sinunè.",
   "use": [
    "sannunca",
    "cunfirmatu"
   ],
   "model": [
    "Si lu fattu è veru, di sìcutu l’idea è vera; sannunca, chista è fausa. Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu. Si cunfirmatu, la scuperta chiue la circata di ottu anni d’Allen pî Musashi. Sti reguli sunnu boni pi qualsiasi nùmmaru x riali o complicatu, sinunè specificatu a n’autra manera.",
    "The model gives full conditions, a short participle condition and an exception with sinunè."
   ]
  },
  "situations": [
   {
    "prompt": "You write first-aid advice speaking directly to the reader: if they get hurt while trying to help, they may only make matters worse.",
    "criteria": [
     "Addresses the reader directly (inusi)",
     "Opens the condition with Si"
    ],
    "model": [
     "Si inusi struppija circannu di succùrriri, fa addivintari li cosi ancora peju.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    "evidence": [
     "Si inusi struppija circannu di succùrriri, fa addivintari li cosi ancora peju.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ]
   },
   {
    "prompt": "In a formal mathematical text, state impersonally that if the degree is higher than one, the graph has no asymptote.",
    "criteria": [
     "Si followed by a full clause about a thing",
     "Nobody is addressed"
    ],
    "model": [
     "Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu.",
     "If the degree is higher than one, the graph does not have any asymptote."
    ],
    "evidence": [
     "Si lu valuri è cchiù granni di unu, lu gràficu nun àvi nuḍḍu asintotu.",
     "If the degree is higher than one, the graph does not have any asymptote."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal register: however at the start of a sentence",
  "goal": "I can start a sentence with a written \"however\" and tell it from the plain ma between clauses.",
  "can": [
   "I can open a sentence with Tuttavia, Comunqui, Cumunca or Com'è gghiè.",
   "I can join two clauses with ma when the contrast stays inside one sentence."
  ],
  "words": [
   [
    "tuttavia",
    "however",
    "adv"
   ],
   [
    "comunqui",
    "however",
    "adv"
   ],
   [
    "cumunca",
    "however",
    "adv"
   ],
   [
    "firìti",
    "injuries",
    "n"
   ],
   [
    "schema",
    "pattern",
    "n"
   ],
   [
    "mutazziuni",
    "mutations",
    "n"
   ],
   [
    "rilazziuni",
    "relationship",
    "n"
   ],
   [
    "liniari",
    "linear",
    "adj"
   ],
   [
    "difficili",
    "difficult",
    "adj"
   ],
   [
    "manera",
    "manner, way",
    "n"
   ],
   [
    "prisenti",
    "present",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Formal register: sentence-initial however",
   "summary": "A written \"however\" opens the sentence: Comunqui, l’autista appi firìti gravi ntâ testa. (However, the driver sustained serious injuries to the head.)",
   "body": [
    "Written Sicilian opens a contrasting sentence with an adverb that means \"however\". **Comunqui, l'autista appi firìti gravi ntâ testa** means \"However, the driver sustained serious injuries to the head\". The adverb stands first and is followed by a comma.",
    "Several spellings and words do the same job: **Cumunca, chistu era un casu sìmplici e cumuni di mala identificazzioni** (However, this was a simple, and common, case of misidentification), **Com'è gghiè, assà mutazziuni ... hannu effetti diliterii** and **Tuttavia, è difficili addifinìri lu mètudu 'n manera banali** (There are difficulties in a formulaic statement of method, however). All are glossed \"However\" in the corpus.",
    "The plain conjunction **ma** works differently: it joins two clauses in one sentence. **I rapprisintanti da Société francisi èranu prisenti, ma Broca un c'era** means \"Representatives from the French Société were present, though not Broca\". Compare this with the sentence-initial adverbs, which start a new sentence and mark a more formal, written contrast.",
    "A final check: **Com'è gghiè, la rilazziuni non è liniari ...** shows that the adverb does not change the rest of the sentence: the clause that follows is an ordinary statement. Choose the adverb for written style and **ma** inside a sentence."
   ],
   "ex": [
    [
     "Comunqui, l’autista appi firìti gravi ntâ testa.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "Cumunca, chistu era un casu sìmplici e cumuni di mala identificazzioni.",
     "However, this was a simple, and common, case of misidentification."
    ],
    [
     "Com'è gghiè, assà mutazziuni ntà lu DNA non cudificanti hannu effetti diliterii.",
     "However, many mutations in non-coding DNA have deleterious effects."
    ],
    [
     "Tuttavia, è difficili addifinìri lu mètudu ‘n manera banali.",
     "There are difficulties in a formulaic statement of method, however."
    ],
    [
     "Com'è gghiè, la rilazziuni non è liniari ntà l'armali ca notunu o vulunu.",
     "However, the relationship is non-linear in animals that swim or fly."
    ],
    [
     "I rapprisintanti da Société francisi èranu prisenti, ma Broca un c’era.",
     "Representatives from the French Société were present, though not Broca."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: However, the driver sustained serious injuries to the head.",
     [
      "Comunqui, l’autista appi firìti gravi ntâ testa."
     ]
    ],
    [
     "Say in Sicilian: However, this was a simple, and common, case of misidentification.",
     [
      "Cumunca, chistu era un casu sìmplici e cumuni di mala identificazzioni."
     ]
    ],
    [
     "Say in Sicilian: However, many mutations in non-coding DNA have deleterious effects.",
     [
      "Com'è gghiè, assà mutazziuni ntà lu DNA non cudificanti hannu effetti diliterii."
     ]
    ],
    [
     "Say in Sicilian: There are difficulties in a formulaic statement of method, however.",
     [
      "Tuttavia, è difficili addifinìri lu mètudu ‘n manera banali."
     ]
    ],
    [
     "Say in Sicilian: However, the relationship is non-linear in animals that swim or fly.",
     [
      "Com'è gghiè, la rilazziuni non è liniari ntà l'armali ca notunu o vulunu."
     ]
    ],
    [
     "Say in Sicilian: Representatives from the French Société were present, though not Broca.",
     [
      "I rapprisintanti da Société francisi èranu prisenti, ma Broca un c’era."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Discussing a report",
   "lines": [
    [
     "A",
     "I rapprisintanti da Société francisi èranu prisenti, ma Broca un c’era.",
     "Representatives from the French Société were present, though not Broca."
    ],
    [
     "B",
     "Comunqui, l’autista appi firìti gravi ntâ testa.",
     "However, the driver sustained serious injuries to the head."
    ],
    [
     "A",
     "Cumunca, chistu era un casu sìmplici e cumuni di mala identificazzioni.",
     "However, this was a simple, and common, case of misidentification."
    ],
    [
     "B",
     "Com'è gghiè, assà mutazziuni ntà lu DNA non cudificanti hannu effetti diliterii.",
     "However, many mutations in non-coding DNA have deleterious effects."
    ],
    [
     "A",
     "Tuttavia, è difficili addifinìri lu mètudu ‘n manera banali.",
     "There are difficulties in a formulaic statement of method, however."
    ],
    [
     "B",
     "Com'è gghiè, la rilazziuni non è liniari ntà l'armali ca notunu o vulunu.",
     "However, the relationship is non-linear in animals that swim or fly."
    ]
   ],
   "qs": [
    {
     "q": "Who was missing at the meeting?",
     "a": [
      "Broca",
      "Broca was not there"
     ]
    },
    {
     "q": "What did the driver suffer?",
     "a": [
      "Serious head injuries",
      "Head injuries"
     ]
    }
   ]
  },
  "text": {
   "title": "However",
   "kind": "Article",
   "paras": [
    [
     "Comunqui, l’autista appi firìti gravi ntâ testa. Cumunca, chistu era un casu sìmplici e cumuni di mala identificazzioni.",
     "However, the driver sustained serious injuries to the head. However, this was a simple, and common, case of misidentification."
    ],
    [
     "Com'è gghiè, assà mutazziuni ntà lu DNA non cudificanti hannu effetti diliterii. Tuttavia, è difficili addifinìri lu mètudu ‘n manera banali.",
     "However, many mutations in non-coding DNA have deleterious effects. There are difficulties in a formulaic statement of method, however."
    ],
    [
     "Com'è gghiè, la rilazziuni non è liniari ntà l'armali ca notunu o vulunu. I rapprisintanti da Société francisi èranu prisenti, ma Broca un c’era.",
     "However, the relationship is non-linear in animals that swim or fly. Representatives from the French Société were present, though not Broca."
    ]
   ],
   "qs": [
    {
     "q": "What was a simple and common case?",
     "a": [
      "Misidentification",
      "A case of misidentification"
     ]
    },
    {
     "q": "Is the relationship linear in animals that swim or fly?",
     "a": [
      "No, it is non-linear",
      "It is not linear"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 4-5 sentences about a report where each new sentence adds a contrast: start sentences with Comunqui, Cumunca or Tuttavia, and join one contrast inside a sentence with ma. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer uses an initial however for contrasts between sentences and ma within one sentence.",
   "use": [
    "tuttavia",
    "liniari"
   ],
   "model": [
    "I rapprisintanti da Société francisi èranu prisenti, ma Broca un c’era. Comunqui, l’autista appi firìti gravi ntâ testa. Cumunca, chistu era un casu sìmplici e cumuni di mala identificazzioni. Tuttavia, è difficili addifinìri lu mètudu ‘n manera banali. Com'è gghiè, la rilazziuni non è liniari ntà l'armali ca notunu o vulunu.",
    "The model moves between sentences with initial adverbs and keeps ma for a contrast within a sentence."
   ]
  },
  "situations": [
   {
    "prompt": "In a written report, open a contrasting sentence with a sentence-initial adverb to say that the driver suffered serious head injuries.",
    "criteria": [
     "Starts the sentence with the adverb Comunqui and a comma",
     "The following clause is an ordinary statement"
    ],
    "model": [
     "Comunqui, l’autista appi firìti gravi ntâ testa.",
     "However, the driver sustained serious injuries to the head."
    ],
    "evidence": [
     "Comunqui, l’autista appi firìti gravi ntâ testa.",
     "However, the driver sustained serious injuries to the head."
    ]
   },
   {
    "prompt": "State within a single sentence that representatives of the French Société were present, though Broca was not.",
    "criteria": [
     "Joins two clauses with the plain conjunction ma",
     "No sentence-initial adverb"
    ],
    "model": [
     "I rapprisintanti da Société francisi èranu prisenti, ma Broca un c’era.",
     "Representatives from the French Société were present, though not Broca."
    ],
    "evidence": [
     "I rapprisintanti da Société francisi èranu prisenti, ma Broca un c’era.",
     "Representatives from the French Société were present, though not Broca."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Emphasis and focus: it is … that",
  "goal": "I can put one element of a sentence in focus with a cleft such as Fu … ca and È funnamentali ca.",
  "can": [
   "I can focus an element with Fu … ca and Èra … ca.",
   "I can state what is essential with È funnamentali ca and what is concluded with Si conchiudìu ca."
  ],
  "words": [
   [
    "funnamentali",
    "essential, fundamental",
    "adj"
   ],
   [
    "vìnnita",
    "sale",
    "n"
   ],
   [
    "intirnazziunali",
    "international",
    "adj"
   ],
   [
    "virìfica",
    "testing, verification",
    "n"
   ],
   [
    "privisioni",
    "prediction",
    "n"
   ],
   [
    "scanusciutu",
    "unknown",
    "adj"
   ],
   [
    "conchiudìu",
    "it was concluded",
    "v"
   ],
   [
    "partita",
    "match, game",
    "n"
   ],
   [
    "trofèu",
    "trophy",
    "n"
   ],
   [
    "annanzi",
    "ago, before",
    "adv"
   ],
   [
    "studiu",
    "study",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis and focus with clefts",
   "summary": "A focused element is put first with Fu … ca: Fu la vìnnita intirnazziunali ca detti all'Union ottu pillìculi di Nielsen all'annu. (It was international film sales that provided Union with eight Nielsen films per year.)",
   "body": [
    "To put one element in focus, Sicilian can name it first and follow with **ca**. **Fu la vìnnita intirnazziunali ca detti all'Union ottu pillìculi di Nielsen all'annu** means \"It was international film sales that provided Union with eight Nielsen films per year\". The focus (**la vìnnita intirnazziunali**) comes right after **Fu**.",
    "The imperfect **Èra** works in the same way: **Èra l'ultima partita pi l'All Blacks, ca avìanu già vinciutu lu trofèu du simani annanzi** (It was the final match for the All Blacks, who had already won the trophy two weeks ago). The clause after **ca** then adds information about the focus.",
    "Important points are announced with **È** plus an adjective and **ca**: **È funnamentali ca l'esitu dâ virìfica ri tali privisioni fussi attualmenti scanusciutu** means \"It is essential that the outcome of testing such a prediction be currently unknown\". Conclusions use the same frame with a verb: **Si conchiudìu ca dari nu nomu a l'uggetti c'ajiuta a catigorizzàrili e memurizzàrili**.",
    "A restrictive focus uses **È sulu quannu ... ca**: **È sulu quannu la luci elèttrica veni utilizzata pi lluminari nu nomu di nu marchiu ca veni ricanusciuta comu medium** (It is not until the electric light is used ... that it is recognized as medium). The word **sulu** (\"only\") makes the time the focus."
   ],
   "ex": [
    [
     "Si conchiudìu ca dari nu nomu a l'uggetti c'ajiuta a catigorizzàrili e memurizzàrili.",
     "It was concluded that naming objects helps us categorize and memorize them."
    ],
    [
     "È funnamentali ca l’esitu dâ virìfica ri tali privisioni fussi attualmenti scanusciutu.",
     "It is essential that the outcome of testing such a prediction be currently unknown."
    ],
    [
     "Fu la vìnnita intirnazziunali ca detti all'Union ottu pillìculi di Nielsen all'annu.",
     "It was international film sales that provided Union with eight Nielsen films per year."
    ],
    [
     "Èra l'ultima partita pi l’All Blacks, ca avìanu già vinciutu lu trofèu du simani annanzi.",
     "It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "E’ puru lu studiu di la storia di na para di gruppi ètnici ca putìanu o nun putìanu esistiri oggi.",
     "It is also the study of the history of various ethnic groups that may or may not exist today."
    ],
    [
     "È sulu quannu la luci elèttrica veni utilizzata pi lluminari nu nomu di nu marchiu ca veni ricanusciuta comu medium.",
     "It is not until the electric light is used to spell a brand name that it is recognized as medium."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: It was concluded that naming objects helps us categorize and memorize them.",
     [
      "Si conchiudìu ca dari nu nomu a l'uggetti c'ajiuta a catigorizzàrili e memurizzàrili."
     ]
    ],
    [
     "Say in Sicilian: It is essential that the outcome of testing such a prediction be currently unknown.",
     [
      "È funnamentali ca l’esitu dâ virìfica ri tali privisioni fussi attualmenti scanusciutu."
     ]
    ],
    [
     "Say in Sicilian: It was international film sales that provided Union with eight Nielsen films per year.",
     [
      "Fu la vìnnita intirnazziunali ca detti all'Union ottu pillìculi di Nielsen all'annu."
     ]
    ],
    [
     "Say in Sicilian: It was the final match for the All Blacks, who had already won the trophy two weeks ago.",
     [
      "Èra l'ultima partita pi l’All Blacks, ca avìanu già vinciutu lu trofèu du simani annanzi."
     ]
    ],
    [
     "Say in Sicilian: It is also the study of the history of various ethnic groups that may or may not exist today.",
     [
      "E’ puru lu studiu di la storia di na para di gruppi ètnici ca putìanu o nun putìanu esistiri oggi."
     ]
    ],
    [
     "Say in Sicilian: It is not until the electric light is used to spell a brand name that it is recognized as medium.",
     [
      "È sulu quannu la luci elèttrica veni utilizzata pi lluminari nu nomu di nu marchiu ca veni ricanusciuta comu medium."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Discussing results",
   "lines": [
    [
     "A",
     "Fu la vìnnita intirnazziunali ca detti all'Union ottu pillìculi di Nielsen all'annu.",
     "It was international film sales that provided Union with eight Nielsen films per year."
    ],
    [
     "B",
     "Èra l'ultima partita pi l’All Blacks, ca avìanu già vinciutu lu trofèu du simani annanzi.",
     "It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "A",
     "È funnamentali ca l’esitu dâ virìfica ri tali privisioni fussi attualmenti scanusciutu.",
     "It is essential that the outcome of testing such a prediction be currently unknown."
    ],
    [
     "B",
     "Si conchiudìu ca dari nu nomu a l'uggetti c'ajiuta a catigorizzàrili e memurizzàrili.",
     "It was concluded that naming objects helps us categorize and memorize them."
    ],
    [
     "A",
     "È sulu quannu la luci elèttrica veni utilizzata pi lluminari nu nomu di nu marchiu ca veni ricanusciuta comu medium.",
     "It is not until the electric light is used to spell a brand name that it is recognized as medium."
    ],
    [
     "B",
     "E’ puru lu studiu di la storia di na para di gruppi ètnici ca putìanu o nun putìanu esistiri oggi.",
     "It is also the study of the history of various ethnic groups that may or may not exist today."
    ]
   ],
   "qs": [
    {
     "q": "What provided Union with eight Nielsen films per year?",
     "a": [
      "International film sales",
      "Film sales"
     ]
    },
    {
     "q": "What had the All Blacks already won?",
     "a": [
      "The trophy",
      "The trophy two weeks ago"
     ]
    }
   ]
  },
  "text": {
   "title": "Putting things in focus",
   "kind": "Article",
   "paras": [
    [
     "Fu la vìnnita intirnazziunali ca detti all'Union ottu pillìculi di Nielsen all'annu. Èra l'ultima partita pi l’All Blacks, ca avìanu già vinciutu lu trofèu du simani annanzi.",
     "It was international film sales that provided Union with eight Nielsen films per year. It was the final match for the All Blacks, who had already won the trophy two weeks ago."
    ],
    [
     "Si conchiudìu ca dari nu nomu a l'uggetti c'ajiuta a catigorizzàrili e memurizzàrili. È funnamentali ca l’esitu dâ virìfica ri tali privisioni fussi attualmenti scanusciutu.",
     "It was concluded that naming objects helps us categorize and memorize them. It is essential that the outcome of testing such a prediction be currently unknown."
    ],
    [
     "E’ puru lu studiu di la storia di na para di gruppi ètnici ca putìanu o nun putìanu esistiri oggi. È sulu quannu la luci elèttrica veni utilizzata pi lluminari nu nomu di nu marchiu ca veni ricanusciuta comu medium.",
     "It is also the study of the history of various ethnic groups that may or may not exist today. It is not until the electric light is used to spell a brand name that it is recognized as medium."
    ]
   ],
   "qs": [
    {
     "q": "What does naming objects help us do?",
     "a": [
      "Categorize and memorize them",
      "Categorize and memorize"
     ]
    },
    {
     "q": "What must be unknown, according to the text?",
     "a": [
      "The outcome of testing the prediction",
      "The outcome of the test"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 5-6 sentences using clefts: one with Fu … ca, one with Èra … ca, one with È funnamentali ca, and one with È sulu quannu. Aim for 80-150 words in a fuller answer.",
   "sub": "A good answer puts a different element in focus in each sentence and keeps ca after it.",
   "use": [
    "funnamentali",
    "virìfica"
   ],
   "model": [
    "Si conchiudìu ca dari nu nomu a l'uggetti c'ajiuta a catigorizzàrili e memurizzàrili. Fu la vìnnita intirnazziunali ca detti all'Union ottu pillìculi di Nielsen all'annu. È funnamentali ca l’esitu dâ virìfica ri tali privisioni fussi attualmenti scanusciutu. È sulu quannu la luci elèttrica veni utilizzata pi lluminari nu nomu di nu marchiu ca veni ricanusciuta comu medium. Èra l'ultima partita pi l’All Blacks, ca avìanu già vinciutu lu trofèu du simani annanzi.",
    "The model uses a conclusion, two clefts with fu and èra, an essential point and a restrictive focus."
   ]
  }
 }
]);
