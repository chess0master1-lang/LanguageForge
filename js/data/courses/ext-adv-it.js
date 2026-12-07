import { advBlock } from './_adv.js';

// Italian B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IT = advBlock('it', 30, [
 {
  "level": "B1",
  "title": "Reporting a message",
  "goal": "Report a statement or an instruction while keeping its source and intended action clear.",
  "can": [
   "I can distinguish reports with dice che and ha detto di.",
   "I can report a refusal with hanno detto che non erano interessati.",
   "I can identify the recipient in mi ha detto di affrontare la verità."
  ],
  "words": [
   [
    "dice che",
    "says that",
    "phrase"
   ],
   [
    "resterà per cena",
    "will stay for dinner",
    "phrase"
   ],
   [
    "ha detto di",
    "said to; said that with an infinitive",
    "phrase"
   ],
   [
    "assetata",
    "thirsty, feminine singular",
    "adj"
   ],
   [
    "hanno detto che",
    "they said that",
    "phrase"
   ],
   [
    "interessati",
    "interested, masculine plural",
    "adj"
   ],
   [
    "affrontare",
    "to face",
    "v"
   ],
   [
    "verità",
    "truth",
    "n"
   ],
   [
    "messaggi",
    "messages",
    "n"
   ],
   [
    "risponde",
    "answers",
    "v"
   ]
  ],
  "grammar": {
   "title": "Statements and instructions in reports",
   "summary": "Dice che resterà per cena means “He says he will stay for dinner” and keeps the source separate from the message.",
   "body": [
    "A report names a source before giving the message. In **Dice che resterà per cena.**, **dice che** introduces what someone says. The future **resterà** belongs to the reported plan; the speaker is passing on that plan rather than making it personally.",
    "A negative statement can stay inside the report: **Hanno detto che non erano interessati.** The people reported as speaking are also the people described as uninterested. Notice that **non** belongs to their message, not to the act of saying it.",
    "An infinitive report can describe the speaker of the original message. In **Ha detto di non essere assetata.**, **di non essere assetata** reports her own lack of thirst. The example places **non** before **essere**; it does not mean that she refused to speak.",
    "The same short linking word also appears in a reported instruction. **Tom mi ha detto di affrontare la verità.** identifies Tom as the source and **mi** as the recipient: I am the person told to face the truth. Compare the action assigned to me here with the description of herself in **Ha detto di non essere assetata.**"
   ],
   "ex": [
    [
     "Dice che resterà per cena.",
     "He says he'll stay for dinner."
    ],
    [
     "Hanno detto che non erano interessati.",
     "They said that they weren't interested."
    ],
    [
     "Ha detto di non essere assetata.",
     "She said that she isn't thirsty."
    ],
    [
     "Tom mi ha detto di affrontare la verità.",
     "Tom told me to face the truth."
    ],
    [
     "Mary dice che ha visto Tom quando era a Boston.",
     "Mary says she saw Tom when she was in Boston."
    ]
   ],
   "drills": [
    [
     "Report that he says he will stay for dinner.",
     [
      "Dice che resterà per cena."
     ]
    ],
    [
     "Report that they said they were not interested.",
     [
      "Hanno detto che non erano interessati."
     ]
    ],
    [
     "Report that she said she was not thirsty, using an infinitive report.",
     [
      "Ha detto di non essere assetata."
     ]
    ],
    [
     "Say that Tom told you to face the truth, starting with Tom.",
     [
      "Tom mi ha detto di affrontare la verità."
     ]
    ],
    [
     "Report that Mary says she saw Tom when she was in Boston.",
     [
      "Mary dice che ha visto Tom quando era a Boston."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Passing on the replies",
   "lines": [
    [
     "A",
     "Tom mi ha detto di affrontare la verità.",
     "Tom told me to face the truth."
    ],
    [
     "B",
     "Hanno detto che non erano interessati.",
     "They said that they weren't interested."
    ],
    [
     "A",
     "Perché non risponde ai miei messaggi? Tom resterà per cena?",
     "Why is he not answering my messages? Will Tom stay for dinner?"
    ],
    [
     "B",
     "Dice che resterà per cena.",
     "He says he'll stay for dinner."
    ],
    [
     "A",
     "E Mary?",
     "And Mary?"
    ],
    [
     "B",
     "Ha detto di non essere assetata.",
     "She said that she isn't thirsty."
    ]
   ],
   "qs": [
    {
     "q": "What instruction did Tom give A?",
     "a": [
      "To face the truth."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words passing on messages after a conversation. Identify who spoke, distinguish a plan from a refusal, and include an instruction given to you. Use only the supplied Italian material; you may combine its sentences and repeat a source when clarity requires it.",
   "sub": "A clear source for each message, a negative report, and an instruction with an identifiable recipient.",
   "use": [
    "dice che",
    "interessati",
    "affrontare"
   ],
   "model": [
    "Ciao Anna, ecco i messaggi di oggi. Mary dice che ha visto Tom quando era a Boston. Dice anche che stasera resterà per cena e che porterà un dolce. Ho parlato del viaggio con Luca e Paolo, ma hanno detto che non erano interessati. Tom mi ha detto di affrontare la verità: senza di loro il viaggio costa troppo. Ha ragione, quindi per ora restiamo a casa e ne parliamo a cena. Infine, mi ha detto di chiamare l'albergo entro domani.",
    "The model names the source of each message and separates a plan (dice che resterà), a refusal (hanno detto che non erano interessati) and instructions addressed to the narrator (mi ha detto di + infinitive)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Inference and possibility",
  "goal": "Distinguish a confident inference from a possibility or a probable hypothetical outcome.",
  "can": [
   "I can interpret deve averla vista as an inference about an earlier event.",
   "I can qualify a possibility with forse.",
   "I can distinguish dovete essere stanchi from probabilmente perderei."
  ],
  "words": [
   [
    "forse",
    "maybe",
    "adv"
   ],
   [
    "probabilmente",
    "probably",
    "adv"
   ],
   [
    "deve averla vista",
    "must have seen her",
    "phrase"
   ],
   [
    "dovete essere stanchi",
    "you must be tired",
    "phrase"
   ],
   [
    "orgogliosa",
    "proud, feminine singular",
    "adj"
   ],
   [
    "perderei",
    "I would lose",
    "v"
   ],
   [
    "riesce a vincere",
    "manages to win",
    "phrase"
   ],
   [
    "può aiutare",
    "can help",
    "phrase"
   ],
   [
    "porterò",
    "I will bring",
    "v"
   ],
   [
    "essere orgogliosa",
    "to be proud, referring to a woman",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Degrees of inference",
   "summary": "Deve averla vista means “He must have seen her” and presents an inference about an earlier sighting.",
   "body": [
    "In **Dovete essere stanchi.**, **dovete essere** presents tiredness as a conclusion about the listeners. It is not an instruction to become tired. The state described makes the inferential reading natural; compare **Lei deve essere orgogliosa.** for another inferred state.",
    "An inference can concern an earlier event. In **Deve averla vista.**, **averla vista** places the sighting before the conclusion being drawn now. The speaker presents strong confidence, but the wording itself does not tell us what evidence the speaker has.",
    "**Forse** leaves a possibility open. Compare **Forse Tom può aiutare.** with **Forse Tom riesce a vincere.** Neither sentence guarantees the outcome. In **Forse porterò Tom.**, the same word qualifies the speaker’s future plan.",
    "Probability and hypothetical outcomes can be combined: **Probabilmente perderei.** means “I would probably lose.” Keep both parts of that meaning: **probabilmente** marks likelihood, while **perderei** presents the outcome as hypothetical. By contrast, **Verrà certamente punito.** explicitly presents its prediction with certainty."
   ],
   "ex": [
    [
     "Deve averla vista.",
     "He must have seen her."
    ],
    [
     "Dovete essere stanchi.",
     "You must be tired."
    ],
    [
     "Lei deve essere orgogliosa.",
     "You must be proud."
    ],
    [
     "Forse Tom può aiutare.",
     "Maybe Tom can help."
    ],
    [
     "Forse Tom riesce a vincere.",
     "Maybe Tom can win."
    ],
    [
     "Probabilmente perderei.",
     "I'd probably lose."
    ]
   ],
   "drills": [
    [
     "Express the inference “He must have seen her,” using deve.",
     [
      "Deve averla vista."
     ]
    ],
    [
     "Tell several listeners “You must be tired” as an inference.",
     [
      "Dovete essere stanchi."
     ]
    ],
    [
     "Say “You must be proud” to a woman addressed with Lei.",
     [
      "Lei deve essere orgogliosa."
     ]
    ],
    [
     "Suggest the possibility “Maybe Tom can help.”",
     [
      "Forse Tom può aiutare."
     ]
    ],
    [
     "Suggest “Maybe Tom can win,” using riesce.",
     [
      "Forse Tom riesce a vincere."
     ]
    ],
    [
     "Say “I would probably lose.”",
     [
      "Probabilmente perderei."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Before the competition",
   "lines": [
    [
     "A",
     "Dovete essere stanchi.",
     "You must be tired."
    ],
    [
     "B",
     "Probabilmente perderei.",
     "I'd probably lose."
    ],
    [
     "A",
     "Forse Tom può aiutare.",
     "Maybe Tom can help."
    ],
    [
     "B",
     "Forse porterò Tom.",
     "Maybe I'll bring Tom."
    ],
    [
     "A",
     "Forse Tom riesce a vincere.",
     "Maybe Tom can win."
    ],
    [
     "B",
     "Lei deve essere orgogliosa.",
     "She must be proud."
    ]
   ],
   "qs": [
    {
     "q": "Does either speaker guarantee that Tom will win?",
     "a": [
      "No, winning is presented as a possibility."
     ]
    }
   ]
  },
  "text": {
   "title": "What the speaker commits to",
   "kind": "Article",
   "paras": [
    [
     "Tom è molto testardo, vero? Forse Tom riesce a vincere.",
     "Tom is very stubborn, isn’t he? Maybe Tom can win."
    ],
    [
     "Forse Tom può aiutare. Forse porterò Tom.",
     "Maybe Tom can help. Maybe I will bring Tom."
    ],
    [
     "Probabilmente perderei. Dovete essere stanchi.",
     "I would probably lose. You must be tired."
    ]
   ],
   "qs": [
    {
     "q": "Which statement combines likelihood with a hypothetical outcome?",
     "a": [
      "I would probably lose."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words about preparations for a competition. Separate what you infer about the participants from what you merely consider possible. Include a probable hypothetical outcome and a tentative plan. Use the supplied sentences as a base and expand only with supplied vocabulary.",
   "sub": "At least one inferred state, two possibilities with forse, and an outcome qualified by probabilmente.",
   "use": [
    "forse",
    "probabilmente",
    "porterò"
   ],
   "model": [
    "Ciao ragazzi, domani c'è la gara! Dovete essere stanchi: ieri avete corso per tre ore. Anche Tom deve essere un po' nervoso, perché stamattina non ha detto una parola. Però è in ottima forma, e forse riesce a vincere. Io non partecipo: contro di lui probabilmente perderei. Preferisco dare una mano. Forse porterò Tom in macchina, così può riposare durante il viaggio. Forse Mary può aiutare con l'acqua e i panini. Se non piove, partiamo alle sette; se piove, forse prendiamo il treno.",
    "The model distinguishes inferred states with a reason (dovete essere stanchi, deve essere nervoso), open possibilities with forse and a probable hypothetical result (probabilmente perderei)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Qualifying a judgment",
  "goal": "Calibrate a judgment by marking personal perception, apparent evidence, and limited scope.",
  "can": [
   "I can frame a judgment with mi sembra logico.",
   "I can qualify an assertion with apparentemente or in un certo senso.",
   "I can attribute a position to alcuni economisti without claiming universal agreement."
  ],
  "words": [
   [
    "mi sembra logico",
    "it seems logical to me",
    "phrase"
   ],
   [
    "apparentemente",
    "apparently",
    "adv"
   ],
   [
    "in un certo senso",
    "in a sense",
    "phrase"
   ],
   [
    "genio",
    "genius",
    "n"
   ],
   [
    "occupato",
    "busy",
    "adj"
   ],
   [
    "economisti",
    "economists",
    "n"
   ],
   [
    "alcuni economisti",
    "some economists",
    "phrase"
   ],
   [
    "la pensano così",
    "think that way",
    "phrase"
   ],
   [
    "riconoscere",
    "to recognize",
    "v"
   ],
   [
    "errori",
    "mistakes",
    "n"
   ]
  ],
  "grammar": {
   "title": "Source, scope, and commitment",
   "summary": "Lui è un genio in un certo senso means “He is a genius in a sense” and limits the scope of the praise.",
   "body": [
    "A personal judgment can be explicitly located in the speaker’s perception. In **Mi sembra logico.**, **mi sembra** presents logicality as the speaker’s assessment. **Mi sembra buona.** similarly evaluates something without presenting the evaluation as an unqualified fact.",
    "**Apparentemente, Tom è un uomo occupato.** marks the claim as apparent rather than unqualified. The sentence does not identify an observer or a source, so do not translate **apparentemente** as a claim that a particular witness confirmed it.",
    "Qualifying the scope of a claim is different from expressing doubt about every part of it. In **Lui è un genio in un certo senso.**, **in un certo senso** restricts the sense in which the label applies. A reader should not expand this into a claim of genius in every respect.",
    "Attribution limits whose position is being reported. **Alcuni economisti la pensano così.** attributes the view to some economists; it does not claim that all economists agree. **Alcuni** therefore matters even when the surrounding discussion makes the view itself obvious.",
    "Revision can also be framed as a tentative assessment: **Sembra che mi sia sbagliato su di lei.** presents the speaker’s reassessment through **sembra**. Compare the direct acknowledgment of ability in **A differenza vostra, io sono in grado di riconoscere i miei errori.** The latter is confrontational, so its wording is not a neutral substitute for the tentative reassessment."
   ],
   "ex": [
    [
     "Mi sembra logico.",
     "It seems logical to me."
    ],
    [
     "Apparentemente, Tom è un uomo occupato.",
     "Apparently, Tom is a busy man."
    ],
    [
     "Lui è un genio in un certo senso.",
     "He is a genius in a sense."
    ],
    [
     "Alcuni economisti la pensano così.",
     "Some economists think so."
    ],
    [
     "Sembra che mi sia sbagliato su di lei.",
     "It seems I was wrong about you."
    ],
    [
     "A differenza vostra, io sono in grado di riconoscere i miei errori.",
     "In contrast with you, I am able to recognize my mistakes."
    ]
   ],
   "drills": [
    [
     "Give the personal assessment “It seems logical to me.”",
     [
      "Mi sembra logico."
     ]
    ],
    [
     "Say “Apparently, Tom is a busy man.”",
     [
      "Apparentemente, Tom è un uomo occupato."
     ]
    ],
    [
     "Qualify “He is a genius” with “in a sense,” retaining Lui.",
     [
      "Lui è un genio in un certo senso."
     ]
    ],
    [
     "Attribute the view “Some economists think so.”",
     [
      "Alcuni economisti la pensano così."
     ]
    ],
    [
     "Tentatively acknowledge “It seems I was wrong about you,” using the supplied sentence ending in lei.",
     [
      "Sembra che mi sia sbagliato su di lei."
     ]
    ],
    [
     "Say “Unlike you, I am able to recognize my mistakes,” using the supplied sentence with vostra.",
     [
      "A differenza vostra, io sono in grado di riconoscere i miei errori."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reconsidering a reputation",
   "lines": [
    [
     "A",
     "Lui è un genio in un certo senso.",
     "He is a genius in a sense."
    ],
    [
     "B",
     "Alcuni economisti la pensano così.",
     "Some economists think so."
    ],
    [
     "A",
     "Apparentemente, Tom è un uomo occupato.",
     "Apparently, Tom is a busy man."
    ],
    [
     "B",
     "Mi sembra logico.",
     "It seems logical to me."
    ],
    [
     "A",
     "Sembra che mi sia sbagliato su di lei.",
     "It seems I was wrong about her."
    ],
    [
     "B",
     "Non esageriamo.",
     "Let's not exaggerate."
    ]
   ],
   "qs": [
    {
     "q": "What limits the claim that he is a genius?",
     "a": [
      "The phrase “in a sense.”"
     ]
    }
   ]
  },
  "text": {
   "title": "An assessment revised",
   "kind": "Opinion",
   "paras": [
    [
     "Lui è un genio in un certo senso. Alcuni economisti la pensano così.",
     "He is a genius in a sense. Some economists think so."
    ],
    [
     "Apparentemente, Tom è un uomo occupato. Mi sembra logico.",
     "Apparently, Tom is a busy man. It seems logical to me."
    ],
    [
     "Sembra che mi sia sbagliato su di lei. Non esageriamo.",
     "It seems I was wrong about her. Let’s not exaggerate."
    ]
   ],
   "qs": [
    {
     "q": "Does the text attribute its assessment to all economists?",
     "a": [
      "No, only to some economists."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words reassessing someone’s reputation. Distinguish a personal impression, an apparent fact, a restricted evaluation, and a view held by only some people. End with a cautious reassessment. Use the supplied sentences as a base.",
   "sub": "Clear differences between personal assessment, apparent evidence, limited scope, and attribution.",
   "use": [
    "apparentemente",
    "in un certo senso",
    "economisti"
   ],
   "model": [
    "Per anni ho pensato che la professoressa Neri fosse una persona fredda. Molti dicono che è un genio, e in un certo senso è vero: pochi conoscono la storia dei prezzi quanto lei. Alcuni economisti la pensano così; altri, invece, trovano vecchie le sue idee. Apparentemente è sempre occupata, perché la porta del suo ufficio è quasi sempre chiusa. Mi sembrava logico, quindi, pensare che non amasse parlare con gli studenti. La settimana scorsa, però, mi ha dedicato un'ora intera e ha risposto con pazienza a tutte le mie domande. Certo, un solo incontro non basta per conoscere una persona, e forse era semplicemente una buona giornata. Tuttavia, sembra che mi sia sbagliato su di lei, almeno in parte.",
    "The model limits its evaluation (in un certo senso), attributes a view to some people only (alcuni economisti), marks apparent evidence (apparentemente) and a personal impression (mi sembrava logico), and ends with a cautious reassessment (sembra che mi sia sbagliato, almeno in parte)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Keeping a paragraph connected",
  "goal": "Track reference and controlled repetition across explanatory prose without inventing missing information.",
  "can": [
   "I can connect questo tipo with a previously established category.",
   "I can distinguish alcune reti from the broader category una rete.",
   "I can follow repeated terms and reference words such as questo and così across sentences."
  ],
  "words": [
   [
    "rete",
    "network",
    "n"
   ],
   [
    "questo tipo",
    "this type",
    "phrase"
   ],
   [
    "alcune reti",
    "some networks",
    "phrase"
   ],
   [
    "ulteriori",
    "additional",
    "adj"
   ],
   [
    "verifica",
    "verification",
    "n"
   ],
   [
    "termine generico",
    "umbrella term",
    "phrase"
   ],
   [
    "varietà",
    "variety",
    "n"
   ],
   [
    "cucine regionali",
    "regional cuisines",
    "phrase"
   ],
   [
    "neofiti",
    "beginners",
    "n"
   ],
   [
    "modelli di simulazione",
    "simulation models",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reference chains and controlled repetition",
   "summary": "Alcuni economisti la pensano così means “Some economists think so”; così relies on a view established in context.",
   "body": [
    "A compact reference can depend on the surrounding discussion. In **Alcuni economisti la pensano così.**, **così** points to a way of thinking that must be recoverable from context. The sentence alone identifies the holders of the view but does not state the view’s content.",
    "Category reference keeps a longer explanation connected. In **Di solito per entrare in una rete di questo tipo è sufficiente compilare un modulo online, anche se alcune reti offrono o richiedono ulteriori processi di verifica.**, **questo tipo** presupposes an established kind of network. **Alcune reti** then narrows attention to a subset; do not read its extra requirements as applying to every network.",
    "Repetition can clarify a definition rather than merely sound repetitive. In **Data la presenza di 17.000 isole tra cui scegliere, il termine cucina indonesiana è un termine generico che copre un’ampia varietà di cucine regionali che si incontrano nel Paese.**, the repeated **termine** keeps the definition anchored to a label. The later **cucine regionali** explains the range covered by that label.",
    "A whole preceding idea can be picked up compactly. **Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali.** begins with **questo**, but the isolated sentence does not identify its referent. A connected paragraph must establish what provides the information before relying on that reference.",
    "A noun repeated with a demonstrative can make the topic explicit. **Questo libro è scritto in un inglese molto semplice ed è quindi ottimo per i neofiti.** names the book and then continues evaluating the same book without naming it again. Track that continuity when moving from its language to its intended readers."
   ],
   "ex": [
    [
     "Alcuni economisti la pensano così.",
     "Some economists think so."
    ],
    [
     "Di solito per entrare in una rete di questo tipo è sufficiente compilare un modulo online, anche se alcune reti offrono o richiedono ulteriori processi di verifica.",
     "Joining such a network usually just requires filling out an online form; although some networks offer or require additional verification."
    ],
    [
     "Data la presenza di 17.000 isole tra cui scegliere, il termine cucina indonesiana è un termine generico che copre un'ampia varietà di cucine regionali che si incontrano nel Paese.",
     "With 17,000 islands to choose from, Indonesian food is an umbrella term covering a vast variety of regional cuisines found across the nation."
    ],
    [
     "Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali.",
     "This provides us with a lot of information and material to build simulation models which help us to understand processes in our mind."
    ],
    [
     "Questo libro è scritto in un inglese molto semplice ed è quindi ottimo per i neofiti.",
     "This book is written in a rather simple English and is thus suitable for beginners."
    ]
   ],
   "drills": [
    [
     "Supply the sentence attributing the previously mentioned view to some economists.",
     [
      "Alcuni economisti la pensano così."
     ]
    ],
    [
     "Reproduce the network explanation beginning Di solito: an online form is usually sufficient, but some networks offer or require additional verification processes.",
     [
      "Di solito per entrare in una rete di questo tipo è sufficiente compilare un modulo online, anche se alcune reti offrono o richiedono ulteriori processi di verifica."
     ]
    ],
    [
     "Reproduce the definition beginning Data la presenza di 17.000 isole: Indonesian cuisine is an umbrella term for regional cuisines found in the country.",
     [
      "Data la presenza di 17.000 isole tra cui scegliere, il termine cucina indonesiana è un termine generico che copre un'ampia varietà di cucine regionali che si incontrano nel Paese."
     ]
    ],
    [
     "Reproduce the sentence beginning Questo ci offre: information and material allow simulation models that help us understand our mental processes.",
     [
      "Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali."
     ]
    ],
    [
     "Explain that this book is written in very simple English and is therefore excellent for beginners.",
     [
      "Questo libro è scritto in un inglese molto semplice ed è quindi ottimo per i neofiti."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Editing an explanation for beginners",
   "lines": [
    [
     "A",
     "Questo libro è scritto in un inglese molto semplice ed è quindi ottimo per i neofiti.",
     "This book is written in a rather simple English and is thus suitable for beginners."
    ],
    [
     "B",
     "Il termine cucina indonesiana è un termine generico?",
     "Is the term Indonesian cuisine an umbrella term?"
    ],
    [
     "A",
     "Il termine cucina indonesiana è un termine generico che copre un'ampia varietà di cucine regionali.",
     "The term Indonesian cuisine is an umbrella term covering a wide variety of regional cuisines."
    ],
    [
     "B",
     "E le reti?",
     "And the networks?"
    ],
    [
     "A",
     "Di solito per entrare in una rete di questo tipo è sufficiente compilare un modulo online, anche se alcune reti offrono o richiedono ulteriori processi di verifica.",
     "Joining such a network usually just requires filling out an online form; although some networks offer or require additional verification."
    ],
    [
     "B",
     "Mi sembra logico.",
     "It seems logical to me."
    ]
   ],
   "qs": [
    {
     "q": "Do all networks necessarily require the additional verification processes?",
     "a": [
      "No, the explanation says some networks offer or require them."
     ]
    }
   ]
  },
  "text": {
   "title": "A guide to networks",
   "kind": "Article",
   "paras": [
    [
     "Questo libro è scritto in un inglese molto semplice ed è quindi ottimo per i neofiti. Couchsurfing è stato fondato nel gennaio 2004, in seguito all'episodio in cui il programmatore Casey Fenton aveva trovato un volo economico per l'Islanda, ma non aveva trovato un alloggio.",
     "This book is written in very simple English and is therefore excellent for beginners. Couchsurfing was founded in January 2004 following an episode in which programmer Casey Fenton had found a cheap flight to Iceland but had not found accommodation."
    ],
    [
     "Couchsurfing è una rete. Di solito per entrare in una rete di questo tipo è sufficiente compilare un modulo online, anche se alcune reti offrono o richiedono ulteriori processi di verifica.",
     "Couchsurfing is a network. Usually, joining a network of this type only requires filling in an online form, although some networks offer or require additional verification processes."
    ],
    [
     "Un modulo online è sufficiente per alcune reti. Alcune reti richiedono ulteriori processi di verifica.",
     "An online form is sufficient for some networks. Some networks require additional verification processes."
    ]
   ],
   "qs": [
    {
     "q": "Which phrase narrows the discussion from a network category to only part of that category?",
     "a": [
      "Some networks."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Reading a quantified news report",
  "goal": "Preserve attribution, approximation, and reference points when interpreting journalistic quantities.",
  "can": [
   "I can retain the limits expressed by circa and quasi in a news summary.",
   "I can interpret due terzi, un quarto, and un quinto without treating approximate figures as an exact partition.",
   "I can keep the time and location attached to a reported distance."
  ],
  "words": [
   [
    "circa",
    "about; approximately",
    "adv"
   ],
   [
    "quasi",
    "almost",
    "adv"
   ],
   [
    "due terzi",
    "two thirds",
    "phrase"
   ],
   [
    "un quarto",
    "a quarter",
    "phrase"
   ],
   [
    "un quinto",
    "a fifth",
    "phrase"
   ],
   [
    "settore dei servizi",
    "service sector",
    "phrase"
   ],
   [
    "industria",
    "industry",
    "n"
   ],
   [
    "agricoltura",
    "agriculture",
    "n"
   ],
   [
    "titolari",
    "holders",
    "n"
   ],
   [
    "diritti d'autore",
    "copyright",
    "n"
   ],
   [
    "distante",
    "distant",
    "adj"
   ],
   [
    "provincia",
    "province",
    "n"
   ]
  ],
  "grammar": {
   "title": "Numbers, reference points, and journalistic precision",
   "summary": "Roosevelt ha parlato per quasi un’ora means “Roosevelt spoke for almost an hour”; quasi does not assert a full hour.",
   "body": [
    "Approximation is part of the claim, not disposable decoration. **Circa 200 persone hanno manifestato a Londra davanti agli uffici di alcuni importanti titolari di diritti d’autore.** gives an approximate count through **circa**. The same sentence limits which rights holders are involved through **alcuni**; neither qualification should disappear in a careful summary.",
    "**Roosevelt ha parlato per quasi un’ora.** approaches a duration from below: **quasi** means “almost.” Compare the approximate count introduced by **circa** in the demonstration report. Replacing one with the other would change what the report says about its number.",
    "Proportions need their population. **Due terzi dei lavoratori venezuelani sono impiegati nel settore dei servizi, circa un quarto nell’industria e un quinto nell’agricoltura.** concerns Venezuelan workers, not the whole population. Its fractions do not form a reliable exact partition, so preserve the reported figures and approximation rather than silently turning them into an exact total.",
    "Time and place constrain a measured distance. **La notte del 9 agosto, l’occhio del tifone Morakot era distante circa settanta chilometri dalla provincia cinese di Fujian.** anchors the distance to a particular night and to the province. It does not give a later position or a distance from an unnamed city.",
    "Ranges also depend on their conditions. **Nel corso di un anno una persona infetta può arrivare a contagiare da 10 a 15 contatti stretti.** combines a one-year interval, a numerical range, and **può arrivare a**. Read this as the supplied report’s bounded possibility, not as a universal medical rule or a guaranteed count."
   ],
   "ex": [
    [
     "Circa 200 persone hanno manifestato a Londra davanti agli uffici di alcuni importanti titolari di diritti d'autore.",
     "In London, about 200 people protested outside some major copyright holders' offices."
    ],
    [
     "Roosevelt ha parlato per quasi un'ora.",
     "Roosevelt spoke for almost an hour."
    ],
    [
     "Due terzi dei lavoratori venezuelani sono impiegati nel settore dei servizi, circa un quarto nell'industria e un quinto nell'agricoltura.",
     "Two thirds of Venezuelans who work do so in the service sector, nearly a quarter work in industry and a fifth work in agriculture."
    ],
    [
     "La notte del 9 agosto, l'occhio del tifone Morakot era distante circa settanta chilometri dalla provincia cinese di Fujian.",
     "As of the night of August 9, the eye of Morakot was about seventy kilometres away from the Chinese province of Fujian."
    ],
    [
     "Nel corso di un anno una persona infetta può arrivare a contagiare da 10 a 15 contatti stretti.",
     "In one year's time, an infected person may infect 10 to 15 close contacts."
    ]
   ],
   "drills": [
    [
     "Reproduce the report of approximately 200 people demonstrating in London outside the offices of some major copyright holders.",
     [
      "Circa 200 persone hanno manifestato a Londra davanti agli uffici di alcuni importanti titolari di diritti d'autore."
     ]
    ],
    [
     "Report that Roosevelt spoke for almost an hour.",
     [
      "Roosevelt ha parlato per quasi un'ora."
     ]
    ],
    [
     "Reproduce the supplied workforce report: two thirds in services, about a quarter in industry, and a fifth in agriculture.",
     [
      "Due terzi dei lavoratori venezuelani sono impiegati nel settore dei servizi, circa un quarto nell'industria e un quinto nell'agricoltura."
     ]
    ],
    [
     "Reproduce the dated report locating the eye of Typhoon Morakot about seventy kilometres from the Chinese province of Fujian on the night of 9 August.",
     [
      "La notte del 9 agosto, l'occhio del tifone Morakot era distante circa settanta chilometri dalla provincia cinese di Fujian."
     ]
    ],
    [
     "Reproduce the one-year report about an infected person potentially infecting ten to fifteen close contacts.",
     [
      "Nel corso di un anno una persona infetta può arrivare a contagiare da 10 a 15 contatti stretti."
     ]
    ]
   ],
   "mistake": [
    "Roosevelt ha parlato per circa un'ora.",
    "Roosevelt ha parlato per quasi un'ora.",
    "The source says almost an hour (quasi: just under); circa (about) would let the duration be more than an hour, so the summary changes the claim."
   ]
  },
  "dialogue": {
   "title": "Checking the wording before publication",
   "lines": [
    [
     "A",
     "Guardo il telegiornale ogni sera.",
     "I watch the news every evening."
    ],
    [
     "B",
     "Circa 200 persone hanno manifestato a Londra?",
     "Did about 200 people demonstrate in London?"
    ],
    [
     "A",
     "Circa 200 persone hanno manifestato a Londra davanti agli uffici di alcuni importanti titolari di diritti d'autore.",
     "In London, about 200 people protested outside some major copyright holders' offices."
    ],
    [
     "B",
     "Roosevelt ha parlato per un'ora?",
     "Did Roosevelt speak for an hour?"
    ],
    [
     "A",
     "Roosevelt ha parlato per quasi un'ora.",
     "Roosevelt spoke for almost an hour."
    ],
    [
     "B",
     "Correggimi se sbaglio.",
     "Correct me if I am wrong."
    ]
   ],
   "qs": [
    {
     "q": "What qualification corrects the question about the speech’s duration?",
     "a": [
      "Almost an hour, rather than a full hour."
     ]
    }
   ]
  },
  "text": {
   "title": "Three separate report extracts",
   "kind": "Article",
   "paras": [
    [
     "Circa 200 persone hanno manifestato a Londra davanti agli uffici di alcuni importanti titolari di diritti d'autore. Le persone erano davanti agli uffici.",
     "About 200 people demonstrated in London outside the offices of some major copyright holders. The people were outside the offices."
    ],
    [
     "La notte del 9 agosto, l'occhio del tifone Morakot era distante circa settanta chilometri dalla provincia cinese di Fujian. La provincia è in Cina.",
     "On the night of 9 August, the eye of Typhoon Morakot was about seventy kilometres from the Chinese province of Fujian. The province is in China."
    ],
    [
     "Due terzi dei lavoratori venezuelani sono impiegati nel settore dei servizi, circa un quarto nell'industria e un quinto nell'agricoltura. Il settore dei servizi è fondamentale.",
     "Two thirds of Venezuelan workers are employed in the service sector, about a quarter in industry, and a fifth in agriculture. The service sector is fundamental."
    ]
   ],
   "qs": [
    {
     "q": "Which population is the denominator in the employment figures?",
     "a": [
      "Venezuelan workers."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Unpacking scientific prose",
  "goal": "Explain technical relationships clearly while preserving the roles of named entities, models, and mechanisms.",
  "can": [
   "I can identify the entity named by chiamata fotone.",
   "I can unpack the purpose of modelli di simulazione without equating a model with the process it represents.",
   "I can preserve the relationship expressed by in termini di when summarising a technical claim."
  ],
  "words": [
   [
    "particella",
    "particle",
    "n"
   ],
   [
    "fotone",
    "photon",
    "n"
   ],
   [
    "emettono",
    "they emit",
    "v"
   ],
   [
    "processi mentali",
    "mental processes",
    "phrase"
   ],
   [
    "informazioni",
    "information",
    "n"
   ],
   [
    "materiale",
    "material",
    "n"
   ],
   [
    "elementi caratteristici",
    "distinctive characteristics",
    "phrase"
   ],
   [
    "dimensioni supplementari",
    "additional dimensions",
    "phrase"
   ],
   [
    "in termini di",
    "in terms of",
    "phrase"
   ],
   [
    "teoria",
    "theory",
    "n"
   ],
   [
    "gratificazioni",
    "gratifications",
    "n"
   ],
   [
    "gravità",
    "gravity",
    "n"
   ]
  ],
  "grammar": {
   "title": "Entities, models, and explanatory relationships",
   "summary": "Per farlo, emettono una piccolissima particella di luce, chiamata \"fotone\" names an emitted particle as a photon.",
   "body": [
    "A technical name should stay attached to the entity it names. In **Per farlo, emettono una piccolissima particella di luce, chiamata \"fotone\".**, **chiamata \"fotone\"** names the particle, not the act of emitting it. The introductory **per farlo** refers to an action explained elsewhere; the sentence alone does not establish that action or identify who emits the particle.",
    "A dense explanation can contain a chain of resources, methods, and aims. **Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali.** links information and material to building models, then links those models to understanding mental processes. A faithful explanation keeps the models distinct from the processes being understood.",
    "Keep a theoretical frame distinct from a physical cause. In **Gli elementi caratteristici di Internet portano a dimensioni supplementari in termini di teoria degli usi e delle gratificazioni.**, **in termini di** locates the claim in a theoretical framework. The sentence does not describe extra physical dimensions of the Internet.",
    "Technical vocabulary can also appear inside practical advice. **Se potete utilizzare la gravità per il vostro vantaggio, fatelo.** names gravity as something to use advantageously but does not specify a mechanism. When explaining this to another audience, preserve that limit instead of inventing an experiment.",
    "A process explanation can connect a constraint with a necessary route. **Questi mezzi non sono molto agili, quindi il cammino deve subire una lunga deviazione attorno ai monti Transantartici per raggiungere il plateau.** links limited agility, a detour, and its destination. A summary should retain those distinct roles instead of making the mountains the destination."
   ],
   "ex": [
    [
     "Per farlo, emettono una piccolissima particella di luce, chiamata \"fotone\".",
     "They do this by emitting a tiny particle of light called a \"photon\"."
    ],
    [
     "Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali.",
     "This provides us with a lot of information and material to build simulation models which help us to understand processes in our mind."
    ],
    [
     "Gli elementi caratteristici di Internet portano a dimensioni supplementari in termini di teoria degli usi e delle gratificazioni.",
     "The distinct characteristics of the Internet lead to additional dimensions in terms of the uses and gratifications approach."
    ],
    [
     "Se potete utilizzare la gravità per il vostro vantaggio, fatelo.",
     "If you can use gravity to your advantage, do so."
    ],
    [
     "Questi mezzi non sono molto agili, quindi il cammino deve subire una lunga deviazione attorno ai monti Transantartici per raggiungere il plateau.",
     "These aren't very nimble so the trail has to take a long swerve around the Transantarctic Mountains to come onto the plateau."
    ]
   ],
   "drills": [
    [
     "Reproduce the sentence beginning Per farlo that says they emit a tiny particle of light called a photon.",
     [
      "Per farlo, emettono una piccolissima particella di luce, chiamata \"fotone\"."
     ]
    ],
    [
     "Reproduce the sentence linking information and material to simulation models that help us understand mental processes, beginning Questo ci offre.",
     [
      "Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali."
     ]
    ],
    [
     "Reproduce the statement that the distinctive characteristics of the Internet lead to additional dimensions in terms of uses and gratifications theory.",
     [
      "Gli elementi caratteristici di Internet portano a dimensioni supplementari in termini di teoria degli usi e delle gratificazioni."
     ]
    ],
    [
     "Give the supplied advice to use gravity to your advantage if you can.",
     [
      "Se potete utilizzare la gravità per il vostro vantaggio, fatelo."
     ]
    ],
    [
     "Reproduce the explanation that these vehicles are not very agile, requiring a long detour around the Transantarctic Mountains to reach the plateau.",
     [
      "Questi mezzi non sono molto agili, quindi il cammino deve subire una lunga deviazione attorno ai monti Transantartici per raggiungere il plateau."
     ]
    ]
   ],
   "mistake": [
    "Per farlo, emettono una piccolissima particella di luce, chiamato \"fotone\".",
    "Per farlo, emettono una piccolissima particella di luce, chiamata \"fotone\".",
    "The participle names the particle, so it agrees with the feminine noun particella: chiamata, not chiamato."
   ]
  },
  "dialogue": {
   "title": "Checking a technical explanation",
   "lines": [
    [
     "A",
     "Che cosa emettono?",
     "What do they emit?"
    ],
    [
     "B",
     "Per farlo, emettono una piccolissima particella di luce, chiamata \"fotone\".",
     "They do this by emitting a tiny particle of light called a \"photon\"."
    ],
    [
     "A",
     "Un fotone è una particella di luce?",
     "Is a photon a particle of light?"
    ],
    [
     "B",
     "È una particella di luce.",
     "It is a particle of light."
    ],
    [
     "A",
     "E i modelli di simulazione?",
     "And the simulation models?"
    ],
    [
     "B",
     "Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali.",
     "This provides us with a lot of information and material to build simulation models which help us to understand processes in our mind."
    ],
    [
     "A",
     "I modelli di simulazione sono un modo per comprendere i nostri processi mentali?",
     "Are simulation models a way to understand our mental processes?"
    ],
    [
     "B",
     "Mi sembra logico.",
     "It seems logical to me."
    ]
   ],
   "qs": [
    {
     "q": "What are the simulation models intended to help us understand?",
     "a": [
      "Our mental processes."
     ]
    }
   ]
  },
  "text": {
   "title": "Resources and models",
   "kind": "Article",
   "paras": [
    [
     "Abbiamo una grande quantità di informazioni e materiale. Questo materiale è fondamentale per creare modelli di simulazione.",
     "We have a large quantity of information and material. This material is fundamental to creating simulation models."
    ],
    [
     "Questo ci offre una grande quantità di informazioni e materiale per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali. I modelli di simulazione sono un modo per comprendere i nostri processi mentali.",
     "This provides us with a large quantity of information and material to create simulation models that help us understand our mental processes. Simulation models are a way to understand our mental processes."
    ],
    [
     "I nostri processi mentali sono difficili da comprendere. I modelli di simulazione possono aiutarci.",
     "Our mental processes are difficult to understand. Simulation models can help us."
    ]
   ],
   "qs": [
    {
     "q": "Does the passage identify the simulation models with the mental processes themselves?",
     "a": [
      "No, the models are a way to understand those processes."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words explaining the supplied passage about information, simulation models, and mental processes to a reader unfamiliar with the topic. Preserve the difference between resources, models, and the processes they help explain. Use the supplied vocabulary as a base and avoid adding claims about how a particular model works.",
   "sub": "An accessible explanation that keeps information and material as resources, models as a method, and understanding as the aim.",
   "use": [
    "informazioni",
    "materiale",
    "processi mentali"
   ],
   "model": [
    "Che cosa succede nella nostra mente quando pensiamo, ricordiamo o prendiamo una decisione? Non è facile rispondere, perché nessuno può vedere un pensiero. Oggi, però, abbiamo una grande quantità di informazioni e materiale. Da sole, queste risorse non spiegano nulla: sono come i mattoni prima che ci sia una casa. Ci servono per creare modelli di simulazione che ci aiutino a comprendere i nostri processi mentali. Attenzione, però, a non confondere le due cose: il modello non è la mente, così come una carta geografica non è il paese che rappresenta. È un modo per capire, non ciò che vogliamo capire. In poche parole, le informazioni sono il punto di partenza, i modelli lo strumento e la comprensione lo scopo.",
    "The model explains the technical relationship with two everyday comparisons (bricks and a house, a map and a country), keeps resources, method and aim apart, and invents no details of a simulation."
   ]
  }
 }
]);
